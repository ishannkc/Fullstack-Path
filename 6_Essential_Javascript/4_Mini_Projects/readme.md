## Learnings:

- object destructuring
- .map()
- .join()
- function expressions
- arrow functions
- import/export
- .reduce()
- default parameters
- ternary operator
- Rest parameters
- the spread operator
- short-circuiting
- constructor function
- JS classes

- object destructuring = a way to access/exract properties of an object into distinct variables
- .map() = a method of iterating over arrays which also gives us a new array
- .join() = method of creating strings from array of elements
- function expressions = when a function is assigned to a const + function expressions cannot be hoisted
- arrow functions = super-concise function expressions, (doesn't need the function keyword as well)
- import/export = a way of importing and exporting a particular function/object from another file or directory
- .reduce() = method which takes in two parameters, and works with each element and moves on to the next
                , the second paramter of the .reduce() method overrides the default/initial value of the first paramter of the function(inside the method)
- default paramters = parameters that are set if there is no arugment being sent
        function() //no argument being sent
        function (a = [defaultparameter]) so here a will have the default parameter value that we set
- ternary operator = alternative of if/else(sometimes)
- rest parameter = catches the arguments that do not explicity match the existing parameter
            functionname(a, ...rest) //only is in the function definition parameter
- spread operator = expanding and joining arrays
            ...Arr, same syntax of rest paramter
            but can be differentiated as rest parameter are only in funciton definitions
                where spread operators are anywhere else in the code that are working on arrays
- short-circuiting = concise way of writing conditional logic
        with OR(||): const a = condition(if condition is true) || condition(if conditon is false)
        with AND(&&) : if condition is true && then only this will execute,(if not true then nothing will execute)
- constructors: provides a new object everytime it runs, setup once and will give new instances everytime it runs
                constructors are hoisted
        - inbuilt constructor
           - Date() constructor: gives a date as an object
                                const a = new Date()
               - Error(), String(), Number(), Array(), Object(), Boolean()
- JS classes: templates/ blueprint for objects
                just like constructors but are not hoisted
                and when declaring a function inside a class, we do not need to put the 'function' keyword
