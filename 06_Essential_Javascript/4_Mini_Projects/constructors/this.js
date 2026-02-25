//this method: accesses the whole object regardless of where it is called inside the object

const test = {
    name: 'Ishan',
    age: 20,
    access: function(){
        console.log(this) // even though, this keyword is written inside the access method/property, it will access and print all the properties of object test
    }
}

test.access()