import React from 'react';
import ReactDOM from 'react-dom/client';
import Button from './components/Button';

function App() {
  return (
    <main>
      <Button size="lg" variant='warning'>Log in with Google</Button>
      <Button size="lg" variant='success'>Log in with Google</Button>
      <Button size="lg" variant='danger'>Log in with Google</Button>
    </main>
  )
}
export default App