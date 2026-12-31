"""Check the synthesizer and optionally install the standalone skill."""
import argparse
import hashlib
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import wave
from compose import SKILL

ROOT = Path(__file__).resolve().parent


def register(agent, user):
    if agent == "codex":
        base = Path(os.environ.get("CODEX_HOME", Path.home() / ".codex")) if user else ROOT / ".agents"
    else:
        base = Path.home() / ".claude" if user else ROOT / ".claude"
    dest = base / "skills" / SKILL.name
    if dest.exists():
        def contents(folder):
            return {p.relative_to(folder): p.read_bytes() for p in folder.rglob("*")
                    if p.is_file() and "__pycache__" not in p.parts}
        installed = contents(dest)
        signature = hashlib.sha256()
        for name, data in sorted(installed.items(), key=lambda item: item[0].as_posix()):
            signature.update(name.as_posix().encode() + b"\\0" + hashlib.sha256(data.replace(b"\r\n", b"\n")).digest())
        if signature.hexdigest() == "ff689e2550bbb25318695fa0193c7b9f6ac4296a63056667ef03111111d4fa87" and not any(
            item.is_symlink() for item in [dest, *dest.rglob("*")]
        ):
            shutil.copytree(SKILL, dest, dirs_exist_ok=True, ignore=shutil.ignore_patterns("__pycache__", "*.pyc"))
            print("Updated stock v1.0.0 at", dest)
            return
        if installed != contents(SKILL):
            raise SystemExit(f"Existing skill differs at {dest}. No files replaced.")
        print("Already installed at", dest)
        return
    shutil.copytree(SKILL, dest, ignore=shutil.ignore_patterns("__pycache__", "*.pyc"))
    print("Installed at", dest)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--agent", choices=("codex", "claude", "both"))
    parser.add_argument("--user", action="store_true")
    parser.add_argument("--test", action="store_true")
    args = parser.parse_args()
    node = shutil.which("node")
    if not node or int(subprocess.check_output([node, "-p", "process.versions.node.split('.')[0]"])) < 18:
        raise SystemExit("Install Node.js 18 or later")
    print("Node.js ready. MP3 encoder:", os.environ.get("FFMPEG") or shutil.which("ffmpeg") or "optional")
    if args.test:
        subprocess.run([node, str(SKILL / "scripts/verify.cjs")], check=True)
        with tempfile.TemporaryDirectory() as folder:
            out = Path(folder)
            subprocess.run([node, str(SKILL / "scripts/chip.cjs"), "render",
                            str(SKILL / "assets/orbit.json"), str(out)], check=True)
            with wave.open(str(out / "mix.wav")) as stream:
                if (stream.getnchannels(), stream.getframerate(), stream.getnframes()) != (2, 44100, 740880):
                    raise SystemExit("Unexpected demo format or duration")
            if (out / "notas.mid").read_bytes()[:4] != b"MThd":
                raise SystemExit("Invalid MIDI header")
            print("WAV and MIDI passed")
    for agent in ("codex", "claude"):
        if args.agent in ("both", agent):
            register(agent, args.user)


if __name__ == "__main__":
    main()
