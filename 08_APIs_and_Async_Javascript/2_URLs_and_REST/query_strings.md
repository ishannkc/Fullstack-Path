At Mike's Bikes, they also sell bike racks (endpoint is /bikeracks).

What would you expect the endpoints to be for the following tasks:

1. Get a list of all bike racks sold on the site?
   /bikeracks

2. Get a list of all bike racks available in the physical store right now?
   (Assume a query called "available" that is a boolean true/false)
   /bikeracks?available=true ==> {available: "true"}produces object of 1 property and later will be parsed as string
   
3. Get a list of all "Thule"-brand bike racks that can hold 4 bikes?
   (Assume there are "brand" and "numBikes" queries)
   /bikeracks?brand=Thule&numBikes=4 {brand: "Thule", numBikes: "4"} produces objecct of 2 properties and later will be parsed as its respective strings



query strings: a way to filter results