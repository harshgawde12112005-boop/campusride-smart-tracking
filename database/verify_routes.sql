WITH source_routes AS (
    SELECT j.source_route_code
    FROM JSON_TABLE(
        '[
        ["1"],
        ["2"],
        ["3"],
        ["4"],
        ["5"],
        ["6"],
        ["7"],
        ["8"],
        ["9"],
        ["10"],
        ["11"],
        ["12"],
        ["13"],
        ["14"],
        ["16"],
        ["17"],
        ["18"],
        ["19"],
        ["20"],
        ["21"],
        ["27"],
        ["30"],
        ["31"],
        ["32"],
        ["33"],
        ["35"],
        ["36"],
        ["37"],
        ["38"]
    ]',
        '$[*]' COLUMNS (source_route_code VARCHAR(30) PATH '$[0]')
    ) AS j
), route_candidates AS (
    SELECT s.source_route_code, r.route_id, r.route_name,
           COUNT(r.route_id) OVER (PARTITION BY BINARY s.source_route_code) AS match_count
    FROM source_routes AS s
    LEFT JOIN routes AS r ON BINARY r.route_code = BINARY s.source_route_code
)
SELECT 'ROUTES' AS result_set, source_route_code, route_id, route_name,
       CASE WHEN match_count = 0 THEN 'UNMATCHED'
            WHEN match_count > 1 THEN 'AMBIGUOUS'
            ELSE 'MATCHED' END AS match_status
FROM route_candidates
ORDER BY BINARY source_route_code, route_id;
