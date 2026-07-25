import React from "react";
import { ImQuotesLeft } from "react-icons/im";
import ProfileImage from "../../assets/Image.png";

function WithPic() {
  return (
    <div className="pic-container">
      <img src={ProfileImage} alt="profile-image" className="pic-image"/>
      <div className="pic-content">
        <ImQuotesLeft className="quote-icon" />
        <p className="quote-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed urna
          nulla vitae laoreet augue. Amet feugiat est integer dolor auctor
          adipiscing nunc urna, sit.
        </p>
        <h4>May Andersons</h4>
        <p className="role">Workcation, CTO</p>
      </div>
    </div>
  );
}

export default WithPic;
