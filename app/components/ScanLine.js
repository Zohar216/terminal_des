'use client'

import { useScan } from '../context/ScanContext'

export default function ScanLine() {
    const { isScanning } = useScan()
    
    return (
        <div 
            className="scan-line" 
            style={{ 
                animation: isScanning ? 'scan 4s linear infinite' : 'none',
                opacity: isScanning ? 0.6 : 0
            }}
        ></div>
    )
}
