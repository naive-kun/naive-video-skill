"""Assemble a standalone, offline R14/R15 page using a local Three.js package."""

import argparse
import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
VERSION = "0.180.0"


def module_uri(source):
    return "data:text/javascript;base64," + base64.b64encode(source.encode()).decode()


def short_label(text):
    text = text.strip()
    if not text or len(text) > 8 or not text.isprintable():
        raise argparse.ArgumentTypeError("Use 1–8 visible characters per label.")
    return text


def build(args):
    package = args.three.expanduser().resolve()
    info = json.loads((package / "package.json").read_text(encoding="utf-8"))
    if info.get("name") != "three" or info.get("version") != VERSION:
        raise ValueError(f"Expected three@{VERSION} in --three.")
    modules = {
        "three": "build/three.module.min.js",
        "three/core": "build/three.core.min.js",
        "desk/rounded": "examples/jsm/geometries/RoundedBoxGeometry.js",
        "desk/room": "examples/jsm/environments/RoomEnvironment.js",
    }
    imports = {}
    for key, name in modules.items():
        source = (package / name).read_text(encoding="utf-8")
        if key == "three":
            # A data URL module has no directory for relative imports.
            source = source.replace("./three.core.min.js", "three/core")
        imports[key] = module_uri(source)
    config = {k: v for k, v in vars(args).items() if k not in ("three", "out")}
    config["license"] = (package / "LICENSE").read_text(encoding="utf-8")
    page = (ROOT / "page.html").read_text(encoding="utf-8")
    page = page.replace("__IMPORTS__", json.dumps({"imports": imports}))
    page = page.replace("__SCENE__", (ROOT / "scene.js").read_text(encoding="utf-8"))
    page = page.replace("__CONFIG__", json.dumps(config, ensure_ascii=False).replace("<", "\\u003c"))
    target = args.out.expanduser().absolute()
    if target.suffix.lower() != ".html":
        raise ValueError("--out must be a new .html file.")
    with target.open("x", encoding="utf-8") as output:
        output.write(page)
    print(target)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--three", type=Path, required=True, help="Path to the three package directory")
    parser.add_argument("--out", type=Path, required=True, help="New HTML page in your own project")
    parser.add_argument("--shot", choices=("R14", "R15"), default="R14")
    parser.add_argument("--width", type=int, choices=(1280, 1920, 3840), default=1280)
    parser.add_argument("--left", type=short_label, default="工作室")
    parser.add_argument("--right", type=short_label, default="仓库")
    parser.add_argument("--paper", type=short_label, default="出库单")
    parser.add_argument("--pass-label", type=short_label, default="直接通行")
    parser.add_argument("--hold-label", type=short_label, default="人工复核")
    args = parser.parse_args()
    try:
        build(args)
    except (OSError, ValueError, AttributeError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
