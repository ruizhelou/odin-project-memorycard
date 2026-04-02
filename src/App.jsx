import { useState } from 'react'
import './App.css'

import CardGrid from './components/CardGrid'

function App() {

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

  const imageIds = generateRandomNumbers(8, 500)
  const duplicateImageIds = [...imageIds, ...imageIds]
  const cards = duplicateImageIds.map(imageId => {
    return {
      id: crypto.randomUUID(),
      imageId: imageId
    }
  })
  shuffle(cards)

  return (
    <>
      <div>Hello world</div>
      <CardGrid cards={cards}/>
    </>
  )
}

export default App
