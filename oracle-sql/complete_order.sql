/*
Create a reusable operation taking an order ID and completion date. Complete an open order and record the change in history atomically. Reject missing or completed orders.
*/

CREATE OR REPLACE PROCEDURE complete_order (
    pv_order_id       IN work_order.work_order_id%type,
    pv_complete_date  IN work_order.completed_at%type
)IS
    lv_status         work_order.status%type;
    cv_open_status    CONSTANT work_order.status%type := 'Open';
    cv_closed_status  CONSTANT work_order.status%type := 'Completed';
BEGIN
    SELECT status
      INTO lv_status
      FROM work_order
     WHERE work_order_id = pv_order_id;

    IF lv_status = cv_closed_status THEN
        RAISE_APPLICATION_ERROR(-20002, 'Given order already completed');
    END IF;

    UPDATE work_order
       SET status = cv_closed_status,
           completed_at = pv_complete_date
     WHERE work_order_id = pv_order_id;

    INSERT INTO work_order_history(work_order_id, status, changed_at)
    VALUES(pv_order_id, cv_closed_status, pv_complete_date);

EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RAISE_APPLICATION_ERROR(-20001, 'Given order missing');

END complete_order;
/
