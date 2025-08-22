import React from 'react'
import './Header.css'
import logo from '../assets/logo.png'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaTwitter } from "react-icons/fa";
import { NavLink } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";

function Header() {
    return (
        <div>
            <section className='top text-black'>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-3">
                            <img className='img1' src={logo} alt="" />
                        </div>
                        <div className="col-lg-9 ">
                            <ul className='list-unstyled d-flex gap-3 justify-content-end'>
                                <li><a href="https://facebook.com" target='_blank'><FaFacebook className='ff' /></a></li>
                                <li><a href="https://instagram.com" target='_blank'><FaInstagram className='ii' /></a></li>
                                <li><a href="https://youtube.com" target='_blank'><IoLogoYoutube className='yy' /></a></li>
                                <li><a href="https://twitter.com" target='_blank'><FaTwitter className='tt' /></a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/*Navbar section */}
            <section className='nav text-white bg-danger'>
                <div className="container d-flex justify-content-between align-items-center">
                    <ul className='list-unstyled d-flex gap-4 pt-3 fs-6'>
                        <li><NavLink to='/' className={({ isActive }) => isActive ? 'aa active' : 'aa'}>Home</NavLink></li>
                        <li><NavLink to='/about' className={({ isActive }) => isActive ? 'aa active' : 'aa'}>About</NavLink></li>
                        <li><NavLink to='/services' className={({ isActive }) => isActive ? 'aa active' : 'aa'}>Services</NavLink></li>
                        <li><NavLink to='/contact' className={({ isActive }) => isActive ? 'aa active' : 'aa'}>Contact</NavLink></li>
                    </ul>
                    <form action="" >
                        <input className='search mx-3' type="text" name="search" id="search" placeholder='Search..' />
                        <button className='btn bg-black text-white'>Search</button>
                    </form>
                    <FaSearch className='text-white mx-3 fs-4 ss' />
                </div>

            </section>

        </div>
    )
}

export default Header
