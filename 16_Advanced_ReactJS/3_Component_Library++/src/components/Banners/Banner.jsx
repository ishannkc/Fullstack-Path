import React, { useContext } from "react";
import Success from "./Success";
import Warning from "./Warning";
import Error from "./Error";
import Neutral from "./Neutral";
import { PageContext } from "../../App";

function Banner() {
  const {page, setPage} = useContext(PageContext)
  return (
    <div className="banner-container">
      <Success />
      <Success variant="singleline" />

      <Warning />
      <Warning variant="singleline" />

      <Error />
      <Error variant="singleline" />

      <Neutral />
      <Neutral variant="singleline" />
      <button className="home-btn-banner" onClick={()=>setPage('Home')}>Home</button>
    </div>
  );
}

export default Banner;
