"""Export public TTC incident fields for the browser explorer.

Run with DuckDB installed. Pass the normalized TTC fact parquet as the only argument.
"""
import json
from pathlib import Path
import re
import sys

import duckdb

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "src/demos/ttc-pulse/data/drill-index.json"
OUTPUT = ROOT / "public/demos/ttc-pulse/explorer"

entries = json.loads(INDEX.read_text())["entities"]
by_key = {(e["mode"], e["scope"], e["id"]): e for e in entries}
rows_by_file = {e["file"]: [] for e in entries}
connection = duckdb.connect()
rows = connection.execute(
    """
    SELECT mode, route_short_name_norm, route_id_gtfs, station_canonical,
           line_code_norm, CAST(service_date AS VARCHAR), hour_bin,
           incident_category, min_delay, direction_norm
    FROM read_parquet(?)
    WHERE service_date BETWEEN DATE '2014-01-01' AND DATE '2026-01-31'
    ORDER BY service_date, hour_bin, event_id
    """,
    [sys.argv[1]],
).fetchall()
for mode, route, gtfs, station, line, date, hour, cause, delay, direction in rows:
    row = [date, hour, cause or "Unknown", delay, direction or ""]
    keys = (
        [(mode, "station", station), (mode, "line", f"line-{line}")]
        if mode == "subway"
        else [(mode, "route", gtfs or route)]
    )
    for key in keys:
        entry = by_key.get(key)
        if entry:
            rows_by_file[entry["file"]].append(row)

for entry in entries:
    file = entry["file"]
    assert re.fullmatch(r"[a-z0-9-]+", file), file
    assert len(rows_by_file[file]) == entry["n"], (file, len(rows_by_file[file]), entry["n"])

OUTPUT.mkdir(parents=True, exist_ok=True)
for file, rows in rows_by_file.items():
    # Store lookup strings once per file. Each row remains one recorded event.
    causes = sorted({row[2] for row in rows})
    directions = sorted({row[4] for row in rows})
    cause_ids = {c: i for i, c in enumerate(causes)}
    direction_ids = {d: i for i, d in enumerate(directions)}
    payload = {
        "causes": causes,
        "directions": directions,
        "rows": [
            [int(date.replace("-", "")), hour, cause_ids[cause], delay, direction_ids[direction]]
            for date, hour, cause, delay, direction in rows
        ],
    }
    (OUTPUT / f"{file}.json").write_text(json.dumps(payload, separators=(",", ":"), allow_nan=False))

print(f"Exported {len(entries)} files. Every entity count matches the historical dashboard.")
