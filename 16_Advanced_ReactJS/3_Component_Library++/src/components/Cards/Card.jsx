import React, { useContext } from "react";
import { IoCloudUpload } from "react-icons/io5";
import { PageContext } from "../../App";

function Card() {
  const {page, setPage} = useContext(PageContext)
  return (
    <>
    <div className="card-product">
      <IoCloudUpload /> <h3>Easy Deployment</h3>
      <p>
        Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna
        sit morbi lobortis.
      </p>
      
    </div>
    <button className="home-btn" onClick={()=>setPage('Home')}>Home</button>
    </>
    
  );
}

export default Card;
