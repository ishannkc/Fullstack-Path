import React from 'react';
import ReactDOM from 'react-dom/client';
import Star from './components/Star';
import Toggle from './components/Toggle/Toggle';
import ToggleButton from './components/Toggle/Toggle.Button';

export default function App() {
  /**
   * Challenge: Fix the broken parts! You'll know it's 
   * working when the star is displayed again.
   */
  return (
    <>
    <Toggle>
        <Star />
        <ToggleButton/>
      </Toggle>
    </>
  )
}