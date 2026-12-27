/*
Report costs for all 12 months of 2026 including zero months and percentage change from the prior month. Return NULL for January or a zero denominator.
*/

WITH ALL_MONTHS AS (
    -- Step 1: Generate numbers 1 through 12 for every month
    SELECT
        ADD_MONTHS(DATE '2026-01-01', LEVEL - 1) AS MONTH_START
    FROM
        DUAL
    CONNECT BY
        LEVEL <= 12
), MONTHLY_TOTALS AS (
    -- Step 2: Aggregate your table data by month for a specific year
    SELECT
        TRUNC(INCURRED_AT, 'MM') AS MONTH_START,
        SUM(AMOUNT)              AS TOTAL_AMOUNT
    FROM
        COST C
    WHERE
            INCURRED_AT >= DATE '2026-01-01'
        AND INCURRED_AT < DATE '2027-01-01'
    GROUP BY
        TRUNC(INCURRED_AT, 'MM')
), JOINED_DATA AS (
    -- 3. Left join to fill in missing months with 0
    SELECT
        M.MONTH_START,
        NVL(T.TOTAL_AMOUNT, 0) AS CURRENT_VAL
    FROM
        ALL_MONTHS     M
        LEFT JOIN MONTHLY_TOTALS T ON M.MONTH_START = T.MONTH_START
)
SELECT
    TO_CHAR(MONTH_START, 'YYYY-MM') AS MONTH,
    CURRENT_VAL                     AS COST,
    LAG(CURRENT_VAL)
    OVER(
        ORDER BY
            MONTH_START
    )                               AS PREV_VAL,
    ROUND((CURRENT_VAL - LAG(CURRENT_VAL)
                         OVER(
        ORDER BY
            MONTH_START
                         )) / NULLIF(LAG(CURRENT_VAL)
                                     OVER(
        ORDER BY
            MONTH_START
                                     ),
                                     0) * 100,
          2)                        AS PCT_DIFF
FROM
    JOINED_DATA
ORDER BY
    MONTH_START;
