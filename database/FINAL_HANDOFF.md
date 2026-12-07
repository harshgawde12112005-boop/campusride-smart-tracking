# CampusRide Database Final Handoff

## Project scope

This handoff covers the database work in this folder: the target MySQL schema,
CSV source review, offline validation, read-only verification scripts, and
remaining live-data blockers. It does not claim that the target schema has been
applied, that live verification is complete, or that any CSV data has been
imported.

## Target schema

[`schema.sql`](./schema.sql) documents 15 target tables:

1. `admins`
2. `students`
3. `drivers`
4. `buses`
5. `routes`
6. `stops`
7. `route_stops`
8. `bus_assignments`
9. `trips`
10. `live_tracking`
11. `notifications`
12. `student_transit_preferences`
13. `route_stop_schedules`
14. `eta_import_batches`
15. `eta_training_observations`

The definitions include primary/unique keys, foreign keys, indexes, checks,
and character-set settings as documented in the schema and
[`README.md`](./README.md). The live database has not been fully compared with
these definitions. Whether a migration is required is therefore **NOT
VERIFIED**. `CREATE TABLE IF NOT EXISTS` does not reconcile a differing
existing table definition.

## Completed work

- The route/stop source is
  [`imports/cdgi_bus_routes_cleaned.csv`](./imports/cdgi_bus_routes_cleaned.csv);
  the ETA source is
  [`imports/cdgi_bus_eta_delay_training_dataset.csv`](./imports/cdgi_bus_eta_delay_training_dataset.csv).
- Completed offline validation is documented in the README and
  [`verify_eta_dry_run.py`](./verify_eta_dry_run.py): 419 route-stop rows,
  14,040 ETA rows, and 838 source schedule values. The reported checks found
  contiguous route sequences without duplicate route/order pairs, passed the
  documented ETA field and canonical-order/label checks, parsed the schedule
  values, and found no duplicate source schedule keys. This verifies source
  consistency only; it does not verify live database IDs or physical stop
  identity. The offline validation was not repeated for this handoff.
- Read-only verification files are prepared:
  - [`verify_schema_readonly.sql`](./verify_schema_readonly.sql): seven
    metadata SELECT checks covering schema presence/defaults, tables/engines,
    columns, keys/foreign keys, indexes, CHECK constraints, and character sets
    and collations.
  - [`verify_import_readiness.sql`](./verify_import_readiness.sql): five
    result sets for routes, stops, drivers, route stops, and schedules.
  - [`verify_routes.sql`](./verify_routes.sql),
    [`verify_stops.sql`](./verify_stops.sql),
    [`verify_drivers.sql`](./verify_drivers.sql),
    [`verify_route_stops.sql`](./verify_route_stops.sql), and
    [`verify_schedules.sql`](./verify_schedules.sql): standalone checks.

## Live verification status

**INCOMPLETE / NOT VERIFIED.** Prior SQLTools evidence showed the
`CampusRide MySQL` connection active and one character-set/collation result
grid containing 39 metadata rows. That grid is not a record count and does
not prove that all seven schema checks passed. Other query results were not
accessible or could not be tied to a successful check. No complete result
evidence is available for the five import-readiness result sets.

Consequently, live table and column definitions, keys, indexes, CHECK
constraints, character sets/collations, and route/stop/driver/schedule
mappings are not fully confirmed. No live route, stop, route-stop, driver,
bus, or schedule record counts are established by the available evidence.

## Missing mappings and source information

- **Routes:** Resolve each source route code to the actual live `route_id`.
  The route CSV does not provide `route_name` for any missing route.
- **Stops:** The CSV provides names and source sequence, not unique physical
  stop IDs, addresses, or coordinates. An authoritative, reviewed
  source-to-live stop crosswalk is required; name similarity alone is not
  proof of physical identity.
- **Route stops:** Confirm each resolved route/stop pair exists in
  `route_stops` and that its live order matches the approved source mapping.
- **Drivers:** The route CSV provides names only. It does not supply driver
  phone numbers or license details needed for new driver records. Existing
  driver identities also require verification.
- **Buses and assignments:** The source does not provide bus IDs or assignment
  dates. These are required only if bus assignments are part of the intended
  import.
- **Schedules:** Source schedule values were parsed offline, but live
  route/stop mappings, existing schedule rows, duplicates, and time conflicts
  have not been verified.
- **ETA rows:** Despite its header, the ETA CSV's `route_id` values are source
  route codes, not confirmed database IDs. Resolve through `routes.route_code`.
  Preserve the source current-stop sequence. Apply the documented canonical
  target-order rule only after route stop counts and mappings are confirmed:
  Morning uses `target_stop_sequence`; Evening uses
  `N + 1 - target_stop_sequence`. Confirm the target label against the approved
  route/order mapping.

## Approved decision and import status

**OPTION 2 — APPROVED:** Exclude unresolved records from import and submit the
database work with documented blockers. Do not assume IDs or mappings. Do not
import CSV data until authoritative mappings are provided.

**CSV IMPORT: BLOCKED / NOT READY.** The offline source checks do not resolve
live IDs or physical stop identities. Live schema compatibility, source-to-live
mappings, and existing schedule conflicts remain unverified. No importer is
included in this folder.

## Requirements for a future safe import

Before any import:

1. Obtain authoritative route, physical-stop, driver, and (if applicable) bus
   and assignment mappings. Resolve every required identity without guessing.
2. Complete and retain the missing read-only live schema and mapping results.
   Compare the live definitions with `schema.sql`; review any necessary
   migration separately. MySQL DDL may auto-commit.
3. Reconcile all route-stop order and schedule conflicts. Reject unresolved
   mappings and semantic errors; do not silently discard rows.
4. Prepare a reviewed, dry-run-first importer. It should generate database
   IDs and 1-based source-row numbers, record the parsed nonblank row count,
   keep a rejection report, and use a durable SHA-256 import ledger to prevent
   duplicate-file imports. A new batch ID alone is not duplicate protection.
5. After separate explicit authorization for writes, process route/stop
   records and route-stop links in dependency order, then approved schedules.
   Insert each ETA batch and its observations in one all-or-nothing
   transaction.
6. Verify committed counts, source-row uniqueness, foreign-key relationships,
   and schema metadata. A committed transaction cannot be undone with
   `ROLLBACK`; use only a separately reviewed recovery plan if post-commit
   verification fails.

Read-only audit permission does not authorize schema changes or data writes.
Those require separate explicit approval.

## Existing Git work preserved

At handoff creation, the branch was `database-development`. Existing Git
status showed:

- Modified: `database/schema.sql`.
- Untracked database files:
  `database/README.md`, `database/imports/`,
  `database/verify_drivers.sql`, `database/verify_eta_dry_run.py`,
  `database/verify_import_readiness.sql`, `database/verify_route_stops.sql`,
  `database/verify_routes.sql`, `database/verify_schedules.sql`,
  `database/verify_schema_readonly.sql`, and `database/verify_stops.sql`.
- Git also showed an untracked root-level `CampusRide MySQL.session.sql`;
  it is outside this database work and was left untouched.

This handoff adds one new untracked file:
`database/FINAL_HANDOFF.md`. No other files were changed. No SQL was executed,
no database objects were changed, no CSV data was imported, and no submission,
commit, or push was performed.
