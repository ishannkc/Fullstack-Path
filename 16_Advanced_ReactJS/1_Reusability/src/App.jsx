import React from "react";
import ReactDOM from "react-dom/client";

import Menu from "./components/Menu/index";
import Star from "./components/Star";

export default function App() {
      
  return (
    <>
      <Star onChange={()=>console.log('changed')}/>

      <br />

        <Menu onOpen={()=>console.log('menu clicked')}>
            <Menu.Button>Menu</Menu.Button>
            <Menu.Dropdown>
              <Menu.Item>Home</Menu.Item>
              <Menu.Item>About</Menu.Item>
              <Menu.Item>Contact</Menu.Item>
              <Menu.Item>Blog</Menu.Item>
            </Menu.Dropdown>
        </Menu>
    </>
  );
}
