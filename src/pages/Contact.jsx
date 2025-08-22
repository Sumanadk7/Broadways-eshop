import React from 'react'
import './Contact.css'

function Contact() {
    return (
        <div className='mt-4 text-black'>
            <div className="container">
                <h3 className='text-center'>Contact us</h3>
                <div className="fform">
                    <form action="">
                        <input className='form' type="email" name="email" id="email" placeholder='Enter your Email' required /> <br /><br />
                        <input className='form' type="password" name="password" id="password" placeholder='Enter your password' required /> <br /><br />
                        <textarea className='form' name="sub" id="sub" placeholder='Subject' cols={23}></textarea> <br /><br />
                        <textarea className='form' name="mess" id="mess" placeholder='Enter your Message' cols={23}></textarea>
                        <br /><br />
                        <button className='btn1'>Submit</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Contact
