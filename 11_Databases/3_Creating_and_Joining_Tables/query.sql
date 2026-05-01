/*
	Select name, role, sold_price from staff
	Inner join with sold_cars
		matching seller with staff.id	
*/

select name,role, sold_price from staff
Inner join sold_cars ON staff.id = seller;

/*
	Use full join to show the name, role and sold_price
		from staff
	Full join with sold_cars
		matching seller with staff.id	
*/

select name, role, sold_price from staff
	FULL JOIN sold_cars ON staff.id = seller;