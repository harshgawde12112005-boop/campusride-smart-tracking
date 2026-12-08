-- Exact-name hits are candidates only; confirm identity with authoritative
-- driver details before treating a row as mapped.
WITH source_driver_names AS (
    SELECT j.source_driver_name
    FROM JSON_TABLE(
        '[
        ["MR SAMRATH SINGH"],
        ["MR. ASHU"],
        ["MR. AZHAR KHAN"],
        ["MR. BABU"],
        ["MR. BALIRAM"],
        ["MR. CHAND MAMU"],
        ["MR. CHAND SANA"],
        ["MR. GAURI SHANKAR"],
        ["MR. IMRAM"],
        ["MR. IRFAN SHAIKH"],
        ["MR. JAGDEESH PAWAR"],
        ["MR. JAVED"],
        ["MR. KALAM"],
        ["MR. MADAN RAJORIYA"],
        ["MR. MUNNALAL CHAUHAN"],
        ["MR. NAHSIR"],
        ["MR. PINTU CHAUHAN"],
        ["MR. RAHIMUDDIN QURESHI"],
        ["MR. RAJESH TARLE"],
        ["MR. RAM NIWAS"],
        ["MR. RAM SINGH"],
        ["MR. SHABBIR"],
        ["MR. SHIVA"],
        ["MR. SHUBHAM"],
        ["MR. SUMIT"],
        ["MR. WASIM"],
        ["MR. YUNUS"],
        ["MR. ZALIL KHAN"],
        ["NATTHU SINGH"]
    ]',
        '$[*]' COLUMNS (source_driver_name VARCHAR(100) PATH '$[0]')
    ) AS j
), driver_candidates AS (
    SELECT s.source_driver_name, d.driver_id, d.full_name,
           COUNT(d.driver_id) OVER (PARTITION BY BINARY s.source_driver_name) AS match_count
    FROM source_driver_names AS s
    LEFT JOIN drivers AS d ON BINARY d.full_name = BINARY s.source_driver_name
)
SELECT 'DRIVERS' AS result_set, source_driver_name, driver_id, full_name,
       match_count,
       CASE WHEN match_count = 0 THEN 'UNMATCHED'
            WHEN match_count > 1 THEN 'AMBIGUOUS'
            ELSE 'EXACT_NAME_CANDIDATE_ONLY' END AS match_status
FROM driver_candidates
ORDER BY BINARY source_driver_name, driver_id;
