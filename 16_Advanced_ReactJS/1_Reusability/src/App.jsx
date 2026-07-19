import React from 'react';
import ReactDOM from 'react-dom/client';
import Star from './components/Star';
import Toggle from './components/Toggle/index';

export default function App() {
  /**
   * Challenge: Fix the broken parts! You'll know it's 
   * working when the star is displayed again.
   */
  return (
    <>
    <Toggle>
      <Toggle.Button>
          <Star />
        </Toggle.Button>
      </Toggle>
    </>
  )
}