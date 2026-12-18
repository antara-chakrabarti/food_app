import OurStory from './OurStory';
import WhatWeBringToTable from './WhatWeBringToTable';

const About = () => {
    return (
        <div>
            <div className="hero">
                <h1>Crafting delicious meals for you!!</h1>
                <p>We bring your favourite local restaurants, kitchens, and daily cravings together in one fast, easy-to-use place.</p>
                <span className='btn'>
                    <button>Explore Restaurants</button>
                    <button>Become a Partner</button>
                </span>
            </div>
            <div className="about-content">
                <OurStory
                    sectionMessage="Our Story"
                    headingMessage="Good Food, Made Simple"
                    moto="Our platform started to make neighborhood dining and ordering frictionless. We offer diverse cuisines, transparent pricing, and instant menus across dozens of restaurant partners."
                />
                <WhatWeBringToTable
                    sectionMessage="What We Bring to Your Table"
                />
            </div>
            
        </div>
    )
}

export default About;