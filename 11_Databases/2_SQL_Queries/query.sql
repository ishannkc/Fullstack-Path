-- SELECT all --
-- SELECT * FROM cars;

-- selecting from columns
/*
	Select the brand, model, condition and year from the cars table
*/

-- SELECT brand, model, condition, year FROM cars;


-- Filtering results using WHERE

/*
	Select the brand, model, condition and price from cars
		where the condition equals 0
*/

-- SELECT brand, model, condition, price FROM cars
--     WHERE condition = 0;

-- Numerical filtering

/*
	Select the brand, model, condition and price from cars
		find results where the price is less than $50,000
*/

-- SELECT brand, model, condition, price FROM cars
--     WHERE price < 50000;

-- Not Equal

/*
	Filter out cars from 1965
		Select the brand, model, year and price
*/

-- SELECT brand, model, year, price FROM cars
-- 	WHERE year != 1965;

    /*
	Find cars which are not yellow
		Select the brand, model, price and color
*/

-- SELECT brand, model, price, color FROM cars
--     WHERE color <> 'yellow';

-- Filter partial matches using LIKE AND NOT 

-- SELECT brand, model,color,  price FROM cars
--  WHERE COLOR LIKE '%green%';  -- any car that is has green in it

-- SELECT brand, model,color,  price FROM cars
--  WHERE COLOR NOT LIKE '%green%'; -- any car that has not a single green in it

/*
	Select the brand, model, color and year for cars
		where the model is 'DB' followed by any other single character
*/

-- SELECT brand, model, color, year FROM cars
--  WHERE model LIKE 'DB_';

-- % - anywhere in the string
-- _ - start or end of the string