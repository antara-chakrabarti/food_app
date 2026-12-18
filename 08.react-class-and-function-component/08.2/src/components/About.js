import OurStory from "./OurStory";
import WhatWeBringToTable from "./WhatWeBringToTable";
import { Link } from "react-router-dom";
import aboutUsFirst from "url:../assets/aboutUsFirst.png";

const About = () => {
    return (
        <>
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-eyebrow">YOUR NEIGHBORHOOD. YOUR FOOD.</span>
                    <h1>
                        Crafting delicious meals <span>for you!</span>
                    </h1>
                    <p>
                        We bring your favourite local restaurants, kitchens, and daily
                        cravings together in one fast, easy-to-use place.
                    </p>
                    <div className="btn">
                        <Link to="/">
                            <button className="btn-primary">Explore Restaurants →</button>
                        </Link>
                        {/* <Link to="/partners"> */}
                        <button className="btn-secondary">Become a Partner</button>
                        {/* </Link> */}
                    </div>
                </div>

                <div className="hero-image">
                    <img
                        src={aboutUsFirst}
                        alt="Assortment of fresh food including pizza, burger, salad, and fries"
                    />
                </div>
            </section>
            <div className="about-content">
                <OurStory
                    sectionMessage="Our Story"
                    headingMessage="Good Food, Made Simple"
                    moto="Our platform started to make neighborhood dining and ordering frictionless. We offer diverse cuisines, transparent pricing, and instant menus across dozens of restaurant partners."
                />
                <WhatWeBringToTable sectionMessage="What We Bring to Your Table" />
            </div>
        </>
    );
};

export default About;
