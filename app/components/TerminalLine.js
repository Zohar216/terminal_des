export default function TerminalLine({ children, showPrompt = true }) {
    return (
        <div className="line">
            {showPrompt && <span className="prompt">$</span>}
            <span className="text">{children}</span>
        </div>
    )
}

