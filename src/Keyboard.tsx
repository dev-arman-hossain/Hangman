import React from 'react'
import "./keyboard.css"

const Keyboard = () => {
  const Keys = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];

  return (
    <div className="keyboard">
      {Keys.map(key =>{
        return <button key={key} className='keys'>
          {key}
          </button>
      })}
    </div>
  )
}

export default Keyboard
