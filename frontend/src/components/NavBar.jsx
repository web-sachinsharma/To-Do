import React from 'react'
import { Link } from 'react-router-dom'
import '../style/NavBar.css'
const NavBar = () => {
    return (
        <>
            <nav className='nav-bar'>
                <div className='logo'>To Do App</div>
                <ul className='ul'>
                    <li className='li'><Link to="/">List</Link></li>
                    <li className='li'><Link to="/add">Add Task</Link></li>
                </ul>
            </nav>
        </>
    )
}

export default NavBar