'use client'
import { AppThemeContext } from "../context/AppThemeContext";
import { Link } from "react-router-dom";
import { useContext } from "react";

export default function AppBar() {
    const appTheme = useContext(AppThemeContext);
    function updateContext() {
        appTheme.changeTheme(appTheme.mode === "dark" ? "light" : "dark");
    }
    return (
        <div>
            <nav className={`navbar navbar-${appTheme.mode} bg-${appTheme.mode}`}>
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">
                        Next.js
                    </Link>
                    <ul className="nav">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/about">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/login">Login</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/products">Products</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/gadgets">Gadgets</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/viewcart">View Cart</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/customers">Customers</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/suppliers">Suppliers</Link>
                        </li>
                        <li className="nav-item">
                            <button className="btn btn-warning" onClick={updateContext}>Toggle theme</button>
                        </li>
                         
                    </ul>
                </div>
            </nav>
        </div>
    )
}