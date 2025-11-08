import { useState } from 'react';
import './App.css'
import words from "./wordlist.json"
import HangmanDrawing from './HangmanDrawing';
import HangmanWord from './HangmanWord';
import Keyboard from './Keyboard';

function App() {
  const [wordToGuess, setWordToGuess] = useState(()=>{
    return words[Math.floor(Math.random() * words.length)]
    
  });

  console.log(wordToGuess);

  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  
  const incorrectLetters = guessedLetters.filter(letter => !wordToGuess.includes(letter))
  
  return (
    <div className='container'>
 <div className='title'>
      <h1>Hangman</h1>
 </div>
    <HangmanDrawing numberOfGuesses={incorrectLetters.length}/>
    <HangmanWord  />
    <div style={{ alignSelf: "stretch" }}></div>
    <Keyboard />
    </div>
  )
}

export default App
