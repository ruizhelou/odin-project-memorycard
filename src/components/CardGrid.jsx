import { useState, useEffect } from 'react'

import Card from './Card'

function CardGrid({ cards, onMatch, onMismatch }) {
    const [selectedCard1, setSelectedCard1] = useState(null)
    const [selectedCard2, setSelectedCard2] = useState(null)
    const [matchedCards, setMatchedCards] = useState([])

    function handleClick(e, card) {
        if(matchedCards.includes(card)) {
            return
        }
        if(selectedCard1 === null) {
            setSelectedCard1(card)
        } else if(card !== selectedCard1) {
            setSelectedCard2(card)
        }
    }

    useEffect(() => {
        if(selectedCard1 !== null && selectedCard2 !== null) {
            const timeout = setTimeout(() => {
                if(selectedCard1.imageId === selectedCard2.imageId) {
                    setMatchedCards([...matchedCards, selectedCard1, selectedCard2])
                    onMatch()
                } else {
                    onMismatch()
                }
                setSelectedCard1(null)
                setSelectedCard2(null)
            }, 250)
            return () => clearTimeout(timeout)
        }
    }, [selectedCard1, selectedCard2])

    return (
        <div className='card-container'>
            {
                cards.map(card => 
                {
                    const isSelected = card === selectedCard1 || card === selectedCard2
                    const isDisabled = matchedCards.includes(card)
                    return <Card key={card.id} card={card} onClick={handleClick} isSelected={isSelected} isDisabled={isDisabled}/>
                })
            }
        </div>
    )
}

export default CardGrid