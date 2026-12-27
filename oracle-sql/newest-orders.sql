/*
For each facility with orders return its newest order by creation date. Resolve ties by highest order ID.
*/

SELECT
    F.NAME AS FACILITY,
    WD.CREATED_AT,
    WD.WORK_ORDER_ID
FROM
         FACILITY F
    JOIN WORK_ORDER WD ON F.FACILITY_ID = WD.FACILITY_ID
ORDER BY
    WD.CREATED_AT DESC,
    WD.WORK_ORDER_ID DESC;
