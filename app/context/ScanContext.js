'use client'

import { createContext, useContext, useState } from 'react'

const ScanContext = createContext()

export function ScanProvider({ children }) {
    const [isScanning, setIsScanning] = useState(true)

    const toggleScanning = () => {
        setIsScanning(prev => !prev)
    }

    return (
        <ScanContext.Provider value={{ isScanning, toggleScanning }}>
            {children}
        </ScanContext.Provider>
    )
}

export function useScan() {
    const context = useContext(ScanContext)
    if (!context) {
        throw new Error('useScan must be used within ScanProvider')
    }
    return context
}

