"""Render a fixed-tempo session with installed Composer skills, each in its own process."""
import argparse
import json
import math
import os
from pathlib import Path
import subprocess
import sys

HERE = Path(__file__).resolve().parent.parent
ENGINES = {
    "chiptune": "chip.cjs", "stylophone": "stylo.py", "omnichord": "omni.py",
    "handpan": "handpan.py", "handmusic": "handmusic.py", "theremin": "theremin.py",
    "seaboard": "seaboard.py", "kaossilator": "kaossilator.py", "liven-ambient": "liven.py",
}
RATE = 44100


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def save(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def discover(args):
    # Only trusted installation roots and command-line choices can supply code.
    home = Path.home()
    codex = Path(os.environ.get("CODEX_HOME", home / ".codex"))
    claude = Path(os.environ.get("CLAUDE_CONFIG_DIR", home / ".claude"))
    roots = [HERE.parent, home / ".agents/skills", codex / "skills", claude / "skills"]
    if HERE.parent.name == "skills":
        roots.append(HERE.parents[2])
    roots.extend([Path.cwd() / ".agents/skills", Path.cwd() / ".claude/skills"])
    roots = [Path(p).expanduser() for p in args.library] + roots
    config = home / ".config/chiptune-composer/players.json"
    defaults = read(config) if config.exists() else {}
    require(isinstance(defaults, dict) and all(key in ENGINES and isinstance(value, str)
            and Path(value).expanduser().is_absolute() for key, value in defaults.items()),
            "Expected an object mapping player names to absolute directories in " + str(config))
    overrides = {}
    for item in args.player:
        name, sep, path = item.partition("=")
        require(sep and path and name in ENGINES, "Use --player NAME=PATH")
        overrides[name] = Path(path).expanduser()
    if args.stylophone_dir:
        overrides["stylophone"] = Path(args.stylophone_dir)
    found = {}
    for name, file in ENGINES.items():
        slug = name + "-composer"
        candidates = [HERE] if name == "chiptune" else []
        for root in roots:
            candidates.extend([root / slug, root / slug / "skills" / slug,
                               root / "skills" / slug, root / {"liven-ambient": "LivenAmbient", "handmusic": "HandMusic"}.get(name, name.title()) / slug / "skills" / slug])
        for cache in (codex / "plugins/cache", claude / "plugins/cache"):
            candidates.extend(sorted(cache.glob(f"*/{slug}/*/skills/{slug}"), reverse=True))
            candidates.extend(sorted(cache.glob(f"*/{slug}/skills/{slug}"), reverse=True))
        if name in defaults:
            location = Path(defaults[name]).expanduser()
            candidates.extend([location, location / "skills" / slug])
        if name in overrides:
            candidates = [overrides[name], overrides[name] / "skills" / slug]
        for path in candidates:
            if (path / "SKILL.md").is_file() and (path / "scripts" / file).is_file():
                found[name] = path.resolve()
                break
    return found


def prepare(scene, base, found):
    bpm, beats, bars = scene["bpm"], scene.get("beats", 4), scene["bars"]
    require(30 <= bpm <= 300 and beats in (3, 4) and type(beats) is int, "Use 30–300 BPM and 3 or 4 beats")
    require(type(bars) is int and 1 <= bars <= 128 and bars * beats * 60 / bpm <= 360, "Invalid session length")
    harmony = scene.get("harmony")
    require(harmony is None or isinstance(harmony, list) and len(harmony) == bars, "Use one harmony entry per bar")
    parts = scene["players"]
    require(isinstance(parts, list) and 1 <= len(parts) <= 32, "Use 1–32 players")
    missing = sorted({p["engine"] for p in parts} - found.keys())
    require(not missing, "Missing player(s): " + ", ".join(missing) + ". Check --players or pass --player NAME=PATH")
    for i, p in enumerate(parts, 1):
        name = p["engine"]
        src = p["score"]
        score = read(base / src) if isinstance(src, str) else json.loads(json.dumps(src))
        p = {**p, "score": json.loads(json.dumps(score))}
        require(isinstance(score, dict), "Expected an object for " + name)
        at = p.get("at", 0)
        require(isinstance(at, (int, float)) and 0 <= at < bars * beats, "Invalid start beat")
        require(0 <= p.get("gain", 1) <= 3 and -1 <= p.get("pan", 0) <= 1, "Invalid gain or pan")
        require(not score.get("players"), "Use a native part, not a nested session")
        require(score.get("bpm", bpm) == bpm and score.get("speed", 1) == 1 and not score.get("tempoMap"),
                f"{name}: remove conflicting BPM, speed or tempo map")
        if isinstance(score.get("bars"), list):
            for bar in score["bars"]:
                if isinstance(bar, dict):
                    require(bar.get("bpm", bpm) == bpm and "endBpm" not in bar, "Tempo changes require a separate session")
        require(score.get("a4", 440) == 440, "Use A4 = 440 for shared tuning")
        score["bpm"] = bpm
        clock = {"chiptune": "beats", "handmusic": "beats", "omnichord": "meter",
                 "stylophone": "meter", "handpan": "meter"}.get(name)
        if clock:
            require(score.get(clock, beats) == beats, f"{name}: conflicting {clock}")
            score[clock] = beats
        if name == "chiptune":
            score.setdefault("bars", bars)
            if any("follow" in t for t in score["tracks"]):
                require(at % beats == 0 and harmony, "Followers need a bar boundary and harmony")
                score["harmony"] = harmony[int(at // beats):]
                score["bars"] = len(score["harmony"])
        if name == "stylophone" and any("follow" in t for t in score.get("tracks", [])):
            require(at % beats == 0 and harmony, "Followers need a bar boundary and harmony")
            data = dict(score=score, beats=beats, harmony=harmony, startBar=int(at // beats))
            raw = subprocess.check_output(["node", str(HERE / "scripts/harmony.cjs")],
                                          input=json.dumps(data).encode())
            score = json.loads(raw)
        yield f"{i:02}-{name}", p, score, round(at * 60 / bpm * RATE)


def export_midi(out, scene, sources, length):
    """Preserve independent channel sets on separate MIDI ports."""
    import mido
    bpm = scene["bpm"]
    ppq = 960
    tempo = mido.bpm2tempo(bpm)
    result = mido.MidiFile(type=1, ticks_per_beat=ppq)
    master = result.add_track("Session")
    master.append(mido.MetaMessage("set_tempo", tempo=tempo))
    master.append(mido.MetaMessage("time_signature", numerator=scene.get("beats", 4), denominator=4))
    master.append(mido.MetaMessage("end_of_track", time=round(mido.second2tick(length/RATE, ppq, tempo))))
    for port, (source, player, offset, tag) in enumerate(sources):
        path = source.with_name("notas.mid") if player["engine"] == "chiptune" else source.with_suffix(".mid")
        if not path.exists():
            print("No MIDI sidecar for", tag)
            continue
        part = result.add_track(tag)
        part.append(mido.MetaMessage("midi_port", port=port))
        seconds, previous = offset / RATE, 0
        for msg in mido.MidiFile(path):
            seconds += msg.time
            if msg.is_meta or msg.type == "sysex":
                continue
            tick = round(mido.second2tick(seconds, ppq, tempo))
            part.append(msg.copy(time=tick-previous))
            previous = tick
    result.save(out / "session.mid")


def render(scene, jobs, found, args):
    import numpy as np
    import soundfile as sf
    from scipy.signal import resample_poly
    out = args.out.resolve()
    require(not out.exists() or out.is_dir() and not any(out.iterdir()), "Choose a fresh output directory")
    out.mkdir(parents=True, exist_ok=True)
    save(out / "session.json", {**scene, "players": [p for _, p, _, _ in jobs]})
    length = round(scene["bars"] * scene.get("beats", 4) * 60 / scene["bpm"] * RATE)
    report = []

    def audio(source, p):
        data, sr = sf.read(source, dtype="float32", always_2d=True)
        require(data.shape[1] in (1, 2) and len(data) and np.isfinite(data).all(), f"Invalid audio in {source}")
        if sr != RATE:
            factor = math.gcd(sr, RATE)
            data = resample_poly(data, RATE // factor, sr // factor, axis=0)
        pan = p.get("pan", 0)
        return data * np.array([math.sqrt(1 - pan), math.sqrt(1 + pan)], dtype="f") * p.get("gain", 1)

    sources = []
    for tag, player, score, offset in jobs:
        name = player["engine"]
        folder = out / tag
        folder.mkdir()
        file = folder / "input.json"
        save(file, score)
        script = found[name] / "scripts" / ENGINES[name]
        if name == "chiptune":
            cmd = ["node", str(script), "render", str(file), str(folder / "native")]
            source = folder / "native/mix.wav"
        else:
            cmd = [sys.executable, "-B", str(script), "--score", str(file), "--out", str(folder / "native")]
            source = folder / "native.wav"
        subprocess.run(cmd, check=True)
        data = audio(source, player)
        require(player.get("gain", 1) == 0 or np.max(np.abs(data)) > 1e-6, "Silent player " + tag)
        length = max(length, offset + len(data))
        require(length <= 660 * RATE, "Split long arrangements into sections")
        sources.append((source, player, offset, tag))
        report.append(dict(player=tag, startFrame=offset, frames=len(data), peak=float(np.max(np.abs(data)))))
    mix = np.zeros((length, 2), dtype="f")
    for source, player, offset, tag in sources:
        data = audio(source, player)
        mix[offset:offset + len(data)] += data
    peak = float(np.max(np.abs(mix)))
    require(math.isfinite(peak) and peak > 1e-6, "Silent or invalid mix")
    scale = .89 / max(peak, max(p["peak"] for p in report))
    sf.write(out / "mix.wav", mix * scale, RATE, subtype="PCM_24")
    if args.stems:
        (out / "stems").mkdir()
        for source, player, offset, tag in sources:
            mix.fill(0)
            data = audio(source, player)
            mix[offset:offset + len(data)] = data * scale
            sf.write(out / "stems" / (tag + ".wav"), mix, RATE, subtype="FLOAT")
    export_midi(out, scene, sources, length)
    save(out / "mix.json", dict(rate=RATE, frames=length, scale=scale, players=report))
    if args.mp3:
        subprocess.run([os.environ.get("FFMPEG") or "ffmpeg", "-v", "error", "-n", "-i",
                        str(out / "mix.wav"), "-b:a", "256k", str(out / "mix.mp3")], check=True)
    print(f"{len(jobs)} players, {length/RATE:.3f} seconds. Mix written to {out}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    action = parser.add_mutually_exclusive_group(required=True)
    action.add_argument("--session", type=Path)
    action.add_argument("--players", "--companions", action="store_true")
    parser.add_argument("--out", type=Path)
    parser.add_argument("--library", action="append", default=[], metavar="ROOT")
    parser.add_argument("--player", "--composer-dir", action="append", default=[], metavar="NAME=PATH")
    parser.add_argument("--stylophone-dir")
    parser.add_argument("--stems", action="store_true")
    parser.add_argument("--mp3", action="store_true")
    args = parser.parse_args()
    found = discover(args)
    if args.players:
        for key in ENGINES:
            print(key, found.get(key, "missing"), sep="\t")
        return
    if not args.out:
        parser.error("--session needs --out")
    scene = read(args.session)
    jobs = list(prepare(scene, args.session.resolve().parent, found))
    render(scene, jobs, found, args)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, TypeError, KeyError, ImportError, subprocess.CalledProcessError) as error:
        sys.exit(f"Session failed: {error}")
