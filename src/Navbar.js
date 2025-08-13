import React from 'react';
import { Link } from 'react-router-dom';
import './index.css'; // Create this CSS file for the styles

const Navbar = () => {
  return (
    <header className="navbar-header">
      <nav className='navbar'>
        <div className='navbar-container'>
          <Link to="/" className='navbar-logo'>
            <h1>Point Final Informatique</h1>
          </Link>
          
          <ul className='nav-menu'>
            <li className='nav-item'>
              <Link to="/" className='nav-links'>Home</Link>
            </li>
            <li className='nav-item'>
              <Link to="/laptops" className='nav-links'>Laptops</Link>
            </li>
            <li className='nav-item'>
              <Link to="/desktops" className='nav-links'>Desktops</Link>
            </li>
            <li className='nav-item'>
              <Link to="/services" className='nav-links'>Services</Link>
            </li>
            <li className='nav-item'>
              <Link to="/brands" className='nav-links'>Brands</Link>
            </li>
            <li className='nav-item'>
              <Link to="/contactus" className='nav-links'>Contact Us</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Navbar;