# Write your MySQL query statement below
SELECT
    product_id,
    COALESCE(
        MAX(CASE WHEN change_date = (
            SELECT MAX(change_date)
            FROM Products p2
            WHERE p2.product_id = p1.product_id
              AND change_date <= '2019-08-16'
        ) THEN new_price END),
        10
    ) AS price
FROM Products p1
GROUP BY product_id;