'use client'

import { useTypingAnimation } from '../hooks/useTypingAnimation'
import TerminalLine from './TerminalLine'

export default function HeroSection({ messages = [] }) {
    const defaultMessages = [
        'INITIALIZING LAUNCHPAD.DEV SYSTEM...',
        'Analyzing your business requirements...',
        'Loading conversion frameworks...',
        'Deploying design protocols...',
        'System ready. We build landing pages that convert.'
    ]
    
    const heroMessages = messages.length > 0 ? messages : defaultMessages
    const { displayText, isTyping } = useTypingAnimation(heroMessages)

    return (
        <div className="hero-section">
            <TerminalLine>
                <span className={isTyping ? 'typing' : ''}>{displayText}</span>
            </TerminalLine>
        </div>
    )
}
