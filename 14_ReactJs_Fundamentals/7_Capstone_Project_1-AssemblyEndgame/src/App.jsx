import { useState } from "react"
import { clsx } from "clsx"
import { languages } from "./languages"
import { getFarewellText, getRandomWord } from "./utils"
import Confetti from 'react-confetti'
import { useWindowSize } from 'react-use'

/**
 * Backlog:
 * 
 * ✅ Farewell messages in status section
 * ✅ Disable the keyboard when the game is over
 * ✅ Fix a11y issues
 * ✅ Choose a random word from a list of words
 * ✅ Make the New Game button reset the game
 * ✅ Reveal what the word was if the user loses the game
 * - Confetti drop when the user wins
 * 
 * Challenge: 🎊🎊🎊🎊🎊
 */

export default function AssemblyEndgame() {
    // State values
    const [currentWord, setCurrentWord] = useState(()=> getRandomWord())
    const [guessedLetters, setGuessedLetters] = useState([])

    // Derived values
    const wrongGuessCount =
        guessedLetters.filter(letter => !currentWord.includes(letter)).length
    const isGameWon =
        currentWord.split("").every(letter => guessedLetters.includes(letter))
    const isGameLost = wrongGuessCount >= languages.length - 1
    const isGameOver = isGameWon || isGameLost
    const latestGuessedLetter = guessedLetters[guessedLetters.length - 1]
    const islatestGuessWrong = latestGuessedLetter && !currentWord.includes(latestGuessedLetter)

    // Static values
    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    function addGuessedLetter(letter) {
        setGuessedLetters(prevLetters =>
            prevLetters.includes(letter) ?
                prevLetters :
                [...prevLetters, letter]
        )
    }

    const languageElements = languages.map((lang, index) => {
        const isLanguageLost = index < wrongGuessCount
        const styles = {
            backgroundColor: lang.backgroundColor,
            color: lang.color
        }
        const className = clsx("chip", isLanguageLost && "lost")
        return (
            <span
                className={className}
                style={styles}
                key={lang.name}
            >
                {lang.name}
            </span>
        )
    })

    const letterElements = currentWord.split("").map((letter, index) => {

        const shouldReveal = isGameLost || guessedLetters.includes(letter)
        const letterClassName = clsx(
            isGameLost && !guessedLetters.includes(letter) && 'missed-letter'
        )
        return (
        <span key={index} className={letterClassName}>
            {shouldReveal ? letter.toUpperCase() : ""}
        </span>
        )
})

    const keyboardElements = alphabet.split("").map(letter => {
        const isGuessed = guessedLetters.includes(letter)
        const isCorrect = isGuessed && currentWord.includes(letter)
        const isWrong = isGuessed && !currentWord.includes(letter)
        const className = clsx({
            correct: isCorrect,
            wrong: isWrong
        })

        return (
            <button
                className={className}
                key={letter}
                disabled = {isGameOver}
                aria-disabled = {guessedLetters.includes(letter)}
                aria-label = {`Letter ${letter}`}
                onClick={() => addGuessedLetter(letter)}
            >
                {letter.toUpperCase()}
            </button>
        )
    })

    const gameStatusClass = clsx("game-status", {
        won: isGameWon,
        lost: isGameLost,
        farewell : !isGameOver && islatestGuessWrong
    })

    function renderGameStatus() {

      if (!isGameOver && islatestGuessWrong){
        return (
        <p className="farewell-message">
           {getFarewellText(languages[wrongGuessCount-1].name)}
        </p>
        )
      } 

        if (!isGameOver) {
            return null
        }

        if (isGameWon) {
            return (
                <>
                    <h2>You win!</h2>
                    <p>Well done! 🎉</p>
                </>
            )
        } else {
            return (
                <>
                    <h2>Game over!</h2>
                    <p>You lose! Better start learning Assembly 😭</p>
                </>
            )
        }
    }

    function resetGame(){
        setCurrentWord(getRandomWord())
        setGuessedLetters([])
    }
    const {width, height} =useWindowSize()

    return (
        <main>
            {isGameWon && <Confetti width={width} height={height}/>}
            <header>
                <h1>Assembly: Endgame</h1>
                <p>Guess the word within 8 attempts to keep the
                programming world safe from Assembly!</p>
            </header>

            <section aria-live = 'polite' role = 'status' className={gameStatusClass}>
                {renderGameStatus()}
            </section>

            <section className="language-chips">
                {languageElements}
            </section>

            <section className="word">
                {letterElements}
            </section>

            <section className="sr-only" aria-live="polite" role="status">
                <p>
                    {!islatestGuessWrong ? 
                        `Correct! The letter ${latestGuessedLetter} is in the word.` : 
                        `Sorry, the letter ${latestGuessedLetter} is not in the word.`   
                }
                You have {languages.length - 1} left.
                </p>
                    <p>Current word: {currentWord.split('').map(letter => currentWord.includes(letter) ? letter + '.' : 'blank.').join('')}</p>
            </section>

            <section className="keyboard">
                {keyboardElements}
            </section>

            {isGameOver && <button className="new-game" onClick={resetGame}>New Game</button>}
        </main>
    )
}
