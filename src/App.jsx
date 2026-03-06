import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

//ejercicio--->/* ----- Reverse the words in a string -----
// Write a function that returns a string with each of its words reversed but in the original order,
// without using a loop.
// Sample input and output
// The string “Swift Coding Challenges” should return “tfiwS gnidoC segnellahC”.
// The string “The quick brown fox” should return “ehT kciuq nworb xof”. */


function App() {
  const [word, setWord] = useState('')
  const [result, setResult] = useState('')

  const handleChanges = (e) => {
    setWord(e.target.value)
  }

  const reverse = () => {
    setResult(word.split(" ").map((item) => {
      return item.split("").reverse().join('')
    }).join(' '))
  }

  return (
    <>
      <h2>Ingresa tu frase a transformar</h2>
      <div className="card container">
        <input type="text" value={word} onChange={handleChanges} />
        <button onClick={reverse}>
          Transformar
        </button>
        <div className='result'>
          {
            result
          }
        </div>
      </div>

    </>
  )
}

export default App
