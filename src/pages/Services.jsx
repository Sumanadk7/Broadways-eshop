import React from 'react'
import { FaMoneyBillWaveAlt } from "react-icons/fa";
import { FaTruckFront } from "react-icons/fa6";
import { FaHeadset } from "react-icons/fa";
import { FaUndo } from "react-icons/fa";
import { FaLock } from "react-icons/fa6";

function Services() {
     const services = [
    {
      icon: <FaTruckFront/>,
      title: 'Fast & Reliable Delivery',
      desc: 'We deliver across Nepal within 2–5 business days.',
    },
    {
      icon: <FaUndo />,
      title: 'Easy Returns',
      desc: '7-day return policy on eligible products.',
    },
    {
      icon: <FaLock />,
      title: 'Secure Checkout',
      desc: 'SSL-encrypted payments with trusted gateways.',
    },
    {
      icon: <FaHeadset />,
      title: '24/7 Customer Support',
      desc: 'Need help? Our support team is always ready.',
    },
    {
      icon: <FaMoneyBillWaveAlt />,
      title: 'Cash on Delivery',
      desc: 'Pay at your doorstep — simple and safe.',
    },
  ];
  return (
    <div>
      <div className="container text-black mt-4">
        <h3>Our Services</h3>
        {services.map((a)=>(
            <div className="ser">
                <div className="icon text-danger">{a.icon}</div>
                <h6>{a.title}</h6>
                <p>{a.desc}</p>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Services
