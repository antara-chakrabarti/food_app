import { Component } from 'react';

const benefits = [
    {
        icon: "🍽️",
        title: "Multi-Restaurant Variety",
        description: "Browse thousands of dishes from local favorites, cloud kitchens, and gourmet spots."
    },
    {
        icon: "🏷️",
        title: "Transparent Details",
        description: "See exact ratings, cost for two, dietary tags, and live hours before you order."
    },
    {
        icon: "🕒",
        title: "Fast & Reliable",
        description: "Enjoy easy search, secure checkout, and prompt delivery from your favorite kitchen."
    }
];

class WhatWeBringToTable extends Component {
    constructor(props) {
        super(props);
        console.log(props);
    }

    render() {
        return (
            <section className="benefits">
                <h2>{this.props.sectionMessage}</h2>
                <div className="benefit-cards">
                    {benefits.map(({ icon, title, description }) => (
                        <article className="benefit-card" key={title}>
                            <h3><span aria-hidden="true">{icon}</span>{title}</h3>
                            <p>{description}</p>
                        </article>
                    ))}
                </div>
            </section>
        );
    }
}

export default WhatWeBringToTable;