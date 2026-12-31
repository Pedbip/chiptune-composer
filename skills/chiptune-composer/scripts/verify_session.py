"""Verify aligned ensemble audio, stem sums, follower preservation and MIDI routing."""
import argparse
import json
from pathlib import Path

import mido
import numpy as np
import soundfile as sf


def check(ok, message):
    if not ok:
        raise ValueError(message)


def verify(root):
    info = json.loads((root / "mix.json").read_text(encoding="utf8"))
    session = json.loads((root / "session.json").read_text(encoding="utf8"))
    mix, rate = sf.read(root / "mix.wav", always_2d=True)
    check(rate == 44100 and mix.shape == (info["frames"], 2), "Unexpected audio format")
    check(np.isfinite(mix).all() and 0 < np.abs(mix).max() < 1, "Silent or clipped mix")
    check(len(info["players"]) == len(session["players"]), "Missing player")
    total = np.zeros_like(mix)
    for row, source in zip(info["players"], session["players"]):
        tag = row["player"]
        stem, sr = sf.read(root / "stems" / (tag + ".wav"), always_2d=True)
        check(stem.shape == mix.shape and sr == rate, "Format mismatch for " + tag)
        start = round(source.get("at", 0) * 60 / session["bpm"] * rate)
        check(row["startFrame"] == start and not stem[:start].any(), "Unexpected start for " + tag)
        check(not stem[start + row["frames"]:].any(), "Unexpected end for " + tag)
        check(source.get("gain", 1) == 0 or np.max(np.abs(stem)) > 1e-6, "Silent stem " + tag)
        total += stem
    error = float(np.abs(total - mix).max())
    check(error < 2e-6, "Stems do not sum to master")
    midi = mido.MidiFile(root / "session.mid")
    ports = [event.port for track in midi.tracks for event in track if event.type == "midi_port"]
    check(ports == list(range(len(info["players"]))), "Missing or reused MIDI port")
    for i, track in enumerate(midi.tracks[1:]):
        ticks = 0
        for event in track:
            ticks += event.time
            if event.type == "note_on" and event.velocity:
                check(ticks >= session["players"][i].get("at", 0) * midi.ticks_per_beat - 1, "Early note")
                break
    print(f"Verified {len(ports)} MIDI ports and stems, {len(mix)/rate:.3f} s, max sum error {error:.3g}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    verify(parser.parse_args().directory)
