import React from "react";
import ReactDOM from "react-dom/client";
import Menu from "./components/Menu";
import MenuButton from "./components/MenuButton";
import MenuDropdown from "./components/MenuDropdown";
import MenuItem from "./components/MenuItem";

/**
   * 1. MenuDropdown should render children instead of items
   * 2. MenuItem (new component you need to create) should also
   *    render children. Grab the <div className="menu-item">
   *    from MenuDropdown before deleting it if you want to be
   *    lazy :)
   * 3. Map over the `sports` array inside MenuDropdown in this
   *    file and render a MenuItem for each sport in the array
   */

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
