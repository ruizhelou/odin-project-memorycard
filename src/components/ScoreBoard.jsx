import { useState } from 'react'

function ScoreBoard({currentScore, highestScore}) {

    return (
        <div>
            <div>Current score: {currentScore}</div>
            <div>Highest score: {highestScore}</div>
        </div>
    )
}

export default ScoreBoard