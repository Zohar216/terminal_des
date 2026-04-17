import { ScanProvider } from '../context/ScanContext'
import TerminalHeader from './TerminalHeader'
import ScanLine from './ScanLine'

export default function Terminal({ children }) {
    return (
        <ScanProvider>
            <div className="terminal">
                <TerminalHeader />
                <div className="terminal-body">
                    <ScanLine />
                    <div className="content">
                        {children}
                    </div>
                </div>
            </div>
        </ScanProvider>
    )
}
