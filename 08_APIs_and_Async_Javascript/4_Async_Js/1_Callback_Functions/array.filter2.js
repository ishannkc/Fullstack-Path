    /**
     * Extra challenge to practice array.filter:
     * 
     * Using .filter, create a new array of people who are 18 and older
     * (should be Jill, Alice, and Bob)
     */

    const people = [
        {
            name: "Jill", age: 18
        },
        {
            name: "Alice", age: 12
        },
        {
            name: "Bob", age: 35
        }
    ]

    const oldPeople = people.filter(getOldPeople)
    console.log(oldPeople)


    function getOldPeople(people){
        return people.age >= 18
    }