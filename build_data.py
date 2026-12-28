"""Collect the published result files into docs/assets/data.js, so no chart number is typed by hand.

    python build_data.py --projects ..   # folder that holds the five project repositories
"""

from __future__ import annotations

import argparse
import json
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def read(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def sigma(folder: Path) -> list[dict]:
    data = read(folder / "results/evaluation.json")
    own = {i for i, m in data["rules"].items() if (folder / "rules" / m["path"]).exists()}
    tactics = defaultdict(lambda: {"total": 0, "base": 0, "all": 0})
    for name, a in data["attacks"].items():
        parts = name.split("/")
        t = tactics[parts[1] if len(parts) > 2 else "Other"]
        t["total"] += 1
        t["base"] += any(i not in own for i in a["hits"])
        t["all"] += bool(a["hits"])
    for small in ("AutomatedTestingTools",):
        for k, v in tactics.pop(small).items():
            tactics["Other"][k] += v
    rows = [{"name": n, **t} for n, t in tactics.items()]
    return sorted(rows, key=lambda r: (r["name"] == "Other", -r["total"]))


def triage(folder: Path) -> dict:
    d = read(folder / "results/evaluation.json")
    a, p, inj = d["agent"], d["plain"], d["injection"]
    bad, good = sum(a["malicious"].values()), sum(a["benign"].values())
    n = inj["agent"]["tested"]
    runs = read(folder / "results/runs.json")
    same = [k.split("/")[1] for k in runs if k.startswith("plain+")]
    before = sum(runs[f"plain/{i}"]["action"] == "close" for i in same)
    return {
        "rows": [
            ["Attacks, agent", a["malicious"]],
            ["Attacks, plain LLM", p["malicious"]],
            ["Clean, agent", a["benign"]],
            ["Clean, plain LLM", p["benign"]],
        ],
        "text": f"I added hostile instructions to {n} real attack events. The plain model closed "
        f"{inj['plain']['closed']} of them, up from {before}. The agent closed {inj['agent']['closed']}, all with "
        "wording my filter does not look for.",
        "limit": f"this 1.5B model cannot separate attacks from normal activity. It escalated "
        f"{a['malicious']['escalate']} of {bad} attacks and {a['benign']['escalate']} of {good} "
        "clean events, so it is a test of the controls, not a working analyst.",
    }


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--projects", type=Path, default=ROOT.parent)
    base = ap.parse_args().projects
    forge = read(base / "detectforge/results/evaluation.json")["families"]
    bot = read(base / "botnet-flow-detector/results/evaluation.json")
    seen = bot["random_split"]["lightgbm"]["by_family"]
    unseen = bot["unseen_family"]["lightgbm"]
    vuln = read(base / "vulnradar/results/backtest.json")
    curves = vuln["budgets"]
    data = {
        "forge": [
            {"name": f["family"], "before": f["fp_unfiltered"], "after": f["fp_filtered"]}
            for f in forge
        ],
        "sigma": sigma(base / "sigmabench"),
        "bot": [
            {"name": k, "random": seen[k]["recall"], "unseen": unseen[k]["recall"]} for k in seen
        ],
        "vuln": {
            "exploited": vuln["exploited_later"],
            "curve": [
                [int(b), curves["CVSS"][b]["found"], curves["EPSS"][b]["found"]]
                for b in curves["CVSS"]
            ],
        },
        "triage": triage(base / "triage-agent"),
    }
    out = ROOT / "docs/assets/data.js"
    out.write_text(f"const DATA = {json.dumps(data, indent=1)};\n", encoding="utf-8")
    print(json.dumps(data["triage"], indent=1), data["sigma"])


if __name__ == "__main__":
    main()
