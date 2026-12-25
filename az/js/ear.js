/* A worker that judges on the device whether a recording is the expected Azerbaijani sentence. It uses the small Whisper model of
   the Turkish app (../voice/), kept in the same store, so nobody loads it twice. A model this small writes Azerbaijani down badly, but it is good at a simpler question: how well does this sound fit the expected
   sentence, compared with other sentences and with whatever the model itself would write? No sound leaves the device.
   In: {id, pcm: Float32Array at 16 kHz, text} or {warm: 1}. Out: {loading: 0..1}, {id, ok, words: [[word, clear?]]} or {id, error}. */
const at = new URL("../../voice/", self.location.href).href;
importScripts(at + "ort.wasm.min.js", new URL("../voice/tokens.js", self.location.href).href);
ort.env.wasm.wasmPaths = at; ort.env.wasm.numThreads = 1; ort.env.logLevel = "error";
const START = [50258, 50304, 50359, 50363], END = 50257, SIZE = {"ort-wasm-simd-threaded.wasm": 11210254, "encoder.onnx": 10124910, "decoder.onnx": 30727765}, ALL = 52062929;
const got = {}, KEYS = Object.keys(TOKENS);
let ready = null, encoder, decoder;

/* The model files are kept by this worker itself, so that they pass through memory only once. */
async function file(name) {
  const box = self.caches ? await caches.open("turkce30-ear1").catch(() => null) : null, old = box && await box.match(at + name).catch(() => null);
  const r = old || await fetch(at + name); if (!r.ok) throw new Error(name + " " + r.status);
  const out = new Uint8Array(SIZE[name]), read = r.body.getReader(); let n = 0;
  for (;;) { const x = await read.read(); if (x.done) break; if (n + x.value.length > out.length) throw new Error(name + " is too long"); out.set(x.value, n); n += x.value.length; got[name] = n; if (!old) postMessage({loading: Object.values(got).reduce((a, b) => a + b, 0) / ALL}); }
  if (n !== SIZE[name]) { if (old) await box.delete(at + name); throw new Error(name + " is incomplete"); }
  if (box && !old) await box.put(at + name, new Response(out)).catch(() => {});
  return out;
}
/* One after the other, to need less memory at a time. */
const load = () => ready ||= (async () => {
  const o = {executionProviders: ["wasm"]};
  ort.env.wasm.wasmBinary = (await file("ort-wasm-simd-threaded.wasm")).buffer;
  encoder = await ort.InferenceSession.create(await file("encoder.onnx"), o); decoder = await ort.InferenceSession.create(await file("decoder.onnx"), o);
})().catch(e => { ready = null; throw e; });

/* The spectrogram Whisper expects: 80 mel bands, 3000 steps of 10 ms. */
const N = 400, cos = new Float32Array(N), sin = new Float32Array(N), hann = new Float32Array(N), bands = [];
for (let i = 0; i < N; i++) { cos[i] = Math.cos(2 * Math.PI * i / N); sin[i] = Math.sin(2 * Math.PI * i / N); hann[i] = .5 - .5 * cos[i]; }
{
  const hz = m => m < 15 ? m * 200 / 3 : 1000 * Math.exp((m - 15) * Math.log(6.4) / 27), top = 15 + Math.log(8) / (Math.log(6.4) / 27), p = [...Array(82)].map((_, i) => hz(top * i / 81));
  for (let b = 0; b < 80; b++) { const w = []; for (let k = 0; k <= 200; k++) { const v = Math.max(0, Math.min((k * 40 - p[b]) / (p[b + 1] - p[b]), (p[b + 2] - k * 40) / (p[b + 2] - p[b + 1]))); if (v > 0) w.push([k, v * 2 / (p[b + 2] - p[b])]); } bands.push(w); }
}
function mel(x) {
  const T = 3000, out = new Float32Array(80 * T).fill(-10), used = Math.min(T, Math.ceil(x.length / 160) + 2), pw = new Float32Array(201), f = new Float32Array(N);
  for (let t = 0; t < used; t++) {
    for (let i = 0; i < N; i++) { const j = Math.abs(t * 160 - 200 + i); f[i] = j < x.length ? x[j] * hann[i] : 0; }
    for (let k = 0; k <= 200; k++) { let re = 0, im = 0, a = 0; for (let i = 0; i < N; i++) { re += f[i] * cos[a]; im -= f[i] * sin[a]; a += k; if (a >= N) a -= N; } pw[k] = re * re + im * im; }
    for (let b = 0; b < 80; b++) { let s = 0; for (const [k, v] of bands[b]) s += pw[k] * v; out[b * T + t] = Math.log10(Math.max(s, 1e-10)); }
  }
  let max = -10; for (const v of out) if (v > max) max = v;
  for (let i = 0; i < out.length; i++) out[i] = (Math.max(out[i], max - 8) + 4) / 4;
  return new ort.Tensor("float32", out, [1, 80, T]);
}
const names = kind => [0, 1, 2, 3].flatMap(l => ["key", "value"].map(x => `${l}.${kind}.${x}`));
const none = b => Object.fromEntries([...names("decoder"), ...names("encoder")].map(n => [`past_key_values.${n}`, new ort.Tensor("float32", new Float32Array(0), [b, 6, 0, 64])]));
const ids = rows => new ort.Tensor("int64", BigInt64Array.from(rows.flat(), BigInt), [rows.length, rows[0].length]);
const flag = v => new ort.Tensor("bool", [v], [1]);
/* The log probability of token id (or of the best token) at one place of the output. */
function logp(l, row, col, id) {
  const V = l.dims[2], from = (row * l.dims[1] + col) * V, d = l.data; let max = -1e9, best = 0;
  for (let i = 0; i <= END; i++) if (d[from + i] > max) { max = d[from + i]; best = i; }
  let sum = 0; for (let i = 0; i < V; i++) sum += Math.exp(d[from + i] - max);
  return id === undefined ? [-Math.log(sum), best] : d[from + id] - max - Math.log(sum);
}
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
async function judge(pcm, text) {
  const words = TOKENS[text]; if (!words) throw new Error("unknown sentence");
  await load();
  const quiet = new Float32Array(pcm.length + 8000); quiet.set(pcm, 4000);
  const h = (await encoder.run({input_features: mel(quiet)}, ["last_hidden_state"])).last_hidden_state;
  // Rivals: other sentences of about the same length.
  const size = words.flat().length, pool = KEYS.filter(k => k !== text && !k.includes(text) && !text.includes(k) && Math.abs(TOKENS[k].flat().length - size) < 3), rivals = [];
  while (rivals.length < 5 && pool.length) rivals.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  const rows = [text, ...rivals].map(k => [...START, ...TOKENS[k].flat(), END]), len = Math.max(...rows.map(r => r.length)), B = rows.length;
  const many = new Float32Array(h.data.length * B); for (let i = 0; i < B; i++) many.set(h.data, i * h.data.length);
  const l = (await decoder.run({input_ids: ids(rows.map(r => [...r, ...Array(len - r.length).fill(END)])), encoder_hidden_states: new ort.Tensor("float32", many, [B, 1500, 384]), use_cache_branch: flag(false), ...none(B)}, ["logits"])).logits;
  const marks = rows.map((r, i) => r.slice(4).map((id, j) => logp(l, i, 3 + j, id)));
  // What the model would write by itself, only for its probability.
  let free = 0, past = none(1), next = START;
  for (let i = 0; i < size + 6; i++) {
    const o = await decoder.run({input_ids: ids([next]), encoder_hidden_states: h, use_cache_branch: flag(i > 0), ...past}), [p, best] = logp(o.logits, 0, o.logits.dims[1] - 1);
    free += p; if (best === END) break;
    next = [best]; for (const n of [...names("decoder"), ...(i ? [] : names("encoder"))]) past[`past_key_values.${n}`] = o[`present.${n}`];
  }
  // The limits were measured with computer voices. They accepted 96% of right sentences and 4% of wrong ones; single words fit less
  // well, so one rival may win there: 89% and 12%.
  const own = mean(marks[0]), gap = (marks[0].reduce((a, b) => a + b, 0) - free) / marks[0].length, one = words.length < 2, ok = gap > (one ? -3 : -2.5) && marks.slice(1).filter(m => mean(m) >= own).length <= (one ? 1 : 0);
  let i = 0; const each = words.map(w => mean(marks[0].slice(i, i += w.length))), low = Math.min(...each);
  return {ok, gap, words: text.split(" ").map((w, n) => [w, ok || (each[n] > -2.5 && each[n] !== low)])};
}
let line = Promise.resolve();
onmessage = ({data: d}) => { line = line.then(() => d.warm ? load() : judge(d.pcm, d.text).then(x => postMessage({id: d.id, ...x}))).catch(e => postMessage({id: d.id, error: String(e && e.message || e)})); };
