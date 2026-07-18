import React from 'react';
import ReactDOM from 'react-dom/client';
import Menu from './components/Menu';
import MenuButton from './components/MenuButton';
import MenuItem from './components/MenuItem';
import MenuDropdown from './components/MenuDropdown';

export default function App() {
  const sports = ["Tennis", "Pickleball", "Racquetball", "Squash"]

  return (
    <Menu>
      <MenuButton>Sports</MenuButton>
      <MenuDropdown>
        {sports.map(sport => (
          <MenuItem key={sport}>{sport}</MenuItem>
        ))}
      </MenuDropdown>
    </Menu>
  )
}

