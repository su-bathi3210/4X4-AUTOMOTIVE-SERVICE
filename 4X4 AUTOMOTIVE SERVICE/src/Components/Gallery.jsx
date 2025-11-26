import React from 'react';
import '../App.css';

import Img1 from '../Assets/Gallery/1.png';
import Img2 from '../Assets/Gallery/2.png';
import Img3 from '../Assets/Gallery/3.png';
import Img4 from '../Assets/Gallery/4.png';
import Img5 from '../Assets/Gallery/5.png';
import Img6 from '../Assets/Gallery/6.png';
import Img7 from '../Assets/Gallery/7.png';
import Img8 from '../Assets/Gallery/8.png';
import Img9 from '../Assets/Gallery/9.png';
import Img10 from '../Assets/Gallery/10.png';
import Img11 from '../Assets/Gallery/11.png';
import Img12 from '../Assets/Gallery/12.png';
import Img13 from '../Assets/Gallery/13.png';
import Img14 from '../Assets/Gallery/14.png';
import Img15 from '../Assets/Gallery/15.png';
import Img16 from '../Assets/Gallery/16.png';
import Img17 from '../Assets/Gallery/17.png';
import Img18 from '../Assets/Gallery/18.png';
import Img19 from '../Assets/Gallery/19.png';
import Img20 from '../Assets/Gallery/20.png';


const images = [
    Img1, Img2, Img3, Img4, Img5, Img6, Img7, Img8, Img9, Img10, Img11, Img12, Img13,

    Img14, Img15, Img16, Img17, Img18, Img19, Img20
];

const Gallery = () => {
    return (
        <div className="gallery-section">
            <h1 className="gallery-title">4x4 Automotive Service Gallery</h1>
            <p className="gallery-tagline">
                Fully Trained Auto Mechanics | Over 20+ Years of Experience | Since 2002
            </p>

            <p className="gallery-location">
                179, 10 Vijaya Kumarathunga Mawatha, Colombo 00500
            </p>

            <div className="gallery-grid">
                {images.map((img, index) => (
                    <div key={index} className="gallery-item">
                        <img src={img} alt={`Gallery ${index + 1}`} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Gallery;
