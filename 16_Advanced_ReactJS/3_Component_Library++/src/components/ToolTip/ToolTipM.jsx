import React, { useContext } from "react";
import ToolTip from "./ToolTip";
import { MdInbox, MdClose } from "react-icons/md";
import { PageContext } from "../../App";

function ToolTipM() {
  const {page, setPage} = useContext(PageContext)
  const toolTipColorsBold = ["black", "blue", "pink", "green"];
  const toolTipColorsLight = [
    "light",
    "light-blue",
    "light-pink",
    "light-green",
  ];

  const archiveText = (
    <div className="archive-note">
      <div className="archive-header">
        <MdInbox className="archive-icon" />
        <h2>Archive notes</h2>
        <MdClose className="archive-close" />
      </div>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum
        tenetur.
      </p>
    </div>
  );
  return (
    <div className="tooltip-grid">
      <div className="bold-container">
        {toolTipColorsBold.map((colorBold) => {
          return (
            <div key={colorBold} className={`tooltipm-container-${colorBold}`}>
              <ToolTip infoText={archiveText} variant = {colorBold}>
                <button className={`archive-btn archive-btn-${colorBold}`}>Archive</button>
              </ToolTip>
            </div>
          );
        })}
      </div>

      <div className="light-container">
        {toolTipColorsLight.map((colorLight) => {
          return (
            <div
              key={colorLight}
              className={`tooltipm-container-${colorLight}`}
            >
              <ToolTip infoText={archiveText} variant={colorLight}>
                <button className={`archive-btn archive-btn-${colorLight}`}>Archive</button>
              </ToolTip>
            </div>
          );
        })}
      </div>
      <button className="home-btn" onClick={()=>setPage('Home')}>Home</button>
    </div>
  );
}

export default ToolTipM;
