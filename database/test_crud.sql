-- CampusRide transactional CRUD and constraint smoke tests.
-- Run only against a fresh, disposable MySQL instance with schema.sql applied.
-- Do not run against production, shared, or data-bearing databases.
-- All fixture DML is rolled back. The temporary test routine is removed.

DROP PROCEDURE IF EXISTS _campusride_expect_integrity_error;

DELIMITER //
CREATE PROCEDURE _campusride_expect_integrity_error(
    IN p_test_name VARCHAR(100),
    IN p_statement TEXT
)
BEGIN
    DECLARE integrity_error_seen BOOLEAN DEFAULT FALSE;
    DECLARE CONTINUE HANDLER FOR 1048, 1062, 1451, 1452, 3819
        SET integrity_error_seen = TRUE;

    SET @campusride_test_statement = p_statement;
    PREPARE campusride_test_statement FROM @campusride_test_statement;
    EXECUTE campusride_test_statement;
    DEALLOCATE PREPARE campusride_test_statement;

    IF integrity_error_seen = FALSE THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Expected integrity error was not raised';
    END IF;

    SELECT p_test_name AS test_case, 'PASS' AS result;
END//
DELIMITER ;

SET SESSION sql_mode = CONCAT_WS(
    ',',
    NULLIF(@@SESSION.sql_mode, ''),
    IF(
        FIND_IN_SET('STRICT_TRANS_TABLES', @@SESSION.sql_mode) = 0,
        'STRICT_TRANS_TABLES',
        NULL
    ),
    IF(
        FIND_IN_SET('NO_ENGINE_SUBSTITUTION', @@SESSION.sql_mode) = 0,
        'NO_ENGINE_SUBSTITUTION',
        NULL
    )
);

START TRANSACTION;

INSERT INTO admins (full_name, email, password_hash)
VALUES (
    'Database Test Admin',
    'dbtest.admin@invalid.example',
    'TEST_ONLY_NOT_A_CREDENTIAL'
);
SET @test_admin_id = LAST_INSERT_ID();

INSERT INTO students (roll_number, full_name, email, phone)
VALUES (
    'DBTEST-STUDENT-001',
    'Database Test Student',
    'dbtest.student@invalid.example',
    '0000000000'
);
SET @test_student_id = LAST_INSERT_ID();

INSERT INTO drivers (full_name, phone, license_number)
VALUES ('Database Test Driver', '0000000000', 'DBTEST-LICENSE-001');
SET @test_driver_id = LAST_INSERT_ID();

INSERT INTO buses (bus_number, registration_number, capacity)
VALUES ('DBTEST-BUS-001', 'DBTEST-REG-001', 10);
SET @test_bus_id = LAST_INSERT_ID();

INSERT INTO routes (route_name, route_code, start_location, end_location)
VALUES ('Database Test Route', 'DBTEST-ROUTE-001', 'Test Start', 'Test End');
SET @test_route_id = LAST_INSERT_ID();

INSERT INTO stops (stop_name, address, latitude, longitude)
VALUES ('Database Test Stop', 'TEST ONLY - NO PHYSICAL LOCATION', 0, 0);
SET @test_stop_id = LAST_INSERT_ID();

INSERT INTO stops (stop_name, address, latitude, longitude)
VALUES ('Database Test Stop 2', 'TEST ONLY - NO PHYSICAL LOCATION', 0, 0);
SET @test_stop2_id = LAST_INSERT_ID();

INSERT INTO route_stops (route_id, stop_id, stop_order)
VALUES (@test_route_id, @test_stop_id, 1);

INSERT INTO bus_assignments (bus_id, driver_id, route_id, assignment_date)
VALUES (@test_bus_id, @test_driver_id, @test_route_id, '2099-01-01');
SET @test_assignment_id = LAST_INSERT_ID();

INSERT INTO trips (assignment_id, start_time, trip_status)
VALUES (@test_assignment_id, '2099-01-01 08:00:00', 'Scheduled');
SET @test_trip_id = LAST_INSERT_ID();

INSERT INTO live_tracking (trip_id, latitude, longitude, speed)
VALUES (@test_trip_id, 0, 0, 0);

INSERT INTO notifications (student_id, admin_id, title, message)
VALUES (
    @test_student_id,
    @test_admin_id,
    'DBTEST notification',
    'Transactional test fixture only.'
);

INSERT INTO student_transit_preferences (
    student_id,
    preferred_route_id,
    boarding_stop_id,
    preferred_shift,
    alert_window_minutes
)
VALUES (@test_student_id, @test_route_id, @test_stop_id, 'Demo', 5);

INSERT INTO route_stop_schedules (
    route_id,
    stop_id,
    schedule_kind,
    scheduled_time
)
VALUES (@test_route_id, @test_stop_id, 'MorningPickup', '08:00:00');

INSERT INTO eta_import_batches (source_filename, source_row_count)
VALUES ('DBTEST-fixture.csv', 1);
SET @test_batch_id = LAST_INSERT_ID();

INSERT INTO eta_training_observations (
    batch_id,
    source_row_number,
    route_id,
    target_stop_order_canonical,
    actual_eta_minutes
)
VALUES (@test_batch_id, 1, @test_route_id, 1, 1.00);

-- INSERT and SELECT: prove the fixture graph was created through valid FKs.
SELECT
    (SELECT COUNT(*) FROM admins WHERE admin_id = @test_admin_id) AS admin_rows,
    (SELECT COUNT(*) FROM students WHERE student_id = @test_student_id) AS student_rows,
    (SELECT COUNT(*) FROM live_tracking WHERE trip_id = @test_trip_id) AS tracking_rows,
    (SELECT COUNT(*) FROM eta_training_observations
      WHERE batch_id = @test_batch_id AND source_row_number = 1) AS eta_rows;

-- UPDATE: verify one changed row and read the updated value.
UPDATE students
SET phone = '0000000001'
WHERE student_id = @test_student_id;
SELECT ROW_COUNT() AS updated_rows;
SELECT phone AS updated_phone
FROM students
WHERE student_id = @test_student_id;

-- DELETE: exercise deletion of a dependent record.
DELETE FROM notifications
WHERE title = 'DBTEST notification'
  AND student_id = @test_student_id;
SELECT ROW_COUNT() AS deleted_notification_rows;

-- Expected failures: primary/unique keys, NOT NULL, CHECK, FK insert/delete.
CALL _campusride_expect_integrity_error(
    'duplicate primary key',
    'INSERT INTO admins (admin_id, full_name, email, password_hash) VALUES (@test_admin_id, ''Duplicate PK'', ''dbtest.pk@invalid.example'', ''TEST_ONLY'')'
);
CALL _campusride_expect_integrity_error(
    'duplicate route code',
    'INSERT INTO routes (route_name, route_code) VALUES (''Duplicate Test Route'', ''DBTEST-ROUTE-001'')'
);
CALL _campusride_expect_integrity_error(
    'duplicate unique email',
    'INSERT INTO admins (full_name, email, password_hash) VALUES (''Duplicate email'', ''dbtest.admin@invalid.example'', ''TEST_ONLY'')'
);
CALL _campusride_expect_integrity_error(
    'required value cannot be NULL',
    'INSERT INTO admins (full_name, email, password_hash) VALUES (NULL, ''dbtest.null@invalid.example'', ''TEST_ONLY'')'
);
CALL _campusride_expect_integrity_error(
    'positive route-stop order CHECK',
    'INSERT INTO route_stops (route_id, stop_id, stop_order) VALUES (@test_route_id, @test_stop_id, 0)'
);
CALL _campusride_expect_integrity_error(
    'duplicate route-stop pair',
    'INSERT INTO route_stops (route_id, stop_id, stop_order) VALUES (@test_route_id, @test_stop_id, 2)'
);
CALL _campusride_expect_integrity_error(
    'duplicate route-stop order',
    'INSERT INTO route_stops (route_id, stop_id, stop_order) VALUES (@test_route_id, @test_stop2_id, 1)'
);
CALL _campusride_expect_integrity_error(
    'route-stop preference pair CHECK',
    'UPDATE student_transit_preferences SET boarding_stop_id = NULL WHERE student_id = @test_student_id'
);
CALL _campusride_expect_integrity_error(
    'missing referenced route',
    'INSERT INTO route_stops (route_id, stop_id, stop_order) VALUES (-1, @test_stop_id, 2)'
);
CALL _campusride_expect_integrity_error(
    'duplicate schedule primary key',
    'INSERT INTO route_stop_schedules (route_id, stop_id, schedule_kind, scheduled_time) VALUES (@test_route_id, @test_stop_id, ''MorningPickup'', ''09:00:00'')'
);
CALL _campusride_expect_integrity_error(
    'duplicate ETA batch/source-row key',
    'INSERT INTO eta_training_observations (batch_id, source_row_number, route_id, target_stop_order_canonical, actual_eta_minutes) VALUES (@test_batch_id, 1, @test_route_id, 1, 2.00)'
);
CALL _campusride_expect_integrity_error(
    'negative ETA CHECK',
    'INSERT INTO eta_training_observations (batch_id, source_row_number, route_id, target_stop_order_canonical, actual_eta_minutes) VALUES (@test_batch_id, 2, @test_route_id, 1, -1.00)'
);
CALL _campusride_expect_integrity_error(
    'invalid ETA weekday CHECK',
    'INSERT INTO eta_training_observations (batch_id, source_row_number, route_id, target_stop_order_canonical, actual_eta_minutes, day_of_week) VALUES (@test_batch_id, 3, @test_route_id, 1, 2.00, ''Sunday'')'
);
CALL _campusride_expect_integrity_error(
    'referenced route cannot be deleted',
    'DELETE FROM routes WHERE route_id = @test_route_id'
);

-- Remove remaining test rows in child-to-parent order. ROLLBACK below
-- restores the starting state; no fixture data is committed.
DELETE FROM student_transit_preferences WHERE student_id = @test_student_id;
DELETE FROM route_stop_schedules
WHERE route_id = @test_route_id AND stop_id = @test_stop_id;
DELETE FROM live_tracking WHERE trip_id = @test_trip_id;
DELETE FROM eta_training_observations WHERE batch_id = @test_batch_id;
DELETE FROM trips WHERE trip_id = @test_trip_id;
DELETE FROM bus_assignments WHERE assignment_id = @test_assignment_id;
DELETE FROM route_stops
WHERE route_id = @test_route_id AND stop_id = @test_stop_id;
DELETE FROM students WHERE student_id = @test_student_id;
DELETE FROM admins WHERE admin_id = @test_admin_id;
DELETE FROM drivers WHERE driver_id = @test_driver_id;
DELETE FROM buses WHERE bus_id = @test_bus_id;
DELETE FROM stops WHERE stop_id = @test_stop_id;
DELETE FROM routes WHERE route_id = @test_route_id;
DELETE FROM eta_import_batches WHERE batch_id = @test_batch_id;
DELETE FROM stops WHERE stop_id = @test_stop2_id;

ROLLBACK;

SELECT fixture_name,
       rows_after_rollback,
       CASE WHEN rows_after_rollback = 0 THEN 'PASS' ELSE 'FAIL' END AS result
FROM (
    SELECT 'admins' AS fixture_name, COUNT(*) AS rows_after_rollback
    FROM admins WHERE email = 'dbtest.admin@invalid.example'
    UNION ALL
    SELECT 'students', COUNT(*)
    FROM students WHERE roll_number = 'DBTEST-STUDENT-001'
    UNION ALL
    SELECT 'drivers', COUNT(*)
    FROM drivers WHERE driver_id = @test_driver_id
    UNION ALL
    SELECT 'buses', COUNT(*)
    FROM buses WHERE bus_id = @test_bus_id
    UNION ALL
    SELECT 'routes', COUNT(*)
    FROM routes WHERE route_id = @test_route_id
    UNION ALL
    SELECT 'stops', COUNT(*)
    FROM stops WHERE stop_id = @test_stop_id
    UNION ALL
    SELECT 'test_stop_2', COUNT(*)
    FROM stops WHERE stop_id = @test_stop2_id
    UNION ALL
    SELECT 'route_stops', COUNT(*)
    FROM route_stops
    WHERE route_id = @test_route_id AND stop_id = @test_stop_id
    UNION ALL
    SELECT 'bus_assignments', COUNT(*)
    FROM bus_assignments WHERE assignment_id = @test_assignment_id
    UNION ALL
    SELECT 'trips', COUNT(*)
    FROM trips WHERE trip_id = @test_trip_id
    UNION ALL
    SELECT 'live_tracking', COUNT(*)
    FROM live_tracking WHERE trip_id = @test_trip_id
    UNION ALL
    SELECT 'notifications', COUNT(*)
    FROM notifications WHERE title = 'DBTEST notification'
    UNION ALL
    SELECT 'student_transit_preferences', COUNT(*)
    FROM student_transit_preferences WHERE student_id = @test_student_id
    UNION ALL
    SELECT 'route_stop_schedules', COUNT(*)
    FROM route_stop_schedules
    WHERE route_id = @test_route_id AND stop_id = @test_stop_id
    UNION ALL
    SELECT 'eta_import_batches', COUNT(*)
    FROM eta_import_batches WHERE batch_id = @test_batch_id
    UNION ALL
    SELECT 'eta_training_observations', COUNT(*)
    FROM eta_training_observations WHERE batch_id = @test_batch_id
) AS fixture_checks
ORDER BY fixture_name;

DROP PROCEDURE IF EXISTS _campusride_expect_integrity_error;
