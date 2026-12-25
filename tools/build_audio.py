"""Builds audio/*.mp3 and audio/index.js from the course texts.

1. node tools/list_audio.js > list.json
2. python tools/build_audio.py takes list.json CACHE VOICES ASR SHARD SHARDS   (run all shards in parallel)
3. python tools/build_audio.py pack  list.json CACHE
For the Azerbaijani app: node az/tools/list_audio.js > list.json, and pack list.json CACHE az/audio

VOICES holds the unpacked vits-piper-tr_TR-fahrettin-medium and vits-piper-tr_TR-fettah-medium
(both trained on CC0 datasets) and ASR the unpacked sherpa-onnx-whisper-small, all from the
sherpa-onnx releases. Needs: pip install "sherpa-onnx<1.12.30" numpy lameenc

Texts that start with "az:" are Azerbaijani. No free Azerbaijani voice was found, so the same Turkish
voices read Azerbaijani phonemes (espeak-ng "az"). The two sound systems are close, but it is an accent.
That part also needs: pip install piper-tts onnxruntime

Single words are hard for the voice, so several takes are made and a speech recogniser picks the
clearest. Each pack is a run of complete CBR MP3 clips: the app cuts one clip out by byte offset."""
import difflib, glob, hashlib, json, os, re, sys
import numpy as np

SR = 22050

def path(cache, voice, text):
    return f"{cache}/{hashlib.sha1(f'{voice}|{text}'.encode()).hexdigest()}.npz"

def norm(s):
    return re.sub(r"[^\wçğıöşüə ]", "", s.replace("I", "ı").replace("İ", "i").lower().replace("â", "a")).strip()

def trim(x):
    loud = np.where(np.abs(x) > 0.02 * np.abs(x).max())[0]
    return x[max(0, loud[0] - SR // 25): loud[-1] + SR // 10]

def after_pause(x):
    """The part after the longest inner pause, for words spoken inside a carrier phrase."""
    x = trim(x); w = SR // 100
    e = np.array([np.abs(x[i:i + w]).max() for i in range(0, len(x) - w, w)]) < 0.04 * np.abs(x).max()
    best, start = (0, 0), None
    for i, quiet in enumerate(list(e[:-8]) + [False]):
        if quiet and start is None: start = i
        if not quiet and start is not None: best, start = max(best, (i - start, i)), None
    return trim(x[max(0, best[1] - 2) * w:]) if best[0] >= 6 else None

def azerbaijani(voices, name, scale):
    """The voice called directly with phonemes. x is the one sound it never learnt, so h is tried too."""
    import onnxruntime as ort
    from piper.phonemize_espeak import EspeakPhonemizer
    f = glob.glob(f"{voices}/**/*{name}*.onnx", recursive=True)[0]
    ids = dict((a, int(b)) for a, b in (l.rstrip("\n").rsplit(" ", 1) for l in open(os.path.dirname(f) + "/tokens.txt", encoding="utf8")))
    o = ort.SessionOptions(); o.intra_op_num_threads = 1; o.inter_op_num_threads = 1
    run, ph = ort.InferenceSession(f, o), EspeakPhonemizer()
    def say(text, h):
        s = [c for part in ph.phonemize("az", text) for c in part]
        s = ["h" if h and c == "x" else c for c in s]
        x = [ids["^"], ids["_"]] + [i for c in s if c in ids for i in (ids[c], ids["_"])] + [ids["$"]]
        x = np.array([x], np.int64)
        return run.run(None, {"input": x, "input_lengths": np.array([x.shape[1]], np.int64), "scales": np.array([0.6, scale, 0.7], np.float32)})[0].squeeze()
    return say

def takes(items, cache, voices, asr, shard, shards):
    import sherpa_onnx as so
    def tts(name, scale):
        d = glob.glob(f"{voices}/**/*{name}*.onnx", recursive=True)[0]; d = os.path.dirname(d)
        v = so.OfflineTtsVitsModelConfig(model=glob.glob(d + "/*.onnx")[0], tokens=d + "/tokens.txt", data_dir=d + "/espeak-ng-data", length_scale=scale)
        return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=v, num_threads=1)))
    slow = [tts("fettah", 1.3), tts("fahrettin", 1.35)]
    a = os.path.dirname(glob.glob(f"{asr}/**/small-tokens.txt", recursive=True)[0])
    ear = lambda lang: so.OfflineRecognizer.from_whisper(encoder=a + "/small-encoder.int8.onnx", decoder=a + "/small-decoder.int8.onnx",
                                            tokens=a + "/small-tokens.txt", language=lang, num_threads=1)
    recs = {"tr": ear("tr"), "az": ear("az")}
    azv = [azerbaijani(voices, "fettah", 1.3), azerbaijani(voices, "fahrettin", 1.35)]
    def score(x, text, lang="tr"):
        rec = recs[lang]
        s = rec.create_stream(); pad = np.zeros(SR // 3, np.float32)
        s.accept_waveform(SR, np.concatenate([pad, x, pad])); rec.decode_stream(s)
        return difflib.SequenceMatcher(None, norm(text), norm(s.result.text)).ratio()
    say = lambda t, s: np.array(t.generate(s).samples, np.float32)
    for _, voice, text in items[shard::shards]:
        f = path(cache, voice, text)
        old = np.load(f) if os.path.exists(f) else None
        weak = "--more" in sys.argv and text.startswith("az:") and old is not None and old["q"] < 0.6
        if old is not None and not weak: continue
        if text.startswith("az:"):
            t = re.sub(r" / |, ?(?=[^ ]+$)", ", ", text[3:]); t = t if t[-1] in ".?!" else t + "."
            short, best = t.count(" ") < 1, (float(old["q"]), old["x"]) if weak else (-1, None)
            tries = [(v, h, c) for h in ((0, 1) if "x" in t.lower() else (0,)) for v in ((voice, 1 - voice) if short else (voice,)) for c in (("Bəli, ", "") if short else ("",))]
            if weak: tries = [(v, h, c) for c in ("", "Bu söz, ", "Yaxşı, ", "", "İndi, ") for v in (0, 1) for h in ((0, 1) if "x" in t.lower() else (0,))]
            for v, h, c in tries * (1 if short else 2):
                x = azv[v](c + (t if c else t[0].replace("i", "İ").upper() + t[1:]), h); x = after_pause(x) if c else trim(x)
                if x is None or len(x) < SR * 0.18: continue
                q = score(x, t, "az")
                if q > best[0]: best = (q, x)
                if q >= 0.95: break
            np.savez(f, q=best[0], x=best[1]); continue
        end = text if text[-1] in ".?!" else text + "."
        best = (-1, None)
        short = text.count(" ") < 1
        plans = []
        for v in ([voice, 1 - voice] if short else [voice]):
            plans += [(v, end, False)] if not short else [(v, "Evet, " + end, True), (v, end[0].upper() + end[1:], False), (v, "Kelime, " + end, True)]
        if not short: plans *= 3
        if short and "--more" in sys.argv: plans = [(v, c + end, True) for c in ("Bu kelime, ", "Tekrar et, ", "Şimdi, ", "Tamam, ", "Hayır, ") for v in (0, 1)]
        for v, s, cut in plans:
            x = say(slow[v], s)
            if not len(x): continue
            x = after_pause(x) if cut else trim(x)
            if x is None or len(x) < SR * 0.18: continue
            q = score(x, text)
            if q > best[0]: best = (q, x)
            if q >= (0.99 if short else 0.93): break
        if best[1] is None: best = (0, trim(say(slow[voice], end)))
        np.savez(f, q=best[0], x=best[1])

def pack(items, cache, out=None):
    """With an output folder (the Azerbaijani app: az/audio) every text is Azerbaijani and the index leaves out "az:"."""
    import lameenc
    bare = out is not None; out = out or os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "audio")
    packs, index, low, skipped = {}, {}, [], []
    for name, voice, text in items:
        z = np.load(path(cache, voice, text)); x = z["x"]
        if text.startswith("az:") and z["q"] < 0.5: skipped.append(text); continue  # better silent than wrong
        if z["q"] < 0.6: low.append((round(float(z["q"]), 2), text))
        x = np.concatenate([np.zeros(SR // 20, np.float32), x * (0.85 / np.abs(x).max()), np.zeros(SR // 10, np.float32)])
        e = lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(SR); e.set_channels(1); e.set_quality(2); e.silence()
        b = bytes(e.encode((x * 32767).astype(np.int16).tobytes()) + e.flush())
        buf = packs.setdefault(name, bytearray()); index[text[3:] if bare else text] = [name, len(buf), len(b)]; buf += b
    for name, buf in packs.items():
        with open(f"{out}/{name}.mp3", "wb") as f: f.write(buf)
    with open(f"{out}/index.js", "w") as f:
        f.write("/* Built by tools/build_audio.py: text -> [pack, first byte, length]. */\nwindow.AUDIO = {\n")
        f.write(",\n".join(json.dumps(k, ensure_ascii=False) + ": " + json.dumps(v) for k, v in index.items()) + "\n};\n")
    print(len(index), "clips,", sum(map(len, packs.values())) // 1024, "KB, unclear to the recogniser:", len(low), sorted(low), "left out:", len(skipped), skipped)

if __name__ == "__main__":
    items = json.load(open(sys.argv[2]))
    if sys.argv[1] == "takes": takes(items, *sys.argv[3:6], int(sys.argv[6]), int(sys.argv[7]))
    else: pack(items, *sys.argv[3:5])
