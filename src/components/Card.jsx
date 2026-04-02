import { useEffect, useState } from 'react'

function Card({ card, onClick, isSelected, isDisabled }) {
    const [loading, setLoading] = useState(true)
    const [hasError, setHasError] = useState(false)
    const [imageUrl, setImageUrl] = useState('')

    async function getImage() {
        const request = `https://picsum.photos/id/${card.imageId}/200/200`
        const response = await fetch(request)
        if(response.status != 200) {
            setHasError(true)
        } else {
            setImageUrl(response.url)
        }
        setLoading(false)
    }

    useEffect(() => {
        getImage()
    }, [])
    
    if(loading) {
        return (
            <div>Loading</div>
        )
    }
    
    let classNames = ['']
    if(isDisabled) {
        classNames.push('matched')
    } else if (isSelected) {
        classNames.push('show')
    } else {
        classNames.push('hide')
    }
    classNames = classNames.join(' ')

    return (
        <div className={ 'card' } onClick={e => onClick(e, card) }>
            { 
                hasError ? 
                    <div className={classNames}>{card.imageId}</div> : 
                    <img className={classNames} src={imageUrl} alt="" />
            }
        </div>
    )
}

export default Card