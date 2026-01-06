
//using export default(keyword), user will be able to import this function with a custom name without using as keyword
export default function getMatchingTripsArr(arr, keyword){
    return arr.filter(function(trip){
        return trip.description.toLowerCase().includes(keyword)
    })
}