-- CampusRide read-only schema verification
-- Target database: campusride_db
-- All executable statements are SELECT-only metadata queries.

-- MySQL version (required to assess CHECK-constraint enforcement)
SELECT VERSION() AS mysql_version,
       @@version_comment AS version_comment;

-- 0. Target schema presence and defaults
SELECT expected.schema_name,
       CASE
           WHEN s.schema_name IS NULL THEN 'MISSING'
           ELSE 'PRESENT'
       END AS schema_status,
       s.default_character_set_name,
       s.default_collation_name
FROM (
    SELECT 'campusride_db' AS schema_name
) AS expected
LEFT JOIN information_schema.schemata AS s
       ON s.schema_name = expected.schema_name;

-- 1. Expected tables and storage engines
SELECT expected.table_name,
       CASE WHEN t.table_name IS NULL THEN 'MISSING' ELSE 'PRESENT' END AS table_status,
       t.table_type,
       t.engine
FROM (
    SELECT 'admins' AS table_name
    UNION ALL SELECT 'students'
    UNION ALL SELECT 'drivers'
    UNION ALL SELECT 'buses'
    UNION ALL SELECT 'routes'
    UNION ALL SELECT 'stops'
    UNION ALL SELECT 'route_stops'
    UNION ALL SELECT 'bus_assignments'
    UNION ALL SELECT 'trips'
    UNION ALL SELECT 'live_tracking'
    UNION ALL SELECT 'notifications'
    UNION ALL SELECT 'student_transit_preferences'
    UNION ALL SELECT 'route_stop_schedules'
    UNION ALL SELECT 'eta_import_batches'
    UNION ALL SELECT 'eta_training_observations'
) AS expected
LEFT JOIN information_schema.tables AS t
       ON t.table_schema = 'campusride_db'
      AND t.table_name = expected.table_name
ORDER BY expected.table_name;


-- 2. Columns, types, nullability, defaults, and generated-column details
SELECT c.table_name,
       c.ordinal_position,
       c.column_name,
       c.column_type,
       c.is_nullable,
       c.column_default,
       c.extra,
       c.generation_expression
FROM information_schema.columns AS c
WHERE c.table_schema = 'campusride_db'
  AND c.table_name IN (
      'admins', 'students', 'drivers', 'buses', 'routes', 'stops',
      'route_stops', 'bus_assignments', 'trips', 'live_tracking',
      'notifications', 'student_transit_preferences',
      'route_stop_schedules', 'eta_import_batches',
      'eta_training_observations'
  )
ORDER BY c.table_name, c.ordinal_position;

-- 3. Primary keys, unique constraints, and foreign-key relationships
SELECT tc.table_name,
       tc.constraint_name,
       tc.constraint_type,
       kcu.ordinal_position,
       kcu.column_name,
       kcu.referenced_table_schema,
       kcu.referenced_table_name,
       kcu.referenced_column_name,
       rc.update_rule,
       rc.delete_rule
FROM information_schema.table_constraints AS tc
LEFT JOIN information_schema.key_column_usage AS kcu
       ON kcu.constraint_schema = tc.constraint_schema
      AND kcu.table_name = tc.table_name
      AND kcu.constraint_name = tc.constraint_name
LEFT JOIN information_schema.referential_constraints AS rc
       ON rc.constraint_schema = tc.constraint_schema
      AND rc.table_name = tc.table_name
      AND rc.constraint_name = tc.constraint_name
WHERE tc.constraint_schema = 'campusride_db'
  AND tc.table_name IN (
      'admins', 'students', 'drivers', 'buses', 'routes', 'stops',
      'route_stops', 'bus_assignments', 'trips', 'live_tracking',
      'notifications', 'student_transit_preferences',
      'route_stop_schedules', 'eta_import_batches',
      'eta_training_observations'
  )
  AND tc.constraint_type IN ('PRIMARY KEY', 'UNIQUE', 'FOREIGN KEY')
ORDER BY tc.table_name, tc.constraint_type, tc.constraint_name,
         kcu.ordinal_position;

-- 4. Indexes, including unique and composite index columns
SELECT s.table_name,
       s.index_name,
       s.non_unique,
       s.seq_in_index,
       s.column_name,
       s.collation,
       s.sub_part,
       s.index_type
FROM information_schema.statistics AS s
WHERE s.table_schema = 'campusride_db'
  AND s.table_name IN (
      'admins', 'students', 'drivers', 'buses', 'routes', 'stops',
      'route_stops', 'bus_assignments', 'trips', 'live_tracking',
      'notifications', 'student_transit_preferences',
      'route_stop_schedules', 'eta_import_batches',
      'eta_training_observations'
  )
ORDER BY s.table_name, s.index_name, s.seq_in_index;

-- 5. Check constraints
SELECT tc.table_name,
       cc.constraint_name,
       cc.check_clause,
       tc.enforced AS is_enforced
FROM information_schema.table_constraints AS tc
JOIN information_schema.check_constraints AS cc
     ON cc.constraint_schema = tc.constraint_schema
    AND cc.constraint_name = tc.constraint_name
WHERE tc.constraint_schema = 'campusride_db'
  AND tc.constraint_type = 'CHECK'
  AND tc.table_name IN (
      'admins', 'students', 'drivers', 'buses', 'routes', 'stops',
      'route_stops', 'bus_assignments', 'trips', 'live_tracking',
      'notifications', 'student_transit_preferences',
      'route_stop_schedules', 'eta_import_batches',
      'eta_training_observations'
  )
ORDER BY tc.table_name, cc.constraint_name;

-- 6. Table and text-column character sets/collations, plus schema defaults
SELECT expected.table_name,
       t.table_collation,
       table_collation.character_set_name AS table_character_set,
       c.column_name,
       c.character_set_name AS column_character_set,
       c.collation_name AS column_collation,
       s.default_character_set_name AS schema_default_character_set,
       s.default_collation_name AS schema_default_collation
FROM (
    SELECT 'admins' AS table_name
    UNION ALL SELECT 'students'
    UNION ALL SELECT 'drivers'
    UNION ALL SELECT 'buses'
    UNION ALL SELECT 'routes'
    UNION ALL SELECT 'stops'
    UNION ALL SELECT 'route_stops'
    UNION ALL SELECT 'bus_assignments'
    UNION ALL SELECT 'trips'
    UNION ALL SELECT 'live_tracking'
    UNION ALL SELECT 'notifications'
    UNION ALL SELECT 'student_transit_preferences'
    UNION ALL SELECT 'route_stop_schedules'
    UNION ALL SELECT 'eta_import_batches'
    UNION ALL SELECT 'eta_training_observations'
) AS expected
LEFT JOIN information_schema.tables AS t
       ON t.table_schema = 'campusride_db'
      AND t.table_name = expected.table_name
LEFT JOIN information_schema.collations AS table_collation
       ON table_collation.collation_name = t.table_collation
LEFT JOIN information_schema.columns AS c
       ON c.table_schema = 'campusride_db'
      AND c.table_name = expected.table_name
      AND c.character_set_name IS NOT NULL
LEFT JOIN information_schema.schemata AS s
       ON s.schema_name = 'campusride_db'
ORDER BY expected.table_name, c.ordinal_position;