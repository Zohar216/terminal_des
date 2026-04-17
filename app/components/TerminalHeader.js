'use client'

import { useScan } from '../context/ScanContext'

export default function TerminalHeader() {
    const { isScanning, toggleScanning } = useScan()

    return (
        <div className="terminal-header">
            <div className="terminal-controls">
                <span className="control close"></span>
                <span className="control minimize"></span>
                <span className="control maximize"></span>
            </div>
            <div className="terminal-title">LAUNCHPAD.DEV — LANDING PAGE AGENCY</div>
            <button 
                className="stop-scan-button"
                onClick={toggleScanning}
                title={isScanning ? 'Stop Scanning' : 'Start Scanning'}
            >
                {isScanning ? 'STOP SCAN' : 'START SCAN'}
            </button>
        </div>
    )
}
