import LiveStatistics from "./LiveStatistics";

const OurStory = ({ sectionMessage, headingMessage, moto }) => {
    return (
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20">
            <div className="max-w-xl">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-orange-600">
                    {sectionMessage}
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    {headingMessage}
                </h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">{moto}</p>
            </div>
            <LiveStatistics />
        </section>
    );
};

export default OurStory;
