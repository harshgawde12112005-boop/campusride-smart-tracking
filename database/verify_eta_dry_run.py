#!/usr/bin/env python3
"""Offline route-stop and ETA sequence reconciliation for CampusRide."""

from __future__ import annotations

import csv
import json
import re
import sys
from collections import Counter, defaultdict
from datetime import datetime
from decimal import Decimal, InvalidOperation
from pathlib import Path
from typing import Any


EXPECTED_ETA_ROWS = 14_040
ROUTE_HEADER = (
    "Route",
    "Stop_Sequence",
    "Driver Name",
    "Stop",
    "Morning Pick-up (8:45 AM Arrival)",
    "Evening Drop-off (3:00 PM Departure)",
)
ETA_HEADER = (
    "route_id",
    "shift",
    "current_stop_sequence",
    "target_stop_sequence",
    "target_stop_name",
    "scheduled_arrival_time",
    "time_of_day_category",
    "day_of_week",
    "distance_to_target_km",
    "current_speed_kmph",
    "historical_avg_time_mins",
    "traffic_level",
    "stops_remaining_count",
    "weather_condition",
    "dwell_time_at_last_stop_mins",
    "previous_stop_delay_mins",
    "special_event_flag",
    "actual_eta_minutes",
    "delay_minutes",
)
DOCUMENTED_ROUTE_CODES = {
    *(str(number) for number in range(1, 15)),
    *(str(number) for number in range(16, 22)),
    "27",
    *(str(number) for number in range(30, 34)),
    *(str(number) for number in range(35, 39)),
}
WEEKDAYS = {
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
}
INTEGER_FIELDS = {
    "current_stop_sequence",
    "target_stop_sequence",
    "traffic_level",
    "stops_remaining_count",
}
DECIMAL_FIELDS = {
    "distance_to_target_km",
    "current_speed_kmph",
    "historical_avg_time_mins",
    "dwell_time_at_last_stop_mins",
    "previous_stop_delay_mins",
    "actual_eta_minutes",
    "delay_minutes",
}
NONNEGATIVE_FIELDS = {
    "distance_to_target_km",
    "current_speed_kmph",
    "historical_avg_time_mins",
    "dwell_time_at_last_stop_mins",
    "actual_eta_minutes",
}
INTEGER_RANGES = {
    "current_stop_sequence": (1, 65_535),
    "target_stop_sequence": (1, 65_535),
    "traffic_level": (0, 255),
    "stops_remaining_count": (0, 65_535),
}
DECIMAL_SPECS = {
    "distance_to_target_km": (5, 2),
    "current_speed_kmph": (4, 1),
    "historical_avg_time_mins": (5, 1),
    "dwell_time_at_last_stop_mins": (4, 2),
    "previous_stop_delay_mins": (5, 2),
    "actual_eta_minutes": (5, 2),
    "delay_minutes": (5, 2),
}
VARCHAR_LIMITS = {
    "shift": 10,
    "target_stop_name": 100,
    "time_of_day_category": 20,
    "day_of_week": 9,
    "weather_condition": 20,
}
OPTIONAL_ETA_FIELDS = {
    "current_stop_sequence",
    "scheduled_arrival_time",
    "time_of_day_category",
    "day_of_week",
    "distance_to_target_km",
    "current_speed_kmph",
    "historical_avg_time_mins",
    "traffic_level",
    "stops_remaining_count",
    "weather_condition",
    "dwell_time_at_last_stop_mins",
    "previous_stop_delay_mins",
    "special_event_flag",
    "delay_minutes",
}


def read_csv_records(path: Path) -> tuple[list[str], list[dict[str, Any]], int, list[str]]:
    """Read CSV records, retaining record ordinals and reporting width errors."""
    records: list[dict[str, Any]] = []
    issues: list[str] = []
    blank_rows = 0

    try:
        with path.open("r", encoding="utf-8-sig", newline="") as stream:
            reader = csv.reader(stream, strict=True)
            header = next(reader, None)
            if header is None:
                return [], [], 0, ["CSV is empty; header is missing."]

            if len(header) != len(set(header)):
                issues.append("CSV header contains duplicate column names.")

            data_record_number = 0
            while True:
                try:
                    row = next(reader)
                except StopIteration:
                    break

                if not row or all(value == "" for value in row):
                    blank_rows += 1
                    continue

                data_record_number += 1
                physical_line = reader.line_num
                if len(row) != len(header):
                    issues.append(
                        f"data record {data_record_number} (ending at physical "
                        f"line {physical_line}) has {len(row)} fields; expected "
                        f"{len(header)}."
                    )

                values = {
                    name: row[index] if index < len(row) else ""
                    for index, name in enumerate(header)
                }
                records.append(
                    {
                        "record_number": data_record_number,
                        "physical_line": physical_line,
                        "values": values,
                        "extra_fields": row[len(header) :],
                    }
                )
    except (OSError, UnicodeError, csv.Error) as error:
        raise RuntimeError(f"Could not completely parse {path.name}: {error}") from error

    return header, records, blank_rows, issues


def parse_integer(value: str) -> int | None:
    value = value.strip()
    if not value or re.fullmatch(r"[+-]?\d+", value) is None:
        return None
    try:
        return int(value)
    except ValueError:
        return None


def parse_decimal(value: str) -> Decimal | None:
    value = value.strip()
    if not value:
        return None
    try:
        number = Decimal(value)
    except InvalidOperation:
        return None
    return number if number.is_finite() else None


def normalized_route_code(value: str) -> str:
    """README rule: trim outer whitespace only; retain case and punctuation."""
    return value.strip()


def parse_route_schedule(value: str) -> str | None:
    value = value.strip()
    if not value:
        return None
    try:
        return datetime.strptime(value, "%I:%M %p").strftime("%H:%M")
    except ValueError:
        return None


def parse_eta_time(value: str) -> bool:
    value = value.strip()
    if not value:
        return False
    try:
        datetime.strptime(value, "%H:%M")
        return True
    except ValueError:
        return False


def add_issue(target: dict[int, list[str]], row_number: int, message: str) -> None:
    target[row_number].append(message)


def main() -> int:
    database_dir = Path(__file__).resolve().parent
    imports_dir = database_dir / "imports"
    routes_path = imports_dir / "cdgi_bus_routes_cleaned.csv"
    eta_path = imports_dir / "cdgi_bus_eta_delay_training_dataset.csv"
    readme_path = database_dir / "README.md"

    try:
        readme = readme_path.read_text(encoding="utf-8")
        route_header, route_records, route_blank_rows, route_file_issues = (
            read_csv_records(routes_path)
        )
        eta_header, eta_records, eta_blank_rows, eta_file_issues = read_csv_records(
            eta_path
        )
    except (OSError, UnicodeError, RuntimeError) as error:
        print(f"FATAL: {error}", file=sys.stderr)
        return 2

    normalized_readme = re.sub(r"\s+", " ", readme)
    documentation_checks = {
        "morning_formula_documented": (
            "Morning: target_stop_order_canonical = target_stop_sequence"
            in normalized_readme
        ),
        "evening_formula_documented": (
            "Evening: target_stop_order_canonical = N + 1 - target_stop_sequence"
            in normalized_readme
        ),
        "route_code_outer_trim_documented": (
            "trim outer whitespace only" in normalized_readme.lower()
        ),
        "exact_route_order_label_check_documented": (
            re.search(
                r"route csv label at that exact `?\(Route, Stop_Sequence\)`? "
                r"to equal `target_stop_name`",
                normalized_readme,
                re.IGNORECASE,
            )
            is not None
        ),
    }

    file_issues: list[str] = []
    file_issues.extend(f"README rule not found: {name}" for name, ok in documentation_checks.items() if not ok)
    file_issues.extend(f"Route CSV: {issue}" for issue in route_file_issues)
    file_issues.extend(f"ETA CSV: {issue}" for issue in eta_file_issues)
    file_issues.extend(
        f"Route CSV missing required header: {name}"
        for name in ROUTE_HEADER
        if name not in route_header
    )
    file_issues.extend(
        f"ETA CSV missing required header: {name}"
        for name in ETA_HEADER
        if name not in eta_header
    )

    route_row_issues: dict[int, list[str]] = defaultdict(list)
    route_records_by_code: dict[str, list[dict[str, Any]]] = defaultdict(list)
    route_rows_by_code_order: dict[tuple[str, int], list[dict[str, Any]]] = defaultdict(list)
    raw_route_codes_by_normalized: dict[str, set[str]] = defaultdict(set)
    route_schedule_values: dict[tuple[str, int, str], list[tuple[int, str]]] = defaultdict(list)
    route_code_counts: Counter[str] = Counter()

    for record in route_records:
        row_number = record["record_number"]
        row = record["values"]
        raw_code = row.get("Route", "")
        code = normalized_route_code(raw_code)
        raw_route_codes_by_normalized[code].add(raw_code)

        if not code:
            add_issue(route_row_issues, row_number, "empty route code")
        elif not code.isdigit():
            add_issue(
                route_row_issues,
                row_number,
                f"route code {raw_code!r} is not a decimal source code",
            )
        else:
            route_records_by_code[code].append(record)
            route_code_counts[code] += 1

        sequence = parse_integer(row.get("Stop_Sequence", ""))
        if sequence is None or sequence < 1:
            add_issue(
                route_row_issues,
                row_number,
                f"invalid Stop_Sequence {row.get('Stop_Sequence', '')!r}; "
                "expected a positive integer",
            )
        elif code:
            route_rows_by_code_order[(code, sequence)].append(record)

        stop_label = row.get("Stop", "")
        if not stop_label:
            add_issue(route_row_issues, row_number, "empty Stop label")
        elif len(stop_label) > VARCHAR_LIMITS["target_stop_name"]:
            add_issue(
                route_row_issues,
                row_number,
                "Stop label exceeds documented VARCHAR(100) capacity",
            )

        if code and sequence is not None and sequence >= 1:
            for kind, column in (
                ("MorningPickup", "Morning Pick-up (8:45 AM Arrival)"),
                ("EveningDropoff", "Evening Drop-off (3:00 PM Departure)"),
            ):
                raw_time = row.get(column, "")
                normalized_time = parse_route_schedule(raw_time)
                if normalized_time is None:
                    add_issue(
                        route_row_issues,
                        row_number,
                        f"invalid or empty {column}: {raw_time!r}",
                    )
                else:
                    route_schedule_values[(code, sequence, kind)].append(
                        (row_number, normalized_time)
                    )

    continuity: dict[str, dict[str, Any]] = {}
    route_duplicate_pairs: list[dict[str, Any]] = []
    repeated_labels_within_route: list[dict[str, Any]] = []
    route_label_index: dict[tuple[str, int], str] = {}

    for code, records in sorted(route_records_by_code.items()):
        sequences = [
            parse_integer(record["values"].get("Stop_Sequence", ""))
            for record in records
        ]
        valid_sequences = [value for value in sequences if value is not None and value >= 1]
        duplicates = sorted(
            sequence
            for sequence, count in Counter(valid_sequences).items()
            if count > 1
        )
        expected = set(range(1, len(records) + 1))
        actual = set(valid_sequences)
        missing = sorted(expected - actual)
        outside = sorted(actual - expected)
        is_contiguous = (
            len(valid_sequences) == len(records)
            and not duplicates
            and not missing
            and not outside
        )
        continuity[code] = {
            "stop_count": len(records) if is_contiguous else None,
            "source_row_count": len(records),
            "contiguous_from_1": is_contiguous,
            "missing_sequences": missing,
            "out_of_expected_range": outside,
            "duplicate_sequence_values": duplicates,
        }

        for sequence in duplicates:
            duplicate_records = route_rows_by_code_order[(code, sequence)]
            route_duplicate_pairs.append(
                {
                    "route_code": code,
                    "sequence": sequence,
                    "source_rows": [item["record_number"] for item in duplicate_records],
                }
            )
            for item in duplicate_records:
                add_issue(
                    route_row_issues,
                    item["record_number"],
                    f"duplicate route/order pair ({code}, {sequence})",
                )

        if not is_contiguous:
            continuity_text = (
                f"route {code} sequence is not verified contiguous from 1 through N "
                f"(missing={missing}, outside={outside}, duplicates={duplicates})"
            )
            for item in records:
                sequence = parse_integer(item["values"].get("Stop_Sequence", ""))
                if sequence is None or sequence < 1 or missing or outside or duplicates:
                    add_issue(route_row_issues, item["record_number"], continuity_text)

        by_label: dict[str, list[int]] = defaultdict(list)
        for item in records:
            sequence = parse_integer(item["values"].get("Stop_Sequence", ""))
            label = item["values"].get("Stop", "")
            if sequence is not None and sequence >= 1 and label:
                by_label[label].append(sequence)
        for label, sequence_values in sorted(by_label.items()):
            if len(sequence_values) > 1:
                repeated_labels_within_route.append(
                    {
                        "route_code": code,
                        "exact_label": label,
                        "orders": sorted(sequence_values),
                        "note": "reported as repeated source labels; not merged",
                    }
                )

    for (code, sequence), records in route_rows_by_code_order.items():
        if len(records) == 1:
            label = records[0]["values"].get("Stop", "")
            if label:
                route_label_index[(code, sequence)] = label

    for (code, sequence, kind), values in route_schedule_values.items():
        if len(values) > 1:
            distinct_times = sorted({value for _, value in values})
            for row_number, _ in values:
                add_issue(
                    route_row_issues,
                    row_number,
                    f"duplicate source schedule key ({code}, {sequence}, {kind}); "
                    f"times={distinct_times}",
                )

    eta_row_issues: dict[int, list[str]] = defaultdict(list)
    eta_failure_details: list[dict[str, Any]] = []
    eta_shift_counts: Counter[str] = Counter()
    eta_validation_issue_counts: Counter[str] = Counter()
    route_mapping_counts: Counter[str] = Counter()
    formula_counts: Counter[str] = Counter()
    label_counts: Counter[str] = Counter()
    eta_null_counts: Counter[str] = Counter()
    eta_code_values: set[str] = set()
    eta_codes_with_no_route: set[str] = set()

    for record in eta_records:
        row_number = record["record_number"]
        row = record["values"]
        issues: list[str] = []
        raw_code = row.get("route_id", "")
        code = normalized_route_code(raw_code)
        if code:
            eta_code_values.add(code)

        if not code or not code.isdigit():
            route_mapping_counts["invalid_code_format"] += 1
            issues.append(f"invalid source route code {raw_code!r}")
        elif code not in route_records_by_code:
            route_mapping_counts["missing_source_route_match"] += 1
            eta_codes_with_no_route.add(code)
            issues.append(
                f"source route code {code!r} is absent from route CSV Route values"
            )
        else:
            route_mapping_counts["matched_source_route_code"] += 1
            if len(raw_route_codes_by_normalized.get(code, set())) > 1:
                route_mapping_counts["trimmed_raw_variants"] += 1

        shift = row.get("shift", "")
        eta_shift_counts[shift if shift else "<blank>"] += 1
        if shift not in ("Morning", "Evening"):
            issues.append(f"invalid shift {shift!r}; expected Morning or Evening")

        route_info = continuity.get(code)
        stop_count = route_info["stop_count"] if route_info else None
        if route_info and stop_count is None:
            issues.append(
                f"route {code} has no verified N because its route-stop sequence "
                "is malformed or non-contiguous"
            )

        target_raw = row.get("target_stop_sequence", "")
        target_sequence = parse_integer(target_raw)
        canonical_order: int | None = None
        if target_sequence is None:
            issues.append(
                f"invalid target_stop_sequence {target_raw!r}; expected an integer"
            )
        else:
            if target_sequence < 1:
                issues.append(
                    f"target_stop_sequence {target_sequence} is not positive"
                )
        if target_sequence is not None and stop_count is not None and shift in ("Morning", "Evening"):
            canonical_order = (
                target_sequence
                if shift == "Morning"
                else stop_count + 1 - target_sequence
            )
            formula_counts["calculated"] += 1
            if 1 <= canonical_order <= stop_count:
                formula_counts["in_range"] += 1
            else:
                formula_counts["out_of_range"] += 1
                issues.append(
                    f"calculated canonical order {canonical_order} is outside "
                    f"1..{stop_count}"
                )
        else:
            formula_counts["unresolved"] += 1

        expected_label: str | None = None
        actual_label = row.get("target_stop_name", "")
        if canonical_order is not None and stop_count is not None and 1 <= canonical_order <= stop_count:
            label_counts["checked"] += 1
            expected_label = route_label_index.get((code, canonical_order))
            if expected_label is None:
                label_counts["unresolved_route_order"] += 1
                issues.append(
                    f"route CSV has no unique nonempty label for "
                    f"({code}, {canonical_order})"
                )
            elif actual_label == expected_label:
                label_counts["matches"] += 1
            else:
                label_counts["mismatches"] += 1
                issues.append(
                    "exact stop-label mismatch (no label trimming or case-folding): "
                    f"expected {expected_label!r}, got {actual_label!r}"
                )
        else:
            label_counts["unresolved"] += 1

        if not actual_label:
            issues.append("target_stop_name is empty")

        current_raw = row.get("current_stop_sequence", "")
        if not current_raw:
            eta_null_counts["current_stop_sequence"] += 1
        else:
            current_sequence = parse_integer(current_raw)
            if (
                current_sequence is None
                or not INTEGER_RANGES["current_stop_sequence"][0]
                <= current_sequence
                <= INTEGER_RANGES["current_stop_sequence"][1]
            ):
                issues.append(
                    f"invalid current_stop_sequence {current_raw!r}; "
                    "outside documented SMALLINT UNSIGNED sequence range"
                )
            elif stop_count is not None and current_sequence > stop_count:
                issues.append(
                    f"current_stop_sequence {current_sequence} is outside "
                    f"the source route range 1..{stop_count}"
                )

        for field in sorted(INTEGER_FIELDS):
            if field == "current_stop_sequence":
                continue
            raw_value = row.get(field, "")
            if not raw_value:
                eta_null_counts[field] += 1
                if field not in OPTIONAL_ETA_FIELDS:
                    issues.append(f"required integer field {field} is empty")
                continue
            parsed = parse_integer(raw_value)
            if parsed is None:
                issues.append(f"{field} is not an integer: {raw_value!r}")
            else:
                minimum, maximum = INTEGER_RANGES[field]
                if not minimum <= parsed <= maximum:
                    issues.append(
                        f"{field}={parsed} is outside documented range "
                        f"{minimum}..{maximum}"
                    )

        for field in sorted(DECIMAL_FIELDS):
            raw_value = row.get(field, "")
            if not raw_value:
                eta_null_counts[field] += 1
                if field not in OPTIONAL_ETA_FIELDS:
                    issues.append(f"required numeric field {field} is empty")
                continue
            parsed = parse_decimal(raw_value)
            if parsed is None:
                issues.append(f"{field} is not a finite decimal: {raw_value!r}")
            else:
                precision, scale = DECIMAL_SPECS[field]
                parts = parsed.as_tuple()
                actual_scale = max(0, -parts.exponent)
                integer_digits = max(0, len(parts.digits) + parts.exponent)
                if actual_scale > scale or integer_digits > precision - scale:
                    issues.append(
                        f"{field}={raw_value!r} does not fit "
                        f"DECIMAL({precision},{scale})"
                    )
                if field in NONNEGATIVE_FIELDS and parsed < 0:
                    issues.append(f"{field} must be nonnegative; got {raw_value!r}")

        for field, maximum_length in VARCHAR_LIMITS.items():
            value = row.get(field, "")
            if value and len(value) > maximum_length:
                issues.append(
                    f"{field} length {len(value)} exceeds documented "
                    f"VARCHAR({maximum_length}) capacity"
                )

        scheduled_time = row.get("scheduled_arrival_time", "")
        if not scheduled_time:
            eta_null_counts["scheduled_arrival_time"] += 1
        elif not parse_eta_time(scheduled_time):
            issues.append(
                f"scheduled_arrival_time is not a valid HH:MM time: "
                f"{scheduled_time!r}"
            )

        day = row.get("day_of_week", "")
        if not day:
            eta_null_counts["day_of_week"] += 1
        elif day not in WEEKDAYS:
            issues.append(
                f"day_of_week {day!r} violates documented Monday-Saturday CHECK"
            )

        flag = row.get("special_event_flag", "")
        if not flag:
            eta_null_counts["special_event_flag"] += 1
        elif flag not in ("0", "1"):
            issues.append(
                f"special_event_flag must be 0 or 1 when present; got {flag!r}"
            )

        if issues:
            eta_row_issues[row_number].extend(issues)
            eta_validation_issue_counts.update(issues)
            eta_failure_details.append(
                {
                    "source_row_number": row_number,
                    "route_code": code,
                    "shift": shift,
                    "target_stop_sequence": target_raw,
                    "calculated_canonical_order": canonical_order,
                    "expected_route_csv_label": expected_label,
                    "source_target_stop_name": actual_label,
                    "reasons": issues,
                }
            )

    route_codes = set(route_records_by_code)
    eta_matched_codes = eta_code_values & route_codes
    missing_documented_route_codes = sorted(DOCUMENTED_ROUTE_CODES - route_codes)
    extra_route_codes = sorted(route_codes - DOCUMENTED_ROUTE_CODES)
    route_codes_not_referenced_by_eta = sorted(route_codes - eta_code_values)
    missing_eta_codes = sorted(eta_codes_with_no_route)

    valid_eta_rows = len(eta_records) - len(eta_failure_details)
    invalid_eta_rows = len(eta_failure_details)
    route_schedule_candidate_count = sum(len(values) for values in route_schedule_values.values())
    route_schedule_duplicate_keys = [
        {
            "route_code": key[0],
            "stop_sequence": key[1],
            "schedule_kind": key[2],
            "source_rows": [row_number for row_number, _ in values],
            "times": sorted({value for _, value in values}),
        }
        for key, values in sorted(route_schedule_values.items())
        if len(values) > 1
    ]

    report = {
        "inputs": {
            "route_csv_records_examined": len(route_records),
            "eta_csv_records_examined": len(eta_records),
            "expected_eta_records": EXPECTED_ETA_ROWS,
            "eta_count_matches_expected": len(eta_records) == EXPECTED_ETA_ROWS,
            "blank_physical_rows_excluded": {
                "routes": route_blank_rows,
                "eta": eta_blank_rows,
            },
            "route_csv_headers": route_header,
            "eta_csv_headers": eta_header,
        },
        "documentation_checks": documentation_checks,
        "route_stop_validation": {
            "source_route_code_count": len(route_codes),
            "source_route_codes": sorted(
                route_codes, key=lambda value: (not value.isdigit(), int(value) if value.isdigit() else value)
            ),
            "documented_route_codes_missing_from_csv": missing_documented_route_codes,
            "undocumented_route_codes_in_csv": extra_route_codes,
            "route_stop_counts_by_code": {
                code: continuity[code]["stop_count"]
                for code in sorted(continuity)
            },
            "continuity_by_route": continuity,
            "duplicate_route_order_pairs": route_duplicate_pairs,
            "same_exact_label_at_multiple_orders": repeated_labels_within_route,
            "route_rows_with_issues": len(route_row_issues),
            "route_row_issue_count": sum(len(issues) for issues in route_row_issues.values()),
            "physical_stop_identity_unresolved_route_stop_rows": len(route_records),
            "physical_stop_identity_unresolved_unique_route_order_pairs": len(
                route_rows_by_code_order
            ),
            "schedule_candidate_cells": len(route_records) * 2,
            "schedule_candidate_values_parsed": route_schedule_candidate_count,
            "schedule_candidate_values_invalid": (
                len(route_records) * 2 - route_schedule_candidate_count
            ),
            "duplicate_source_schedule_keys": route_schedule_duplicate_keys,
        },
        "eta_validation": {
            "valid_rows": valid_eta_rows,
            "invalid_rows": invalid_eta_rows,
            "shift_row_counts": dict(sorted(eta_shift_counts.items())),
            "route_code_mapping_row_counts": dict(sorted(route_mapping_counts.items())),
            "unique_eta_source_codes": sorted(eta_code_values),
            "unique_eta_codes_matched_to_route_csv": sorted(eta_matched_codes),
            "eta_codes_missing_from_route_csv": missing_eta_codes,
            "route_codes_not_used_by_eta": route_codes_not_referenced_by_eta,
            "canonical_order_counts": dict(sorted(formula_counts.items())),
            "exact_label_validation_counts": dict(sorted(label_counts.items())),
            "null_counts_by_optional_field": dict(sorted(eta_null_counts.items())),
            "issue_counts_by_reason": dict(sorted(eta_validation_issue_counts.items())),
        },
        "offline_limits": {
            "stop_label_comparison": (
                "Exact source string equality; no trimming, case-folding, "
                "similarity matching, or stop merging."
            ),
            "route_code_comparison": (
                "Trim outer whitespace only, preserving case and punctuation."
            ),
            "physical_stop_ids": (
                "Unresolved: neither CSV supplies an authoritative physical-stop "
                "crosswalk, database stop_id, address, or coordinates."
            ),
            "database_route_ids": (
                "Unresolved: ETA route_id values are matched only as source Route "
                "codes; no database ID is inferred."
            ),
            "live_schedule_conflicts": (
                "Uncheckable offline. Source-internal duplicate schedule keys are "
                "reported separately."
            ),
            "database_schema_constraints": (
                "Checked against type, nullability, range, and CHECK details "
                "documented in README; the live schema was not inspected."
            ),
        },
        "file_level_issues": file_issues,
        "route_row_failures": [
            {"source_row_number": row_number, "reasons": reasons}
            for row_number, reasons in sorted(route_row_issues.items())
        ],
        "eta_row_failures": eta_failure_details,
    }

    print(json.dumps(report, indent=2, ensure_ascii=False))

    has_findings = (
        bool(file_issues)
        or bool(route_row_issues)
        or invalid_eta_rows > 0
        or len(eta_records) != EXPECTED_ETA_ROWS
        or bool(missing_documented_route_codes)
        or bool(extra_route_codes)
    )
    return 1 if has_findings else 0


if __name__ == "__main__":
    raise SystemExit(main())
