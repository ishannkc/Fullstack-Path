-- Manipulate DATA in SQL
-- CRUD OPERATIONS

-- INSERT INTO(insert new values to the column )

/*
	Insert these two cars to the cars table:
		1. Brand: Chevrolet, model: Bel Air, year: 1955,
			retail_price: 50000, color: purple, condition 5, sold: false
		2. Brand: Porsche, model: 944 Turbo, year: 1986,
			retail_price: 48000, color: white, condition: 4, sold: false
*/

-- INSERT INTO cars(
--     brand, model, year, price, color, condition, sold
-- ) VALUES (
--     'Chevrolet', 'Bel Air', 1955, 50000, 'purple', 5, false
-- ), (
--     'Porsche', '944 Turbo', 1986, 48000, 'white', 4, false
-- )
-- --  SELECT * FROM cars // no need to do this to read and display as we already have a implicit command in index.js for this
-- ;


-- UPDATE (update exisiting data in the column)

/*
	Update the record for the Aston Martin DB4 with ID 14
		set the condition to 5
		and the price to 465000
*/

-- UPDATE cars set
--     condition = 5,
--     price = 465000
-- WHERE brand = 'Aston Martin'
--         AND model = 'DB4'
--         AND ID = 14;

/*
	Set the condition to 1
		and the price to $10,000
	where the car's brand is Porsche
		and sold is false
*/

-- UPDATE cars Set
--     condition = 1,
--     price = 10000
-- WHERE brand = 'Porsche'
--     AND sold IS false;

-- DELETE (delete rows from the column)

/*
	Delete from the cars table, any record where
		condition is 0
*/

-- DELETE FROM cars
-- 		WHERE condition = 0;


/*
	Delete any record from the cars table where sold is TRUE
*/

DELETE FROM cars
    WHERE sold IS true;