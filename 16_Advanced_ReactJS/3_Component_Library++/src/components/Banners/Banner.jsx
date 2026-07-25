import React from "react";
import Success from "./Success";
import Warning from "./Warning";
import Error from "./Error";
import Neutral from "./Neutral";

function Banner() {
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
    </div>
  );
}

export default Banner;
