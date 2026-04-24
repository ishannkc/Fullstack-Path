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

INSERT INTO cars(
    brand, model, year, price, color, condition, sold
) VALUES (
    'Chevrolet', 'Bel Air', 1955, 50000, 'purple', 5, false
), (
    'Porsche', '944 Turbo', 1986, 48000, 'white', 4, false
)
--  SELECT * FROM cars // no need to do this to read and display as we already have a implicit command in index.js for this
;