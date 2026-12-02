import { Outlet } from 'react-router-dom'
import './App.css'

function App() {
    return (
        <div className="notebook">
            <div className="notebook-binding" aria-hidden="true"></div>

            <header className="notebook-header">
                <h1>My Contact Book</h1>
                <p>Little connections, big memories</p>
            </header>

            <main className="notebook-content">
                <Outlet />
            </main>

            <footer className="notebook-footer">
                <p>Made with love by Tatiana Ruggirello</p>
            </footer>
        </div>
    )
}

export default App