# CampusRide database

## Scope and source files

This folder contains the CampusRide database schema, read-only schema
verification, and database-only import documentation and tooling.

- `schema.sql` documents the target database structure.
- `verify_schema_readonly.sql` reports live metadata for tables, columns,
  constraints, indexes, and CHECK constraints. It does not assert that the
  reported schema matches this design.
- `verify_import_readiness.sql` contains five read-only source-to-database
  mapping checks. `verify_routes.sql`, `verify_stops.sql`,
  `verify_drivers.sql`, `verify_route_stops.sql`, and `verify_schedules.sql`
  are standalone one-query copies for running those checks individually.
- All verification SQL files are SELECT-only. They do not import CSV data or
  modify the database. No importer is included in this folder.

The four added tables use InnoDB and specify `utf8mb4`; no collation is
specified. Verify the database collation before deployment. Do not infer the
live table definition from this file. `CREATE TABLE IF NOT EXISTS` does not
reconcile an already existing table with a changed definition.

## Tables and relationships

| Table | Purpose and relationships |
| --- | --- |
| `admins` | Admin identity and authentication fields. |
| `students` | Student identity and contact/profile fields. |
| `drivers` | Driver identity, phone, and license details. |
| `buses` | Bus identity, registration, capacity, and status. |
| `routes` | Route names and unique route codes. |
| `stops` | Stop names and optional address/coordinates. |
| `route_stops` | Joins routes to stops and stores each stop's route order. |
| `bus_assignments` | Associates a bus, driver, and route for an assignment date. |
| `trips` | Trip records linked to a bus assignment. |
| `live_tracking` | Location updates linked to trips. |
| `notifications` | Notification content with optional student/admin references. |
| `student_transit_preferences` | One preference row per student. `student_id` references `students`; the optional route/stop pair references `route_stops`. |
| `route_stop_schedules` | Schedule per route stop and schedule kind. The route/stop pair references `route_stops`. |
| `eta_import_batches` | Records the source filename, parsed source row count, and import timestamp for an ETA batch. It has no foreign keys. |
| `eta_training_observations` | Stores ETA observations. Each row references an import batch, a route, and a canonical route/stop order. |

Every foreign key in the four added tables explicitly uses
`ON DELETE RESTRICT ON UPDATE RESTRICT`. Parent rows cannot be deleted or
updated while referenced. The `eta_import_batches` table itself has no foreign
key; its child relationship is `eta_training_observations.batch_id`.

## Column definitions

`NOT NULL` and `NULL` below describe the target schema in `schema.sql`; they
are not claims about the current live database. Primary-key columns are
non-null.

### `student_transit_preferences`

| Column | Type | Nullability | Default / behavior |
| --- | --- | --- | --- |
| `student_id` | `INT` | `NOT NULL` | Primary key; FK to `students(student_id)` |
| `preferred_route_id` | `INT` | `NULL` | Optional route component |
| `boarding_stop_id` | `INT` | `NULL` | Optional stop component |
| `preferred_shift` | `VARCHAR(20)` | `NULL` | — |
| `alert_window_minutes` | `SMALLINT UNSIGNED` | `NULL` | — |
| `push_enabled` | `BOOLEAN` | `NOT NULL` | `TRUE` |
| `sms_enabled` | `BOOLEAN` | `NOT NULL` | `TRUE` |
| `guardian_alerts_enabled` | `BOOLEAN` | `NOT NULL` | `FALSE` |
| `guardian_phone` | `VARCHAR(20)` | `NULL` | — |
| `traffic_alerts_enabled` | `BOOLEAN` | `NOT NULL` | `TRUE` |
| `updated_at` | `TIMESTAMP` | `NOT NULL` | `CURRENT_TIMESTAMP`; updates on row update |

CHECK: `preferred_route_id` and `boarding_stop_id` must both be NULL or both be
non-NULL. No additional Boolean CHECK constraints are specified.

### `route_stop_schedules`

| Column | Type | Nullability | Default / behavior |
| --- | --- | --- | --- |
| `route_id` | `INT` | `NOT NULL` | Composite primary key; FK to `route_stops` |
| `stop_id` | `INT` | `NOT NULL` | Composite primary key; FK to `route_stops` |
| `schedule_kind` | `ENUM('MorningPickup','EveningDropoff')` | `NOT NULL` | Composite primary key |
| `scheduled_time` | `TIME` | `NOT NULL` | — |

### `eta_import_batches`

| Column | Type | Nullability | Default / behavior |
| --- | --- | --- | --- |
| `batch_id` | `INT` | `NOT NULL` | Auto-increment primary key |
| `source_filename` | `VARCHAR(255)` | `NOT NULL` | — |
| `source_row_count` | `INT UNSIGNED` | `NOT NULL` | Parsed nonblank data records, excluding header |
| `imported_at` | `TIMESTAMP` | `NOT NULL` | `CURRENT_TIMESTAMP` |

### `eta_training_observations`

| Column | Type | Nullability | Default / behavior |
| --- | --- | --- | --- |
| `observation_id` | `BIGINT` | `NOT NULL` | Auto-increment primary key |
| `batch_id` | `INT` | `NOT NULL` | FK to `eta_import_batches` |
| `source_row_number` | `INT UNSIGNED` | `NOT NULL` | 1-based parsed data-record number |
| `route_id` | `INT` | `NOT NULL` | FK to `routes` and `route_stops` |
| `shift` | `VARCHAR(10)` | `NULL` | — |
| `current_stop_sequence_source` | `SMALLINT UNSIGNED` | `NULL` | — |
| `target_stop_sequence_source` | `SMALLINT UNSIGNED` | `NULL` | — |
| `target_stop_order_canonical` | `INT` | `NOT NULL` | Canonical route-stop order |
| `target_stop_name_source` | `VARCHAR(100)` | `NULL` | — |
| `scheduled_arrival_time` | `TIME` | `NULL` | — |
| `time_of_day_category` | `VARCHAR(20)` | `NULL` | — |
| `day_of_week` | `VARCHAR(9)` | `NULL` | CHECK allows Monday–Saturday |
| `distance_to_target_km` | `DECIMAL(5,2)` | `NULL` | CHECK when present: nonnegative |
| `current_speed_kmph` | `DECIMAL(4,1)` | `NULL` | CHECK when present: nonnegative |
| `historical_avg_time_mins` | `DECIMAL(5,1)` | `NULL` | CHECK when present: nonnegative |
| `traffic_level` | `TINYINT UNSIGNED` | `NULL` | No narrower range CHECK |
| `stops_remaining_count` | `SMALLINT UNSIGNED` | `NULL` | — |
| `weather_condition` | `VARCHAR(20)` | `NULL` | — |
| `dwell_time_at_last_stop_mins` | `DECIMAL(4,2)` | `NULL` | CHECK when present: nonnegative |
| `previous_stop_delay_mins` | `DECIMAL(5,2)` | `NULL` | Signed |
| `special_event_flag` | `BOOLEAN` | `NULL` | No additional Boolean CHECK |
| `actual_eta_minutes` | `DECIMAL(5,2)` | `NOT NULL` | CHECK: nonnegative |
| `delay_minutes` | `DECIMAL(5,2)` | `NULL` | Signed |

`source_row_number` has a CHECK requiring a value of at least 1 because the
approved import convention is 1-based numbering and `UNSIGNED` alone permits
zero. The weekday CHECK is Monday–Saturday, matching the profiled ETA dataset.
Exact vocabularies and tighter numeric bounds are not defined here.

## Keys and indexes

- `student_transit_preferences`: primary key on `student_id`; explicitly named
  supporting index on `(preferred_route_id, boarding_stop_id)` for its
  composite foreign key.
- `route_stop_schedules`: primary key `(route_id, stop_id, schedule_kind)`;
  its leading `(route_id, stop_id)` columns support its composite foreign key.
- `eta_import_batches`: primary key on `batch_id`.
- `eta_training_observations`: unique key `(batch_id, source_row_number)`;
  approved index `(route_id, shift, day_of_week)`; explicitly named supporting
  index `(route_id, target_stop_order_canonical)` for its composite FK.

The ETA unique key also supports the `batch_id` FK, and the approved
route/shift/day index supports the single-column `route_id` FK. The
route/stop-order composite FK needs its own supporting index. Parent references
are supported by `route_stops` primary key `(route_id, stop_id)` and unique key
`(route_id, stop_order)`.

### Route-stop order constraint status

`route_stops.stop_order` is `INT NOT NULL` and unique per route, but
`schema.sql` does not define `CHECK (stop_order >= 1)`. A positive-value CHECK
is a proposed improvement only; it has not been added or applied. MySQL
enforces CHECK constraints starting with 8.0.16, but the exact live server
version and existing live data/constraints remain **NOT VERIFIED**.

## CSV import mappings and offline verification

Offline preflight verified these files and headers:

- `cdgi_bus_routes_cleaned.csv` — 419 data rows; 6 columns.
- `cdgi_bus_eta_delay_training_dataset.csv` — 14,040 data rows; 19 columns.

Route CSV headers, exactly as present:

```text
Route
Stop_Sequence
Driver Name
Stop
Morning Pick-up (8:45 AM Arrival)
Evening Drop-off (3:00 PM Departure)
```

ETA CSV headers, exactly as present:

```text
route_id
shift
current_stop_sequence
target_stop_sequence
target_stop_name
scheduled_arrival_time
time_of_day_category
day_of_week
distance_to_target_km
current_speed_kmph
historical_avg_time_mins
traffic_level
stops_remaining_count
weather_condition
dwell_time_at_last_stop_mins
previous_stop_delay_mins
special_event_flag
actual_eta_minutes
delay_minutes
```

### Route CSV mapping limits

- `Route` contains source route codes. Match them to `routes.route_code`, then
  use the verified database `route_id`. Trim outer whitespace only; preserve
  case and punctuation. Do not treat source codes as database IDs.
- The 29 source route codes are `1`–`14`, `16`–`21`, `27`, `30`–`33`, and
  `35`–`38`. Resolve each code independently; a missing code cannot be
  inserted from this CSV because it has no `route_name`.
- The CSV has no `route_name`; it cannot supply the required name for a
  missing route.
- `Stop_Sequence` and `Stop` are source sequence and label, not database stop
  IDs. Confirm stop identity using physical-location evidence; never merge
  stops by name similarity alone.
- The CSV does not provide stop IDs, addresses, or coordinates. Any physical
  stop crosswalk needs a separate authoritative source and review.
- `Driver Name` supports a lookup only. The CSV lacks required driver `phone`
  and `license_number` values. If route assignments are intended,
  `bus_assignments` also requires a bus and assignment date, which are not
  supplied.
- The CSV has no `estimated_minutes` field for `route_stops`; that target
  column is nullable in this schema.
- Convert the two schedule columns using the explicit 12-hour AM/PM format to
  MySQL `TIME`. Map morning to `MorningPickup` and evening to
  `EveningDropoff`. Live route/stop mappings and existing schedule conflicts
  have not been checked.

### ETA CSV mapping limits

- Despite its header `route_id`, the ETA CSV values are source route codes
  matching the route CSV's `Route` values. They are **not confirmed database
  IDs**. Resolve them using `routes.route_code`.
- Preserve `current_stop_sequence` as source sequence data; do not infer
  canonical order from it.
- Preserve `target_stop_sequence` in `target_stop_sequence_source`. The route
  CSV's `Stop_Sequence` is the forward canonical order; offline preflight
  found each route's sequence contiguous from 1 through its stop count `N`.
  Given the approved full-reverse evening direction, resolve only the ETA
  **target** sequence as:

  ```text
  Morning: target_stop_order_canonical = target_stop_sequence
  Evening: target_stop_order_canonical = N + 1 - target_stop_sequence
  ```

  Do not transform `current_stop_sequence`. Before accepting any row, require
  the transformed order to be in `1..N` and the route CSV label at that exact
  `(Route, Stop_Sequence)` to equal `target_stop_name`. Reject mismatches;
  this sequence rule does not establish physical database stop identity.
  Examples from the source files: route `1` has `N=10`; Evening target
  sequence `2` (`RAMCHANDRA NAGAR (PETROL PUMP) BHATIYA`) maps to order `9`,
  while Morning target sequence `10` (`CDGI`) maps to order `10`. Route `2`
  has `N=21`; Evening target sequence `2` (`MUSAKHEDI SQR`) maps to order
  `20`, and sequence `21` (`BANGANGA THANA`) maps to order `1`.
- Map ETA columns as follows: `route_id` is resolved from the source route
  code to the database `routes.route_id`; `shift` maps directly;
  `current_stop_sequence` maps to `current_stop_sequence_source`;
  `target_stop_sequence` maps to `target_stop_sequence_source` plus the
  computed canonical order; `target_stop_name` maps to
  `target_stop_name_source` after the exact route/order label check; and
  `scheduled_arrival_time` maps to `TIME`. The remaining 13 feature/result
  columns map by name to their same-named observation columns, subject to
  type, nullability, range, and CHECK validation. Generate `batch_id`,
  `source_row_number`, and `observation_id` rather than reading them from CSV.
- The dry run must validate all 14,040 rows and report source row number,
  route code and resolved database ID, shift, source and canonical target
  sequences, source target label, expected route CSV label, resolved stop
  crosswalk, and any rejection.
- Completed offline dry run with `verify_eta_dry_run.py`: all 419 route-stop
  rows passed source checks across 29 documented route codes; sequences were
  contiguous, with no duplicate route/order pairs. All 14,040 ETA rows passed
  the documented field checks, including canonical-order range and exact
  route/order label validation (7,020 Morning and 7,020 Evening). All 838
  source schedule values parsed, with no duplicate source schedule keys.
  These results validate source consistency only; they do not resolve live
  database IDs, physical stop identities, or existing schedule conflicts.
- A separate exact-row ETA audit compared all 19 fields across 14,040
  nonblank records and found 0 exact duplicate groups and 0 repeated rows.
  This does not establish whether logical duplicates exist: the source owner
  has not defined a logical ETA key, so logical duplicates remain **NOT
  VERIFIED**.
- `target_stop_name` is a source label, not proof of physical stop identity.
  Resolve the target against a reviewed route/stop crosswalk.
- Generate `source_row_number` as a 1-based parsed data-record ordinal,
  excluding the header and completely blank lines. Set `source_row_count` to
  the number of parsed nonblank records before semantic validation. Do not
  silently discard semantic rejects.
- Generate database IDs and resolve batch, route, and canonical stop
  references only after the required mappings and live schema are verified.

### Current import readiness

**CSV import is BLOCKED.** Offline source route sequences and ETA target-order
conversions passed the dry run, but live route-code IDs, physical stop
mappings, driver identities, live route-stop order, existing schedules, and
live target-table definitions have not been verified. Live schema verification,
mappings, data counts, and schedule conflict checks remain **NOT VERIFIED**.
Do not import data while these blockers remain.

## Handoff and submission status

The GitHub database handoff was pushed to branch `database-development` in
commit `86de694` (`database: document Option 2 handoff and import blockers`).
This confirms the handoff was pushed; it does not claim that the assignment was
submitted. Offline validation is complete, while live verification and CSV
import remain pending. Import remains **BLOCKED / NOT READY** under approved
Option 2 until authoritative mappings and required approvals are available.

## Validation and safe import procedure

1. Run offline preflight first: verify encoding, headers, parsed row counts,
   blank/malformed records, duplicate route codes, types, nulls, numeric
   constraints, weekday values, and route/stop mappings. Preflight must not
   connect to MySQL.
2. Produce a dry-run report with source and target mappings, proposed inserts,
   unresolved identities, and rejected rows. Do not continue with unresolved
   route or stop identities.
3. Before any live import, separately verify the live schema and compare it
   with this target. Do not assume `CREATE TABLE IF NOT EXISTS` updates an
   existing table. The user must separately authorize any database connection
   or SQL execution.
4. For an approved route import, process routes, stops, and route-stop links
   in dependency order. For ETA, insert the batch and observations in one
   transaction.
5. Use explicit transactions and avoid `INSERT IGNORE`, `REPLACE`, or blind
   upserts. The proposed importer should default to dry-run and require an
   explicit apply action. Recommended behavior is all-or-nothing: any
   validation or relationship error prevents commit.
6. On any failure before commit, roll back the transaction and retain the
   error report. After commit, verify counts, unique source rows, foreign-key
   relationships, and the schema metadata.
7. MySQL DDL may auto-commit; schema installation is not covered by the data
   transaction. Back up and review a migration before applying schema changes.
   Do not store credentials in this folder.

After a data transaction commits, `ROLLBACK` cannot undo it. If post-commit
validation fails, use a separately reviewed compensating transaction based on
the recorded batch ID and exact inserted IDs: remove ETA observations before
their batch, and route-stop links before newly inserted stops or routes. Only
remove rows created by that import and only when no other records reference
them; otherwise restore from an approved backup or correct the data forward.
Never use broad deletes as an import rollback.

The schema has no file-hash column, so duplicate-file prevention is not
database-enforced. Import tooling must record a SHA-256 checksum in a durable
import ledger/report and abort by default if that checksum was already
imported; the unique `(batch_id, source_row_number)` key only prevents
duplicate source-row numbers within one batch. Do not treat a new batch ID as
protection against re-importing the same file.

These are recommendations, not implemented safeguards. SHA-256 file
protection, a durable hash-based re-import ledger, an importer, tested
transaction/rollback handling, and a durable rejected-row workflow are not
implemented. Documenting these requirements does not mean they are complete.
