import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-wrapper">
            <div className="about-container">
                <div className="about-text-block">
                    <h2 className="about-heading">
                        We were born to upgrade | maintain | and protect your 4X4
                    </h2>

                    <p className="about-paragraph">
                        As a trusted local business, we specialize in more than just off-road and 4x4 repairs.
                        Located in a convenient area, we proudly serve customers across the region with
                    </p>
                </div>

                <div className="about-highlight-block">
                    <h3 className="highlight-heading">
                        One-stop Auto Body Shop
                    </h3>
                    <p className="highlight-paragraph">
                        At 4X4 Automotive Service, the quality of our work speaks for itself—whether it’s full-scale repairs,
                        restoring damaged vehicles, or maintaining the highest standards of service that our customers rely on every day.

                    </p>
                    <p className="highlight-paragraph-small">
                        We are your one-stop auto body shop, conveniently located at
                        179, 10 Vijaya Kumarathunga Mawatha, Colombo 00500.
                    </p>
                </div>
            </div>
            <p className="about-paragraph">
                reliable, high-quality service. Our facility is equipped with two alignment bays, tire mounting services,
                Road Force Balancing, and a complete service center to handle all your automotive needs.

                At 4X4 Automotive Service, we cater to Trucks, SUVs, 4x4s, RVs, off-road vehicles, as well as regular everyday vehicles
                with expert automotive repair, fleet maintenance, and suspension upgrades. We specialize in RV suspension upgrades, flat
                tow systems, and a wide range of RV services designed to enhance handling, safety, and overall performance on the road.

                No matter what you drive or where you’re coming from, our experienced team provides honest advice, competitive pricing,
                and exceptional customer service. From work trucks to daily-use vehicles to weekend off-roaders, we’re here to keep your
                ride performing at its best for every journey ahead.

            </p>

        </div>
    );
}

export default About;