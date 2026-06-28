import { Link } from "react-router-dom";
import { FcTodoList } from "react-icons/fc";
import '../styles/Header.css'

function Header() {
    return (
        <header className="header">
            <div className="header-left">
                <Link to="/" className="header-link">
                    <FcTodoList /> <span className="header-title">My Todo App</span>
                </Link>
            </div>
            <div className="header-center">
                <nav className="header-nav">
                    <ul className="header-nav-list">
                        <li><Link to="/" className="header-link">Home</Link></li>
                        <li><Link to="/tasks" className="header-link">Tasks</Link></li>
                        <li><Link to="/analytics" className="header-link">Analytics</Link></li>
                    </ul>
                </nav>
            </div>
            <div className="header-right">
                <button className="header-button">+ New Task</button>
                <Link to="/login" className="header-link">login</Link>
                <Link to="/register" className="header-link">Register</Link>
            </div>
        </header>
    )
}

export default Header