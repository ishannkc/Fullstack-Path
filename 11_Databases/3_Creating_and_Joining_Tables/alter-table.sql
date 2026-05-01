ALTER TABLE cars
ADD COLUMN dealership_id INTEGER;
-- these will have NULL values for exisiting data so need to backfill them

UPDATE cars SET
    dealership_id = 1
 WHERE dealership_id IS NULL;

--  after backfilling, we can add our constraints


-- setting NOT NULL constraint
ALTER TABLE cars
ALTER COLUMN dealership_id SET NOT NULL;


-- ADDING FK constraint to reference to the dealership

ALTER TABLE cars
ADD CONSTRAINT dealership_fk FOREIGN KEY (dealership_id) REFERENCES dealerships(id);