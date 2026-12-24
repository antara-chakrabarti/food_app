import OurStory from "./OurStory";
import WhatWeBringToTable from "./WhatWeBringToTable";
import { Link } from "react-router-dom";
import aboutUsFirst from "url:../assets/aboutUsFirst.png";

const About = () => {
    return (
        <main className="bg-[#fff7ec]">
            <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
                <div className="max-w-2xl">
                    <p className="mb-4 inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-bold tracking-[0.16em] text-orange-700">
                        YOUR NEIGHBORHOOD. YOUR FOOD.
                    </p>
                    <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                        Crafting delicious meals{" "}
                        <span className="text-orange-500">for you!</span>
                    </h1>
                    <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                        We bring your favourite local restaurants, kitchens, and daily
                        cravings together in one fast, easy-to-use place.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link
                            className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                            to="/"
                        >
                            Explore Restaurants <span aria-hidden="true">→</span>
                        </Link>
                        <Link
                            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-800 transition-colors hover:border-orange-400 hover:text-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                            to="/contact"
                        >
                            Become a Partner
                        </Link>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-xl">
                    <div
                        className="absolute -inset-3 rotate-2 rounded-3xl bg-orange-200/70"
                        aria-hidden="true"
                    />
                    <img
                        className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
                        src={aboutUsFirst}
                        alt="An assortment of fresh food including pizza, burger, salad, and fries"
                    />
                </div>
            </section>

            <div className="bg-white">
                <OurStory
                    sectionMessage="Our Story"
                    headingMessage="Good Food, Made Simple"
                    moto="Our platform started to make neighborhood dining and ordering frictionless. We offer diverse cuisines, transparent pricing, and instant menus across dozens of restaurant partners."
                />
                <WhatWeBringToTable sectionMessage="What We Bring to Your Table" />
            </div>
        </main>
    );
};

export default About;
