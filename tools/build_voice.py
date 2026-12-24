"""Writes voice/tokens.js: every sentence a learner may be asked to say, cut into Whisper tokens, word by word.
Usage: node tools/list_spoken.js > spoken.json; python3 tools/build_voice.py spoken.json tokenizer.json (pip install "tokenizers<0.23")"""
import json, sys
from tokenizers import Tokenizer
tok = Tokenizer.from_file(sys.argv[2])
out = {t: [tok.encode(" " + w, add_special_tokens=False).ids for w in t.split()] for t in json.load(open(sys.argv[1]))}
open("voice/tokens.js", "w").write("/* Built by tools/build_voice.py: sentence -> Whisper tokens of each word. */\nself.TOKENS = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")).replace('],"', '],\n"') + ";\n")
print(len(out), "sentences")
