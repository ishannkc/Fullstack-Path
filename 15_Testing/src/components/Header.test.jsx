import {test, expect, describe} from 'vitest'
import {render, screen} from '@testing-library/react'
import Header from './Header'

describe('Header', ()=>{
    test('displays app name', ()=>{
        render(<Header/>)

        expect(screen.getByText('Meme Generator').toBeInTheDocument)
    })

    test('displays app logo', ()=>{
        render(<Header/>)

        expect(screen.getByRole('img').src).toContain('troll-face.png')
    })
})