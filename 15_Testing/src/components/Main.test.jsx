import {test, describe,expect} from 'vitest'
import {render, screen} from '@testing-library/react'
import Main from './Main'

describe('Main', ()=>{
    
    test('displays text lines and meme image', ()=>{
        render(<Main/>)

        expect(screen.getByText('One does not simply')).toBeInTheDocument()
        expect(screen.getByText('Walk into Mordor')).toBeInTheDocument()
         expect(screen.getByRole('img').src).toBe('http://i.imgflip.com/1bij.jpg')

    })
})