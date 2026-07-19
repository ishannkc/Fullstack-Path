import React, { useEffect, useRef,useState } from "react";
import ReactDOM from "react-dom/client";

import Menu from "./components/Menu/index";
import Star from "./components/Star";

export default function App() {

  const [on, setOn] = useState(false)

  function toggleOn(){
    setOn(prevOn => !prevOn)
  }

  const count = useRef(0)

  useEffect(()=>{
    count.current++
  })
      
  return (
    // <>
    //   <Star onChange={()=>console.log('changed')}/>

    //   <br />

    //     <Menu onOpen={()=>console.log('menu clicked')}>
    //         <Menu.Button>Menu</Menu.Button>
    //         <Menu.Dropdown>
    //           <Menu.Item>Home</Menu.Item>
    //           <Menu.Item>About</Menu.Item>
    //           <Menu.Item>Contact</Menu.Item>
    //           <Menu.Item>Blog</Menu.Item>
    //         </Menu.Dropdown>
    //     </Menu>
    // </>
    <>
      <h1>Count: {count.current}</h1>
      <button onClick={toggleOn}>Increment</button>
    </>
  );
}
