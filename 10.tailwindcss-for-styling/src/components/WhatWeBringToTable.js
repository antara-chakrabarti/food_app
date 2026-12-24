import { Component } from "react";

const benefits = [
    {
        icon: "🍽️",
        title: "Multi-Restaurant Variety",
        description:
            "Browse thousands of dishes from local favorites, cloud kitchens, and gourmet spots.",
    },
    {
        icon: "🏷️",
        title: "Transparent Details",
        description:
            "See exact ratings, cost for two, dietary tags, and live hours before you order.",
    },
    {
        icon: "🕒",
        title: "Fast & Reliable",
        description:
            "Enjoy easy search, secure checkout, and prompt delivery from your favorite kitchen.",
    },
];

class WhatWeBringToTable extends Component {
    render() {
        return (
            <section className="mx-auto max-w-7xl border-t border-slate-100 px-4 py-14 sm:px-6 lg:py-20">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-600">
                    Why choose us
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    {this.props.sectionMessage}
                </h2>
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    {benefits.map(({ icon, title, description }) => (
                        <article
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                            key={title}
                        >
                            <span
                                className="grid h-12 w-12 place-items-center rounded-xl bg-orange-100 text-2xl"
                                aria-hidden="true"
                            >
                                {icon}
                            </span>
                            <h3 className="mt-5 text-lg font-bold text-slate-900">
                                {title}
                            </h3>
                            <p className="mt-2 leading-7 text-slate-600">{description}</p>
                        </article>
                    ))}
                </div>
            </section>
        );
    }
}

export default WhatWeBringToTable;
