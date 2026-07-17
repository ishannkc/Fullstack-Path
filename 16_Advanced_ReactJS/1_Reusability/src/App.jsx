import React from "react";
import ReactDOM from "react-dom/client";
import Menu from "./components/Menu";
import MenuButton from "./components/MenuButton";
import MenuDropdown from "./components/MenuDropdown";
import MenuItem from "./components/MenuItem";


function App() {
  const items = ["Tennis", "Pickleball", "Racquetball", "Squash"];
  return (
    <Menu>
      <MenuButton>Sports</MenuButton>
      <MenuDropdown>
        {items.map(item => {
          return (
            <MenuItem>{item}</MenuItem>
          )
        })}
      </MenuDropdown>
    </Menu>
  );
}
export default App;
