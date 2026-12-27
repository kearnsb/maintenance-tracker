/*
Improve this query for millions of orders while preserving results. Assume the requested month is selective.
*/

CREATE INDEX WORK_ORDER_IX1 ON
    WORK_ORDER ( TO_CHAR(CREATED_AT, 'YYYY-MM') );
