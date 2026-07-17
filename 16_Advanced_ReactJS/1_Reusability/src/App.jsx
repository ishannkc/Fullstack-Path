import React from 'react';
import ReactDOM from 'react-dom/client';
import Avatar from './components/Avatar';
import bobImg from './assets/bob.jpg'

function App() {
  return (
    <>
      <Avatar src={bobImg} alt="Bob Ziroll" />
      <br />
      <Avatar>BZ</Avatar>
      <br />
      <Avatar />
    </>
  )
}
export default App