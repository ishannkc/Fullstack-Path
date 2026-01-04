## Learned about:

- .forEach()
- CDNs
  - add icons
  - generate UUIDs
- textarea
- data attributes
- conditionally render styles
- NOT operator(!)


- .forEach() = method for iterating over arrays

array.forEach(function(parameter){ // inside the parameter is the Index i to be passed in terms of a loop

})

- CDN = Content Delivery Service
    remote service, provides assest to our web application
    fonts, icons, and also for generating UUIDS

- data attributes: storing extra information in HTML elements
    data-* = data- is the syntax and * represents the unique-name
      since ids have to be unique and if we need to connect an html element(eg: img) to another element(eg:icon), we cannot use the same id's as id's have to be unique. So in that case, we use data-attributes
      - data-unique-name = "your data"  
      when naming data attributes, do not use uppercase/camel-case, as js converts all the naming from html into lowercases   
      and also cannot separate with a dash, eg: data-like-icon, because js will convert the dash and make it into camel case, 
      so if you need to access a data attribute with dash name, we write it in js like this: likeIcon

- NOT OPerator(!)
  -flips the value of any variable/object
  - returns true for false and false for true

- textarea
  multi-line input field

