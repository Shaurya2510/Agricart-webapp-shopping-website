import React from 'react';
import './ContactUs.css';

function ContactUs() {
    return (
        <div className="contactus">
            <h1>Contact Us</h1>
            <div className="container">
                <div className="contact">
                    <img src="/images/image.jpeg" alt="Shaurya Pandey" />
                    <h2>Shaurya Pandey</h2>
                    <p>Email: pandeyshaurya2004@gmail.com</p>
                    <p>Phone: 6395757200</p>

                </div>


            </div>
            <div className="aboutus">
                <h1>About Me</h1>
                <p>
                    I am an  enthusiastic developer pursuing a Bachelor's degree in Information Technology from Manipal Institute of Technology.
                </p>
            </div>
        </div>
    );
}

export default ContactUs;
