
-- ==========================================
-- CAMPUSRIDE DATABASE
-- ==========================================

CREATE DATABASE IF NOT EXISTS campusride_db
    CHARACTER SET utf8mb4;

USE campusride_db;

-- 1. ADMINS TABLE
CREATE TABLE IF NOT EXISTS admins (
    admin_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. STUDENTS TABLE
CREATE TABLE IF NOT EXISTS students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    roll_number VARCHAR(50) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE,
    phone VARCHAR(15),
    department VARCHAR(100),
    year_of_study INT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. DRIVERS TABLE
CREATE TABLE IF NOT EXISTS drivers (
    driver_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    license_number VARCHAR(50) NOT NULL UNIQUE,
    status VARCHAR(20) DEFAULT 'Active',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 4. BUSES TABLE
CREATE TABLE IF NOT EXISTS buses (
    bus_id INT AUTO_INCREMENT PRIMARY KEY,
    bus_number VARCHAR(30) NOT NULL UNIQUE,
    registration_number VARCHAR(30) NOT NULL UNIQUE,
    capacity INT NOT NULL,
    status VARCHAR(30) DEFAULT 'Active',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 5. ROUTES TABLE
CREATE TABLE IF NOT EXISTS routes (
    route_id INT AUTO_INCREMENT PRIMARY KEY,
    route_name VARCHAR(100) NOT NULL,
    route_code VARCHAR(30) NOT NULL UNIQUE,
    start_location VARCHAR(150),
    end_location VARCHAR(150),
    status VARCHAR(30) DEFAULT 'Active',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 6. STOPS TABLE
CREATE TABLE IF NOT EXISTS stops (
    stop_id INT AUTO_INCREMENT PRIMARY KEY,
    stop_name VARCHAR(100) NOT NULL,
    address VARCHAR(255),
    latitude DECIMAL(10,7),
    longitude DECIMAL(10,7),
    status VARCHAR(30) DEFAULT 'Active'
) ENGINE=InnoDB;

-- 7. ROUTE STOPS TABLE
-- Connects routes with multiple stops.
CREATE TABLE IF NOT EXISTS route_stops (
    route_id INT NOT NULL,
    stop_id INT NOT NULL,
    stop_order INT NOT NULL,
    estimated_minutes INT,
    PRIMARY KEY (route_id, stop_id),
    UNIQUE (route_id, stop_order),
    CONSTRAINT chk_route_stops_stop_order_positive
        CHECK (stop_order >= 1),
    FOREIGN KEY (route_id) REFERENCES routes(route_id),
    FOREIGN KEY (stop_id) REFERENCES stops(stop_id)
) ENGINE=InnoDB;

-- 8. BUS ASSIGNMENTS TABLE
CREATE TABLE IF NOT EXISTS bus_assignments (
    assignment_id INT AUTO_INCREMENT PRIMARY KEY,
    bus_id INT NOT NULL,
    driver_id INT NOT NULL,
    route_id INT NOT NULL,
    assignment_date DATE NOT NULL,
    status VARCHAR(30) DEFAULT 'Active',
    FOREIGN KEY (bus_id) REFERENCES buses(bus_id),
    FOREIGN KEY (driver_id) REFERENCES drivers(driver_id),
    FOREIGN KEY (route_id) REFERENCES routes(route_id)
) ENGINE=InnoDB;

-- 9. TRIPS TABLE
CREATE TABLE IF NOT EXISTS trips (
    trip_id INT AUTO_INCREMENT PRIMARY KEY,
    assignment_id INT NOT NULL,
    start_time DATETIME,
    end_time DATETIME,
    trip_status VARCHAR(30) DEFAULT 'Scheduled',
    FOREIGN KEY (assignment_id)
        REFERENCES bus_assignments(assignment_id)
) ENGINE=InnoDB;

-- 10. LIVE TRACKING TABLE
CREATE TABLE IF NOT EXISTS live_tracking (
    tracking_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    trip_id INT NOT NULL,
    latitude DECIMAL(10,7) NOT NULL,
    longitude DECIMAL(10,7) NOT NULL,
    speed DECIMAL(6,2),
    recorded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trip_id) REFERENCES trips(trip_id),
    INDEX idx_tracking_trip_time (trip_id, recorded_at)
) ENGINE=InnoDB;

-- 11. NOTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS notifications (
    notification_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT,
    admin_id INT,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    notification_type VARCHAR(50),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    read_at DATETIME,
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (admin_id) REFERENCES admins(admin_id)
) ENGINE=InnoDB;

-- 12. STUDENT TRANSIT PREFERENCES
CREATE TABLE IF NOT EXISTS student_transit_preferences (
    student_id INT NOT NULL,
    preferred_route_id INT NULL,
    boarding_stop_id INT NULL,
    preferred_shift VARCHAR(20) NULL,
    alert_window_minutes SMALLINT UNSIGNED NULL,
    push_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    sms_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    guardian_alerts_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    guardian_phone VARCHAR(20) NULL,
    traffic_alerts_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    updated_at TIMESTAMP NOT NULL
        DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (student_id),
    INDEX idx_student_transit_preferences_route_stop
        (preferred_route_id, boarding_stop_id),
    CONSTRAINT chk_student_route_stop_pair CHECK (
        (preferred_route_id IS NULL AND boarding_stop_id IS NULL)
        OR
        (preferred_route_id IS NOT NULL AND boarding_stop_id IS NOT NULL)
    ),
    CONSTRAINT fk_student_transit_preferences_student
        FOREIGN KEY (student_id)
        REFERENCES students(student_id)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    CONSTRAINT fk_student_transit_preferences_route_stop
        FOREIGN KEY (preferred_route_id, boarding_stop_id)
        REFERENCES route_stops(route_id, stop_id)
        ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB DEFAULT CHARACTER SET=utf8mb4;

-- 13. ROUTE STOP SCHEDULES
CREATE TABLE IF NOT EXISTS route_stop_schedules (
    route_id INT NOT NULL,
    stop_id INT NOT NULL,
    schedule_kind ENUM('MorningPickup', 'EveningDropoff') NOT NULL,
    scheduled_time TIME NOT NULL,
    PRIMARY KEY (route_id, stop_id, schedule_kind),
    CONSTRAINT fk_route_stop_schedules_route_stop
        FOREIGN KEY (route_id, stop_id)
        REFERENCES route_stops(route_id, stop_id)
        ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB DEFAULT CHARACTER SET=utf8mb4;

-- 14. ETA IMPORT BATCHES
CREATE TABLE IF NOT EXISTS eta_import_batches (
    batch_id INT NOT NULL AUTO_INCREMENT,
    source_filename VARCHAR(255) NOT NULL,
    source_row_count INT UNSIGNED NOT NULL,
    imported_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (batch_id)
) ENGINE=InnoDB DEFAULT CHARACTER SET=utf8mb4;

-- 15. ETA TRAINING OBSERVATIONS
CREATE TABLE IF NOT EXISTS eta_training_observations (
    observation_id BIGINT NOT NULL AUTO_INCREMENT,
    batch_id INT NOT NULL,
    source_row_number INT UNSIGNED NOT NULL,
    route_id INT NOT NULL,
    shift VARCHAR(10) NULL,
    current_stop_sequence_source SMALLINT UNSIGNED NULL,
    target_stop_sequence_source SMALLINT UNSIGNED NULL,
    target_stop_order_canonical INT NOT NULL,
    target_stop_name_source VARCHAR(100) NULL,
    scheduled_arrival_time TIME NULL,
    time_of_day_category VARCHAR(20) NULL,
    day_of_week VARCHAR(9) NULL,
    distance_to_target_km DECIMAL(5,2) NULL,
    current_speed_kmph DECIMAL(4,1) NULL,
    historical_avg_time_mins DECIMAL(5,1) NULL,
    traffic_level TINYINT UNSIGNED NULL,
    stops_remaining_count SMALLINT UNSIGNED NULL,
    weather_condition VARCHAR(20) NULL,
    dwell_time_at_last_stop_mins DECIMAL(4,2) NULL,
    previous_stop_delay_mins DECIMAL(5,2) NULL,
    special_event_flag BOOLEAN NULL,
    actual_eta_minutes DECIMAL(5,2) NOT NULL,
    delay_minutes DECIMAL(5,2) NULL,
    PRIMARY KEY (observation_id),
    UNIQUE KEY uq_eta_training_observations_batch_source_row
        (batch_id, source_row_number),
    INDEX idx_eta_training_observations_route_shift_day
        (route_id, shift, day_of_week),
    INDEX idx_eta_training_observations_route_stop_order
        (route_id, target_stop_order_canonical),
    CONSTRAINT chk_eta_training_observations_source_row_number
        CHECK (source_row_number >= 1),
    CONSTRAINT chk_eta_training_observations_day_of_week
        CHECK (
            day_of_week IS NULL
            OR day_of_week IN
                ('Monday', 'Tuesday', 'Wednesday',
                 'Thursday', 'Friday', 'Saturday')
        ),
    CONSTRAINT chk_eta_training_observations_distance_nonnegative
        CHECK (distance_to_target_km IS NULL OR distance_to_target_km >= 0),
    CONSTRAINT chk_eta_training_observations_speed_nonnegative
        CHECK (current_speed_kmph IS NULL OR current_speed_kmph >= 0),
    CONSTRAINT chk_eta_training_observations_historical_time_nonnegative
        CHECK (historical_avg_time_mins IS NULL
               OR historical_avg_time_mins >= 0),
    CONSTRAINT chk_eta_training_observations_dwell_nonnegative
        CHECK (dwell_time_at_last_stop_mins IS NULL
               OR dwell_time_at_last_stop_mins >= 0),
    CONSTRAINT chk_eta_training_observations_actual_eta_nonnegative
        CHECK (actual_eta_minutes >= 0),
    CONSTRAINT fk_eta_training_observations_batch
        FOREIGN KEY (batch_id)
        REFERENCES eta_import_batches(batch_id)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    CONSTRAINT fk_eta_training_observations_route
        FOREIGN KEY (route_id)
        REFERENCES routes(route_id)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    CONSTRAINT fk_eta_training_observations_route_stop_order
        FOREIGN KEY (route_id, target_stop_order_canonical)
        REFERENCES route_stops(route_id, stop_order)
        ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB DEFAULT CHARACTER SET=utf8mb4;

-- CHECK ALL TABLES
SHOW TABLES;
