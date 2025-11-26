import { useEffect, useState } from 'react';
import './Section.css';

import Heading from '../Assets/Heading.png';
import Heading1 from '../Assets/Heading1.png';
import Heading2 from '../Assets/Heading2.png';
import Heading3 from '../Assets/Heading3.png';
import Heading4 from '../Assets/Heading4.png';

import Img6 from '../Assets/Gallery/6.png';
import Img7 from '../Assets/Gallery/7.png';
import Img8 from '../Assets/Gallery/8.png';
import Img9 from '../Assets/Gallery/9.png';

import Service from '../Assets/service.png';
import Service1 from '../Assets/service1.png';
import Service2 from '../Assets/service2.png';
import Service3 from '../Assets/service3.png';
import Service4 from '../Assets/service4.png';
import Service5 from '../Assets/service5.png';
import Service6 from '../Assets/service6.png';
import Service7 from '../Assets/service7.png';


const servicesData = [
    {
        title: "OFF-ROAD CUSTOMIZATION",
        description: "Transform your vehicle into a true off-road machine. We offer suspension upgrades, custom lighting, and more to make sure you're ready for the toughest trails.",
        imageTag: Service
    },
    {
        title: "AUTOMOTIVE REPAIR AND MAINTENANCE",
        description: "Keep your vehicle in top condition with our comprehensive repair and maintenance services. From oil changes to engine repairs, we've got you covered.",
        imageTag: Service1
    },
    {
        title: "RV SERVICE",
        description: "Ensure your RV is road-ready with our specialized maintenance services. We handle everything from oil changes to suspension upgrades.",
        imageTag: Service2
    },
    {
        title: "WHEELS AND TIRES",
        description: "Upgrade your ride with the best wheels and tires on the market. We offer a variety of options to suit your needs and driving style.",
        imageTag: Service3
    },
    {
        title: "CUSTOM BUILDS",
        description: "Want something unique? From overlanding rigs to extreme 4x4 builds, we’ll make your dream vehicle a reality.",
        imageTag: Service4
    },
    {
        title: "Lighting",
        description: "Enhance your visibility and style with our top-tier lighting solutions. We offer installation for LED light bars, spotlights, and more.",
        imageTag: Service5
    },
    {
        title: "Accessories",
        description: "Customize your vehicle with a range of accessories designed to improve functionality and aesthetics. From roof racks to bumpers, we have it all.",
        imageTag: Service6
    },
    {
        title: "Towing & Recovery",
        description: "Be prepared for any situation with our towing and recovery services. We install winches, tow bars, and other essential equipment.",
        imageTag: Service7
    }
];

const chooseUsData = [
    {
        number: '01',
        title: 'QUALITY SERVICE',
        description: 'We pride ourselves on delivering exceptional service from start to finish. Our dedicated team ensures every interaction is positive, providing expert advice and personalized care.'
    },
    {
        number: '02',
        title: 'PREMIUM PRODUCTS',
        description: 'We source our products from leading manufacturers to ensure you receive only the best. Our commitment to quality ensures reliable performance under the toughest conditions.'
    },
    {
        number: '03',
        title: 'EXPERT GUIDANCE',
        description: 'Our team of offroad enthusiasts offers expert advice and support, helping you make informed decisions tailored to your needs. Whether you’re a novice or an experienced offroader, we’re here to assist.'
    },
    {
        number: '04',
        title: 'CUSTOMER SATISFACTION',
        description: 'We are committed to exceptional customer service and ensuring your satisfaction with every service. Our dedicated team is always ready to assist with any questions or concerns, making your experience with us seamless and enjoyable.'
    },
];

const CARDS_PER_PAGE = 4;
const TOTAL_PAGES = Math.ceil(servicesData.length / CARDS_PER_PAGE);

const Section = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        if (currentIndex < TOTAL_PAGES - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const start = currentIndex * CARDS_PER_PAGE;
    const visibleCards = servicesData.slice(start, start + CARDS_PER_PAGE);

    const sliderImages = [Heading1, Heading2, Heading3];
    const [chooseIndex, setChooseIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setChooseIndex(prev =>
                prev === sliderImages.length - 1 ? 0 : prev + 1
            );
        }, 5000);

        return () => clearInterval(timer);
    }, []);



    return (
        <section className="promo-section">
            <div className="hero-container">
                <img src={Heading} alt="Offroad Automotive Service" className="banner-image" />
                <div className="gradient-overlay"></div>
                <div className="hero-text">
                    <h1>OFFROAD 4X4 AND COMPLETE AUTOMOTIVE REPAIR—ALL UNDER ONE ROOF IN COLOMBO, SL</h1>
                    <p>At 4X4 Automotive Service, we bring decades of expertise to every job, ensuring your vehicle is ready for any adventure.</p>
                    <button className="cta-button">Our Services</button>
                </div>
            </div>


            <div className="bottom-content">
                <h2>OFFROAD PERFORMANCE AND CUSTOMIZATION</h2>
                <p className="subtext">
                    Whether you’re looking to enhance your vehicle’s performance or add a personal touch, 4×4 Automotive Service has the
                    parts, skills, and experience to bring your vision to life. Our premium performance upgrades including exhaust systems,
                    air intakes, suspension kits, and engine enhancements are engineered to maximize power, efficiency, and durability,
                    giving you the confidence to tackle any terrain.

                    From off-road tuning to everyday drivability improvements, we provide trusted solutions backed by over two decades
                    of expertise. We work closely with every customer to recommend the right upgrades, ensuring your vehicle performs
                    exactly the way you want stronger, smoother, and ready for the next adventure.
                </p>
            </div>


            <div className="services-section">
                <div className="services-header">
                    <h2>OUR SERVICES</h2>
                    <div className="navigation-arrows">
                        <button
                            className={`arrow-left ${currentIndex === 0 ? 'disabled' : ''}`}
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                        >
                            {'<'}
                        </button>
                        <button
                            className={`arrow-right ${currentIndex === TOTAL_PAGES - 1 ? 'disabled' : ''}`}
                            onClick={handleNext}
                            disabled={currentIndex === TOTAL_PAGES - 1}
                        >
                            {'>'}
                        </button>
                    </div>
                </div>


                <div className="service-cards-container">
                    {visibleCards.map((service, index) => (
                        <div key={index} className="service-card">
                            <img
                                src={service.imageTag}
                                alt={service.title}
                                className="service-image"
                            />
                            <div className="service-card-content">
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>


            <div className="why-choose-us-section">
                <div className="why-choose-us-header">
                    <h2>WHY CHOOSE DIRECT OFFROAD ?</h2>
                </div>

                <div className="why-choose-us-content">
                    <img src={sliderImages[chooseIndex]} className="choose-us-image" />

                    <div className="reasons-grid">
                        {chooseUsData.map((item, index) => (
                            <div key={index} className={`reason-card ${item.title === 'CUSTOMER SATISFACTION' ? 'highlighted-card' : ''}`}>
                                <div className="reason-content">
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                                <div className="reason-number">{item.number}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="offroad-customization-wrapper">
                <div className="customization-left">
                    <img src={Heading4} alt="Offroad Vehicle" className="customization-img" />
                </div>
                <div className="customization-right">
                    <h1 className="customization-title">
                        EXPERT OFFROAD <br /> CUSTOMIZATION & AUTO SERVICE <br />IN COLOMBO</h1>
                    <p className="customization-text">
                        As a second-generation family-owned business, we take pride in our longstanding reputation
                        for quality and customer service in Bakersfield and the surrounding areas. We understand the unique needs
                        of local drivers and offroad enthusiasts — from offroad customization to routine maintenance, our experienced
                        team handles it all. We're passionate about offroading and committed to providing top-notch service to every customer.
                    </p>
                    <button className="customization-btn">Learn More</button>
                </div>
            </div>


            <div className="reviews-section">
                <h2 className="reviews-title">WHAT OUR CUSTOMERS SAY</h2>
                <div className="review-tabs">
                    <span className="active">All Reviews ⭐ 4.7</span>
                    <span>Facebook ⭐ 5.0</span>
                    <span>Google ⭐ 4.6</span>
                </div>
                <div className="review-cards">
                    <div className="review-card">
                        <h3>★ ★ ★ ★ ★</h3>
                        <p>5 star experience.</p>
                        <span className="review-user">martin madson • 4 days ago</span>
                    </div>
                    <div className="review-card">
                        <h3>★ ★ ★ ★ ★</h3>
                        <p>
                            The staff is very friendly and very knowledgeable. Job was done on
                            time and prices were affordable.
                        </p>
                        <span className="review-user">Sherman Garrett • 4 days ago</span>
                    </div>
                    <div className="review-card">
                        <h3>★ ★ ★ ★ ★</h3>
                        <p>
                            These guys are awesome! They rebuilt a set of shocks for my Tacoma.
                            Fast service and great pricing.
                        </p>
                        <span className="review-user">J Hutson • 10 days ago</span>
                    </div>
                    <div className="review-card">
                        <h3>★ ★ ★ ★ </h3>
                        <p>
                            These guys are great. They checked my motorhome and explained what
                            we needed clearly. Highly recommend.
                        </p>
                        <span className="review-user">Jeannine Waits • 11 days ago</span>
                    </div>
                </div>
            </div>


            <div className="direct-offroad-family-section">
                <div className="cta-box">
                    <h2 className="cta-heading">JOIN THE DIRECT OFFROAD FAMILY</h2>

                    <p className="cta-subtext">
                        Ready to take your offroad adventures to the next level? Explore our extensive
                        range of services and start customizing your vehicle today.
                    </p>

                    <div className="cta-buttons">
                        <button className="cta-button-yellow">Explore Our Services</button>
                        <button className="cta-button-white">Contact Us</button>
                    </div>
                </div>
            </div>

            <div className="auto-wrapper">
                <img src={Img6} className="auto-img" alt="Gallery 1" />
                <img src={Img7} className="auto-img" alt="Gallery 2" />
                <img src={Img8} className="auto-img" alt="Gallery 3" />
                <img src={Img9} className="auto-img" alt="Gallery 4" />
            </div>

        </section >
    );
};

export default Section;
