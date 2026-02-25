export const getDataByQueryParams = (data, queryObj)=>{
    const {country, continent, is_open_to_public} = queryObj

    if(continent){
       data = data.filter((destination)=>{
            return destination.continent.toLowerCase() === continent.toLowerCase()
        })
    } 

    if(country){
        data = data.filter((destination)=>{
            return destination.country.toLowerCase() === country.toLowerCase()
        })
    } 

    if(is_open_to_public){
       data =  data.filter((destination)=>{
            return destination.is_open_to_public === JSON.parse(is_open_to_public.toLowerCase())
                    //boolean                           //converted to boolean(initially was a string)
        })
    } 

    return data

}   