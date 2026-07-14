import App from './App'
import {userEvent} from '@testing-library/user-event'
import {render, screen} from '@testing-library/react'
import { test,expect } from 'vitest'

test('updates the top text', async()=>{
    //Arrange
    const user = userEvent.setup() //create session for the user
    render(<App/>)
    const topTextBox = screen.getAllByRole('textbox')[0]

    //Act
    await user.clear(topTextBox)
   await user.type(topTextBox, 'A coder does not simply')

   //Assert
   expect(screen.getByText('A coder does not simply')).toBeInTheDocument()
})