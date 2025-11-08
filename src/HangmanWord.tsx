import React from 'react'
import "./hangmanword.css"

const HangmanWord = () => {
  const word = "test";
  const guessedLetters = ["t", "e"];

  return (
    <div style={{ display: 'flex', gap: ".25rem", fontSize: "6rem", fontWeight: "bold", textTransform: "uppercase", fontFamily: "monospace" }}>
      {word.split("").map((letter, index) =>(
        <span className='word_wrapper' key={index}>
          <span style={{
            visibility: guessedLetters.includes(letter) ? "visible" : "hidden"
          }}> {letter}</span>
       </span>
      ))}
    </div>
  )
}

export default HangmanWord
