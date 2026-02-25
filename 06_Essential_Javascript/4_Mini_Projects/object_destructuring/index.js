
// Object Destructuring enables us to extract properties from 
// objects into distinct variables


const dreamHoliday = {
    destination: 'Maldives',
    activity: 'honeymoon',
    accommodation: 'luxury hotel',
    companion: 'my Wife'
}

/* 
Challenge
1. Complete the object dreamHoliday with whatever
   information is true for you. Feel free to add 
   extra properties or change the existing ones. 
2. Destructure the object and use the individual 
   variables to log out one or more sentences about 
   your dream holiday. 
   
E.g. "I would love to go to Austin, Texas to visit the Tesla HQ. 
     I'd sleep in a luxury ranch and hang out with Elon Musk all day."
*/

//obj destructuring, better than writing a separate const for each object
const {destination, activity, accommodation, companion} = dreamHoliday


//we can also do it this way, but through obj destructing the code is more DRYier and better
// const destination = dreamHoliday.destination
// const activity = dreamHoliday.activity
// const accommodation = dreamHoliday.accommodation
// const companion = dreamHoliday.companion

console.log(`I would love to go to the ${destination} for my ${activity}. I'd stay in a 
    ${accommodation} and hang out with ${companion}.  `)
