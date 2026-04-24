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

SELECT brand, model, condition, price FROM cars
    WHERE price < 50000;
