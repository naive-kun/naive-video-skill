#!/usr/bin/env python3
"""One-time student installation and local video runtime. No import-time writes."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NAME = "talking-head-video-pipeline"
VERSION = (ROOT / "VERSION").read_text(encoding="utf-8").strip()
DATA = Path.home() / ".naive-video"
# Screen direction adds no runtime dependencies. Keep existing classroom
# installs usable across this minor update. Recheck pinned packages below.
RUNTIME = DATA / "runtime" / VERSION
if VERSION == "3.3.0" and not RUNTIME.exists() and (RUNTIME.parent / "3.2.0").is_dir():
    RUNTIME = RUNTIME.parent / "3.2.0"
MODULES = RUNTIME / "node_modules"
ENGINE = MODULES / "hyperframes/bin/hyperframes.mjs"
GSAP = MODULES / "gsap/dist/gsap.min.js"
FONT = MODULES / "@fontsource-variable/noto-sans-sc"
PACKAGES = {"hyperframes": "0.8.200", "gsap": "3.15.0", "@fontsource-variable/noto-sans-sc": "5.3.2"}
MASK_ENV = RUNTIME / "person"
MASK_PY = MASK_ENV / ("Scripts/python.exe" if os.name == "nt" else "bin/python")
MODEL = RUNTIME / "selfie.tflite"
MODEL_URL = ("https://storage.googleapis.com/mediapipe-models/image_segmenter/"
             "selfie_segmenter/float16/1/selfie_segmenter.tflite")
MODEL_SHA = "191ac9529ae506ee0beefa6b2c945a172dab9d07d1e802a290a4e4038226658b"


def install(upgrade=False):
    """Stage a real copy before backing up a previous single-skill install."""
    home = Path.home()
    target = home / ".agents/skills" / NAME
    legacy = home / ".codex/skills" / NAME
    subprocess.run([sys.executable, str(ROOT / "tools/validate_skill.py"), str(ROOT)], check=True)
    current = [p for p in (target, legacy) if p.exists() or p.is_symlink()]
    if len(current) == 1 and current[0].resolve() == ROOT and not current[0].is_symlink():
        print("已经安装：", current[0])
        return
    if len(current) > 1:
        raise ValueError("发现两份同名 Skill。先核对并备份旧版，保留一个入口。")
    if current and not upgrade:
        raise ValueError(f"已有 {current[0]}。确认升级后，从新版目录运行 install --upgrade。")
    if current and not current[0].is_symlink() and not (current[0] / "SKILL.md").is_file():
        raise ValueError("同名路径不是已安装的 Skill，请先核对，不自动移动。")
    if current and current[0].is_dir() and not current[0].is_symlink():
        if current[0].resolve() in ROOT.parents or ROOT == current[0].resolve():
            raise ValueError("请从旧安装目录之外的新副本升级。")
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=target.parent.parent) as scratch:
        staged = Path(scratch) / NAME
        for folder in ("agents", "tools", "references", "scripts", "migrations", "templates", "examples", "tests"):
            src = ROOT / folder
            if src.is_dir():
                if any(item.is_symlink() for item in src.rglob("*")):
                    raise ValueError("源码中存在链接，请使用未改动的发布包。")
                shutil.copytree(src, staged / folder, ignore=shutil.ignore_patterns("__pycache__", "*.pyc", ".DS_Store"))
        for name in ("SKILL.md", "README.md", "VERSION", "LICENSE", "CHANGELOG.md", "install.sh", "uninstall.sh"):
            shutil.copy2(ROOT / name, staged / name)
        subprocess.run([sys.executable, str(staged / "tools/validate_skill.py"), str(staged)], check=True)
        if current:
            stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
            backup = DATA / "backups" / stamp / NAME
            backup.parent.mkdir(parents=True, exist_ok=False)
            current[0].rename(backup)
            print("保留旧版：", backup)
        try:
            staged.rename(target)
        except OSError:
            if current:
                backup.rename(current[0])
            raise
    print("已复制安装", VERSION, target)
    print("离线动效画廊：", target / "examples/gallery/index.html")
    print("请新建会话输入 $" + NAME + "。如果不可见，重启 Codex。还需运行 10 秒自测。")


def browser_environment():
    """Respect explicit overrides. Limit discovery to the render subprocess."""
    env = os.environ.copy()
    # Match the stable capture path on system Chrome versions with incompatible drawElementImage.
    env.setdefault("PRODUCER_FORCE_SCREENSHOT","true")
    if env.get("HYPERFRAMES_BROWSER_PATH") or env.get("PRODUCER_HEADLESS_SHELL_PATH"):
        return env
    if sys.platform == "darwin":
        choices = [Path("/Applications") / name / "Contents/MacOS" / name[:-4]
                   for name in ("Google Chrome.app", "Chromium.app", "Microsoft Edge.app")]
    elif os.name == "nt":
        choices = [Path(env[key]) / app for key in ("ProgramFiles", "ProgramFiles(x86)", "LOCALAPPDATA")
                   if env.get(key) for app in ("Google/Chrome/Application/chrome.exe",
                                               "Microsoft/Edge/Application/msedge.exe")]
    else:
        choices = [Path(binary) for cmd in ("google-chrome", "chromium", "chromium-browser")
                   if (binary := shutil.which(cmd))]
    for path in choices:
        if path.is_file() and os.access(path, os.X_OK):
            env["HYPERFRAMES_BROWSER_PATH"] = str(path)
            break
    return env


def prerequisites():
    missing = []
    for cmd in ("ffmpeg", "ffprobe", "node", "npm"):
        resolved = shutil.which(cmd)
        if not resolved:
            missing.append(cmd)
        elif cmd != "npm":
            arg = "--version" if cmd == "node" else "-version"
            result = subprocess.run([resolved, arg], capture_output=True, timeout=20)
            if result.returncode:
                missing.append(cmd)
            elif cmd == "node" and int(result.stdout.strip().lstrip(b'v').split(b'.')[0]) < 22:
                missing.append("Node.js 22+")
    return missing


def runtime_issues():
    missing = []
    for name, version in PACKAGES.items():
        manifest = MODULES / name / "package.json"
        if not manifest.is_file() or json.loads(manifest.read_text(encoding="utf-8")).get("version") != version:
            missing.append(f"{name}@{version}")
    for file in (ENGINE, GSAP, FONT / "index.css", FONT / "LICENSE"):
        if not file.is_file():
            missing.append(str(file.relative_to(MODULES)))
    return missing


def check_model():
    return MODEL.is_file() and hashlib.sha256(MODEL.read_bytes()).hexdigest() == MODEL_SHA


def doctor(person=False):
    missing = prerequisites()
    if missing:
        print("缺少或无法运行：", ", ".join(missing), "。请先让 Codex 根据本机补齐基础环境。")
    issues = runtime_issues()
    if issues:
        print("预览组件未就绪。确认后运行 prepare。缺少：", ", ".join(issues))
    if person:
        if not MASK_PY.is_file() or not check_model():
            issues.append("person")
            print("真人分割未就绪。可在确认后运行 prepare --person。")
        elif subprocess.run([str(MASK_PY), "-c", "import mediapipe, cv2, numpy"]).returncode:
            issues.append("person")
    if missing or issues:
        return 1
    env = browser_environment()
    if env.get("HYPERFRAMES_BROWSER_PATH") or env.get("PRODUCER_HEADLESS_SHELL_PATH"):
        print("将使用本机已有浏览器执行检查与渲染。")
    else:
        print("首次渲染可能需要下载浏览器，等待下载完成后再判断。")
    print(f"Skill {VERSION} · 预览依赖检查通过。请用 demo 验证实际渲染。")
    return 0


def prepare(person=False):
    missing = prerequisites()
    if missing:
        raise ValueError("先补齐基础环境：" + ", ".join(missing))
    RUNTIME.mkdir(parents=True, exist_ok=True)
    if runtime_issues():
        manifest = RUNTIME / "package.json"
        if not manifest.exists():
            manifest.write_text('{"name":"naive-video-runtime","private":true}\n', encoding="utf-8")
        cmd = [shutil.which("npm"), "install", "--prefix", str(RUNTIME), "--ignore-scripts",
               "--no-fund", "--no-audit", "--save-exact"]
        subprocess.run(cmd + [f"{k}@{v}" for k, v in PACKAGES.items()], cwd=RUNTIME, check=True)
    if person:
        if not MASK_PY.is_file():
            subprocess.run([sys.executable, "-m", "venv", str(MASK_ENV)], check=True)
        subprocess.run([str(MASK_PY), "-m", "pip", "install", "--only-binary=:all:",
                        "mediapipe==0.10.32"], check=True)
        if not check_model():
            with urllib.request.urlopen(MODEL_URL, timeout=60) as stream:
                data = stream.read(1_000_000)
            if hashlib.sha256(data).hexdigest() != MODEL_SHA:
                raise ValueError("分割模型校验失败，请检查下载来源。")
            MODEL.write_bytes(data)
    return doctor(person)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="action", required=True)
    sub.add_parser("install").add_argument("--upgrade", action="store_true")
    for name in ("doctor", "prepare"):
        sub.add_parser(name).add_argument("--person", action="store_true")
    args = parser.parse_args()
    if args.action == "install":
        install(args.upgrade)
        return 0
    if args.action == "prepare":
        return prepare(args.person)
    return doctor(args.person)


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (ValueError, OSError, subprocess.SubprocessError) as error:
        sys.exit(f"未完成：{error}")
