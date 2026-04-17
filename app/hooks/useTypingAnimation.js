import { useState, useEffect } from 'react'

export function useTypingAnimation(messages, typingSpeed = 50, delayBetweenMessages = 800) {
    const [displayText, setDisplayText] = useState('')
    const [isTyping, setIsTyping] = useState(true)
    const [messageIndex, setMessageIndex] = useState(0)

    useEffect(() => {
        if (messageIndex >= messages.length) {
            setIsTyping(false)
            return
        }

        const message = messages[messageIndex]
        let charIndex = 0
        setDisplayText('')
        setIsTyping(true)

        const typingInterval = setInterval(() => {
            if (charIndex < message.length) {
                setDisplayText(message.substring(0, charIndex + 1))
                charIndex++
            } else {
                clearInterval(typingInterval)
                setTimeout(() => {
                    setMessageIndex(prev => prev + 1)
                }, delayBetweenMessages)
            }
        }, typingSpeed)

        return () => clearInterval(typingInterval)
    }, [messageIndex, messages, typingSpeed, delayBetweenMessages])

    return { displayText, isTyping }
}

