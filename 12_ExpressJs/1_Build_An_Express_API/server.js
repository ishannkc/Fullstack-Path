import express from 'express'
import { startups } from './data/data.js'

const PORT = 8000

const app = express()

app.get('/api', (req, res)=>{

    let filteredData = startups

    /*
Challenge:
1. When a user hits the /api endpoint with query params, filter the data so 
we only serve objects that meet their requirements. 
     
The user can filter by the following properties:
  industry, country, continent, is_seeking_funding, has_mvp

Test Cases

/api?industry=renewable%20energy&country=germany&has_mvp=true
  Should get the "GreenGrid Energy" object.

/api?industry=renewable%20energy&country=germany&has_mvp=false
  Should not get any object

/api?continent=asia&is_seeking_funding=true&has_mvp=true
  should get for objects with IDs 3, 22, 26, 29
*/

    const {industry, country, continent, is_seeking_funding, has_mvp} = req.query //req.query extracts our query params to an object, destrucutre them to compare one by one

    if(industry){
        filteredData = filteredData.filter(startup => 
            startup.industry.toLowerCase() === industry.toLowerCase()
        )
    }

    if(country){
        filteredData = filteredData.filter(startup => 
            startup.country.toLowerCase() === country.toLowerCase()
        )
    }

    if(continent){
        filteredData = filteredData.filter(startup => 
            startup.continent.toLowerCase() === continent.toLowerCase()
        )
    }

    if(is_seeking_funding){
        filteredData = filteredData.filter(startup => 
            startup.is_seeking_funding === JSON.parse(is_seeking_funding.toLowerCase())
        )
    }

    if(has_mvp){
        filteredData = filteredData.filter(startup => 
            startup.has_mvp === JSON.parse(has_mvp.toLowerCase())
        )
    }


    res.json(filteredData)
})


/*
Challenge:
1. Add a new route which accepts GET requests to /api/<field>/<term>.
2. Filter the data based on the path params.
3. Serve the filtered data.

For now, don’t worry that using some fields will trigger an error.

** The functionality **
Get all startups in a given country via api/country/<country name>
Get all startups in a given continent via api/continent/<continent name>
Get all startups in a given industry via api/industry/<industry name>

**Test Cases** 

These should work:
  api/country/india
  api/continent/europe
  api/industry/ai

This will throw an error - but that's fine!
	api/has_mvp/true

*/

app.get('/api/:field/:term', (req,res)=>{
    const {field, term} = req.params

    const allowedFields = ['country', 'continent', 'industry']


    /*
Challenge:
1. If the client’s 'field' is not supported, serve this object:
  {message: "Search field not allowed. Please use only 'country', 'continent', 'industry'" }
2. Chain in the .status(<code>) method to set a status code.
	What status code should you set?
3. You might run into an error! Find a solution!

hint.md for help!
*/
  
    if(!allowedFields.includes(field)){
       return res.status(400).json({message: "Search field not allowed. Please use only 'country', 'continent', 'industry'"} )
    }

    const filteredData = startups.filter(startup =>
     startup[field].toLowerCase() === term.toLowerCase()
    )

    res.json(filteredData)
})

app.listen(PORT, ()=> console.log(`Sever running on port: ${PORT}`))
