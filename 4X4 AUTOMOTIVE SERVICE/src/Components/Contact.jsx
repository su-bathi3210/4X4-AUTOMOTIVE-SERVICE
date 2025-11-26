import React from "react";
import {
    FaMapMarkerAlt,
    FaEnvelope,
    FaPhoneAlt
} from "react-icons/fa";
import '../App.css';

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="contact-container">
                <div className="contact-info">
                    <h2>
                        LET’S TALK—CONTACT DIRECT OFFROAD IN 4X4 AUTOMOTIVE, SL
                    </h2>
                    <p>
                        Welcome to Direct Offroad, a family-owned, 2nd Generation Offroad & 4×4
                        Repair Shop proudly serving Bakersfield and Kern County. Conveniently
                        located just west of the 99 freeway on Rosedale Hwy, we offer comprehensive
                        automotive services and upgrades for trucks, 4×4s, Jeeps, and more.
                    </p>

                    <p>
                        Our facility is the largest in town, featuring:
                    </p>
                    <ul>
                        <li>A Full Service Center & Installation Facility</li>
                        <li>Two State-of-the-Art Alignment Bays</li>
                        <li>Tire Mounting & Road Force Balancing</li>
                    </ul>

                    <p>
                        While we specialize in trucks, 4×4s, and Jeeps, we also provide service
                        for RVs and UTVs when needed. With competitive pricing and top-tier customer
                        service, our experienced team is here to help outfit your vehicle for both
                        everyday driving and off-road adventures.
                    </p>
                </div>

                <div className="contact-form">
                    <form>
                        <input type="text" placeholder="Full name " required />
                        <div className="form-row">
                            <input type="email" placeholder="Email " required />
                            <input type="text" placeholder="Phone " required />
                        </div>
                        <div className="form-row">
                            <input type="text" placeholder="Preferred Appointment Date" />
                            <input type="text" placeholder="Preferred Appointment Time" />
                        </div>
                        <textarea placeholder="How can we help you? " required></textarea>

                        <label className="attachment-label">Attachment</label>
                        <div className="file-upload">
                            <label htmlFor="file-upload" className="file-drop">
                                Choose file or drop here
                            </label>
                            <input id="file-upload" type="file" hidden />
                        </div>

                        <p className="note">
                            Please note that the date and time you requested may not be available.
                            We will contact you to confirm your actual appointment details.
                        </p>

                        <button type="submit" className="submit-btn">
                            Schedule Your Free Appointment
                        </button>
                    </form>
                </div>
            </div>

            <div className="contact-bottom-two-col">
                <div className="contact-map">
                    <iframe
                        title="4x4 Automotive Service Sri Lanka"
                        src="https://www.google.com/maps?q=179,+10+Vijaya+Kumarathunga+Mawatha,+Colombo+00500,+Sri+Lanka&output=embed"
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>
                </div>

                <div className="contact-details-right">
                    <h2>READY TO UPGRADE YOUR RIDE ?</h2>
                    <p>Contact us today to schedule your service or installation!</p>

                    <div className="contact-details">
                        <div className="contact-item">
                            <FaMapMarkerAlt className="contact-icon" />
                            <div>
                                <h4>OUR LOCATION</h4>
                                <p>179, 10 Vijaya Kumarathunga Mawatha, Colombo 00500</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <FaEnvelope className="contact-icon" />
                            <div>
                                <h4>EMAIL</h4>
                                <p>4x4automotiveservice@gmail.com</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <FaPhoneAlt className="contact-icon" />
                            <div>
                                <h4>PHONE NUMBER</h4>
                                <p>(011) 282 2799 - (Work) </p>
                                <p>(+94) 71 234 1777 - (Mobile) </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;