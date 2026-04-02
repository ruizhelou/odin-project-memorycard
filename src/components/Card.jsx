import { useEffect, useState } from 'react'

function Card({ card, onClick, isSelected, isDisabled, hasMounted }) {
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
    
    let classNames = ['card']
    if(hasMounted) {
        classNames.push('mounted')
    }
    if(isDisabled) {
        classNames.push('matched')
    } else if (isSelected) {
        classNames.push('show')
    } else {
        classNames.push('hide')
    }

    return (
        <div className={ classNames.join(' ') } onClick={e => onClick(e, card) }>
            { hasError ? <div>{card.imageId}</div> : <img src={imageUrl} alt="" />}
        </div>
    )
}

export default Card