import React from 'react';
import {
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaClock
} from 'react-icons/fa';
import '../App.css';

import logo from '../Assets/Automotive.png';
import fb from '../Assets/fb.png';
import ins from '../Assets/instagram.png';
import yelp from '../Assets/yelp.png';
import whs from '../Assets/whatsapp.png';
import google from '../Assets/google.png';

const Footer = () => {
    return (
        <div className="footer">
            <div className="footer-top">
                <div className="footer-brand">
                    <img src={logo} alt="Autofiix Logo" className="logo-img" />

                    <p className="footer-description">
                        At 4X4 Automotive Services, we’re passionate about off-road vehicles and take pride in delivering expert repairs, maintenance, and custom upgrades to keep your 4X4 adventure ready.
                    </p>

                    <div className="footer-contact">
                        <div className="footer-item">
                            <div className="icon-circle">
                                <FaPhoneAlt className="icon" />
                            </div>
                            <div>
                                <p className="help-text">Need Help ?</p>
                                <p className="phone-number">(+94) 71 234 1777 - (Mobile)</p>
                            </div>
                        </div>

                        <div className="footer-item">
                            <FaMapMarkerAlt className="icon" />
                            <p>179, 10 Vijaya Kumarathunga Mawatha, Colombo 00500</p>
                        </div>

                        <div className="footer-item">
                            <FaClock className="icon" />
                            <p>Monday - Friday | 9:00 AM - 5:30 PM</p>
                        </div>
                    </div>
                </div>

                <div className="footer-right-content">
                    <div className="footer-subscribe-area">
                        <h3>GET LATEST UPDATES AND OFFERS</h3>
                        <div className="subscribe-form">
                            <input type="email" placeholder="YOUR EMAIL ADDRESS" />
                            <button>SUBSCRIBE →</button>
                        </div>
                    </div>

                    <div className="footer-links">
                        <div>
                            <h4>OUR SERVICES</h4>
                            <ul>
                                <li>Repair</li>
                                <li>Maintenance</li>
                                <li>Diagnostic</li>
                                <li>Oil Change</li>
                                <li>Brake Repair Service</li>
                            </ul>
                        </div>
                        <div>
                            <h4>ABOUT US</h4>
                            <ul>
                                <li>About Company</li>
                                <li>Our Gallery</li>
                                <li>From Blog</li>
                                <li>FAQs</li>
                                <li>Contact</li>
                            </ul>
                        </div>
                        <div>
                            <h4>QUICK LINKS</h4>
                            <ul>
                                <li>Partners</li>
                                <li>Careers</li>
                                <li>Customer Feedback</li>
                                <li>Privacy Policy</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div> <hr className="bottom-hr" />

            <div className="footer-bottom">
                <p className="copyright">
                    © 2025 4X4 Automotive Service |
                    <span className="highlight"> MEDIA BY AETHRIX SOFTWARE</span>
                </p>

                <div className="social-icons">
                    <img src={fb} alt="Facebook" />
                    <img src={yelp} alt="Yelp" />
                    <img src={ins} alt="Instagram" />
                    <img src={whs} alt="Whatsapp" />
                    <img src={google} alt="Google" />
                </div>
            </div>

        </div >
    );
};

export default Footer;