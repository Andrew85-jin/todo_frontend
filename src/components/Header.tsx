import { NavLink } from "react-router-dom";
import { FcTodoList } from "react-icons/fc";
import '../styles/Header.css'

function Header() {
    return (
        <header className="header">
            <div className="header-left">
                <div className="header-logo-zone">
                    <NavLink to="/" className="header-link">
                        <FcTodoList /> <span className="header-title">My Todo App</span>
                    </NavLink>
                </div>
            </div>
            <div className="header-center">
                <nav className="header-nav">
                    <ul className="header-nav-list">
                        <li><NavLink to="/" className="header-nav-link">Home</NavLink></li>
                        <li><NavLink to="/tasks" className="header-nav-link">Tasks</NavLink></li>
                        <li><NavLink to="/analytics" className="header-nav-link">Analytics</NavLink></li>
                    </ul>
                </nav>
            </div>
            <div className="header-right">
                <button className="header-button">+ New Task</button>
                <NavLink to="/login" className=" btn btn-outline">login</NavLink>
                <NavLink to="/register" className="btn btn-primary">Register</NavLink>
            </div>
        </header>
    )
}

export default Header