import React, { useEffect, useState } from "react"

/**
 * Challenge: Fetch and map over the data to display it on
 * the vans page. For an extra challenge, spend time styling
 * it to look like the Figma design.
 * 
 * Hints:
 * 1. Use `fetch("/api/vans")` to kick off the request to get the
 *    data from our fake Mirage JS server
 * 2. What React hook would you use to fetch data as soon as the
 *    Vans page loads, and only fetch it the one time?
 */


export default function Vans() {

    const [data, setData] = useState([])

    useEffect(()=>{
        fetch('api/vans')
            .then(res=>res.json())
            .then(data=>{
                setData(data.vans)
                console.log(data.vans)
            })
    },[])

    const vanElements =  data.map(van=>{
                return(
                    <div className="van-van-tile" key={van.id}>
                        <img src={van.imageUrl} alt={`${van.name} van image`} />
                        <div className="van-info">
                            <h3>{van.name}</h3>
                            <p>${van.price} <span>/day</span></p>
                        </div>
                        <i className={`van-type ${van.type} selected`}>{van.type}</i>
                    </div>
                )})
    return (
            <div className="van-list-container">
                <h1>Explore our Van Options</h1>
                    <div className="van-list">
                        {vanElements}
                    </div>
            </div>
    )
}