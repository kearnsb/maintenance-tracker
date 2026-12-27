/*
For every facility, even those without orders, report total, open and completed order counts and total cost.
*/

SELECT
    MAX(F.NAME)   AS FACILITY,
    WD.STATUS     AS ORDER_STATUS,
    COUNT(STATUS) AS TOTAL_ORDERS,
    NVL(
        SUM(C.AMOUNT),
        0
    )             AS TOTAL_COST
FROM
    FACILITY   F
    LEFT OUTER JOIN WORK_ORDER WD ON F.FACILITY_ID = WD.FACILITY_ID
    LEFT OUTER JOIN COST       C ON C.WORK_ORDER_ID = WD.WORK_ORDER_ID
GROUP BY
    F.FACILITY_ID,
    WD.STATUS
ORDER BY
    TOTAL_ORDERS,
    TOTAL_COST;
