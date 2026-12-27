/*
Identify and remove history duplicates matching on order, status and timestamp. Keep the smallest history ID.
*/

CREATE TABLE WR4_WORK_ORDER_HISTORY
    AS
        SELECT
            H.*
        FROM
                 WORK_ORDER_HISTORY H
            JOIN (
                SELECT
                    WORK_ORDER_ID,
                    MIN(HISTORY_ID) AS HISTORY_ID
                FROM
                    WORK_ORDER_HISTORY
                GROUP BY
                    WORK_ORDER_ID
                HAVING
                    COUNT(1) > 1
            ) D ON D.WORK_ORDER_ID = H.WORK_ORDER_ID
        WHERE
            D.HISTORY_ID <> H.HISTORY_ID;

DELETE WORK_ORDER_HISTORY
WHERE
    HISTORY_ID IN (
        SELECT
            HISTORY_ID
        FROM
            WR4_WORK_ORDER_HISTORY
    );
COMMIT;
