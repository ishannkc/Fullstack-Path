import { test, expect, describe } from 'vitest'

import { render, screen } from '@testing-library/react'

import App from './App'

describe('passes a11y tests', ()=>{
test("ensures troll face image is accessible", () => {
  render(<App />)

  expect(screen.getByAltText("Troll Face")).toBeInTheDocument()
})

test('ensures meme image is accessible', ()=>{
    render(<App/>)

    expect(screen.getByAltText('One Does Not Simply')).toBeInTheDocument()
})
})
