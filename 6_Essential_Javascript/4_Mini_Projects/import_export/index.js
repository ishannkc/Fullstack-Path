import { interplanetaryDestinationsArr as destinations, shortSpaceTripsArr } from '/data.js'
// named import/export originalname as(keyword) customname
// default import/export, getMatchingTripsArr is exported using default keyword so it can be custom named without using the as keyword
//can only have 1
import{getMatchingTripsArr} from '/searchFunction.js'
import{filterFunction} from '/searchFunction.js'

console.log(shortSpaceTripsArr)
console.log(destinations)
console.log(getMatchingTripsArr(destinations, 'exotic'))
console.log(filterFunction(destinations, 'exotic'))
