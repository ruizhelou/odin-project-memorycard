import { useState, useEffect } from 'react'
import './App.css'

import CardGrid from './components/CardGrid'
import ScoreBoard from './components/ScoreBoard'

function App() {
  const [currentScore, setCurrentScore] = useState(0)
  const [highestScore, setHighestScore] = useState(0)
  const [cards, setCards] = useState([])

  function incrementCurrentScore() {
    const newScore = currentScore + 1
    setCurrentScore(newScore)
    if(highestScore < newScore) {
      setHighestScore(newScore)
    }
  }

  function resetScore() {
    setCurrentScore(0)
  }

  function generateRandomNumbers(n, max) {
    let nums = []
    let i = 0
    while(i < n) {
      const num = Math.ceil(Math.random() * max)
      if(!nums.includes(num)) {
        i++
        nums.push(num)
      }
    }
    return nums
  }

  function shuffle(list) {
    list.sort(() => Math.random() - 0.5)
  }

  function resetGame() {
    const imageIds = generateRandomNumbers(8, 500)
    const duplicateImageIds = [...imageIds, ...imageIds]
    const newCards = duplicateImageIds.map(imageId => {
      return {
        id: crypto.randomUUID(),
        imageId: imageId
      }
    })
    shuffle(newCards)
    setCards(newCards)
    setCurrentScore(0)
  }

  useEffect(() => {
    resetGame()
  }, [])
  
  return (
    <div className='game'>
      <ScoreBoard currentScore={currentScore} highestScore={highestScore} />
      <button onClick={resetGame}>Reset Game</button>
      <CardGrid cards={cards} onMatch={incrementCurrentScore} onMismatch={resetScore} />
    </div>
  )
}

export default App
