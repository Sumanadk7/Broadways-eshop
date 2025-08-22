import React from 'react'
import './Footer.css'
import { FaRegCopyright } from "react-icons/fa6";
import logo from '../assets/logo.png'
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaTwitter } from "react-icons/fa";

function Footer() {
    return (
        <div>
            <footer className='mt-5 pb-4 bg-danger pt-4 text-white'>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3">
                            <img src={logo} alt="" />
                            <p>Your one-stop online shopping destination in Nepal.</p>
                            <ul className='list-unstyled'>
                                <li><FaMapMarkerAlt /> New Road, Kathmandu, Nepal</li>
                                <li><FaEnvelope /> support@kartmandu.com</li>
                                <li><FaPhoneAlt /> +977-9800000000</li>
                            </ul>
                        </div>
                        <div className="col-lg-6">
                            <div className="row">
                                <div className="col-lg-6">
                                    <h5>Quick Links</h5>
                                    <ul className="list-unstyled">
                                        <li><a href="/" className="text-white aaa">Home</a></li>
                                        <li><a href="/about" className="text-white aaa">About</a></li>
                                        <li><a href="/services" className="text-white aaa">Services</a></li>
                                        <li><a href="/contact" className="text-white aaa">Contact</a></li>
                                    </ul>
                                </div>
                                <div className="col-lg-6">
                                    <h5>Customer Service</h5>
                                    <ul className="list-unstyled">
                                        <li>FAQs</li>
                                        <li>Returns</li>
                                        <li>Shipping Info</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3">
                            <h5>Connect with Us</h5>
                            <div className="d-flex gap-4">
                                <a href="https://facebook.com" target='_blank' className="text-white"><FaFacebook /></a>
                                <a href="https://instagram.com" target='_blank' className="text-white"><FaInstagram /></a>
                                <a href="https://youtube.com" target='_blank' className="text-white"><IoLogoYoutube /></a>
                                <a href="https://twitter.com" target='_blank' className="text-white"><FaTwitter /></a>
                            </div>
                            <div className="mt-3">
                                <input type="email" placeholder="Subscribe to newsletter" className="form-control" />
                            </div>
                        </div>
                    </div>
                </div>
            </footer>


            {/*cpoyright section*/}
            <section className='copyr text-center bg-danger text-white'>
                <div className="container ">
                    <p className='py-2'><FaRegCopyright /> 2025 Kartmandu. All rights reserved. </p>
                </div>
            </section>
        </div>
    )
}

export default Footer
