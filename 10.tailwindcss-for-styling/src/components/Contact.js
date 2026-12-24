import { useState } from "react";

const contactTopics = [
    {
        icon: "🛵",
        title: "Order support",
        description: "Questions about an order, delivery, or your account.",
    },
    {
        icon: "🍽️",
        title: "Restaurant partnerships",
        description: "Interested in bringing your restaurant to our platform?",
    },
    {
        icon: "💬",
        title: "Feedback",
        description: "Share an idea or tell us how we can make things better.",
    },
];

const Contact = () => {
    const [submissionNotice, setSubmissionNotice] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmissionNotice(
            "Your message has not been sent. This contact form needs an email service or backend connection."
        );
    };

    return (
        <main className="min-h-[calc(100vh-4.5rem)] bg-slate-50">
            <section className="bg-[#fff7ec]">
                <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 sm:py-16">
                    <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-600">
                        We’re here to help
                    </p>
                    <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                        Contact us
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                        Need help with an order, want to partner with us, or just have
                        feedback? Choose a topic or send us a message.
                    </p>
                </div>
            </section>

            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:py-14">
                <section aria-labelledby="contact-topics-heading">
                    <h2
                        className="text-2xl font-bold tracking-tight text-slate-900"
                        id="contact-topics-heading"
                    >
                        How can we help?
                    </h2>
                    <div className="mt-5 grid gap-4">
                        {contactTopics.map(({ icon, title, description }) => (
                            <article
                                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                                key={title}
                            >
                                <span
                                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-100 text-2xl"
                                    aria-hidden="true"
                                >
                                    {icon}
                                </span>
                                <div>
                                    <h3 className="font-bold text-slate-900">{title}</h3>
                                    <p className="mt-1 text-sm leading-6 text-slate-600">
                                        {description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                    <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                        This is a demo contact page. Messages are not delivered until a
                        backend or email service is connected.
                    </p>
                </section>

                <section
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
                    aria-labelledby="contact-form-heading"
                >
                    <h2
                        className="text-2xl font-bold tracking-tight text-slate-900"
                        id="contact-form-heading"
                    >
                        Send us a message
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                        Fill in the form and we’ll be ready to connect it to a message
                        service.
                    </p>

                    <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                    htmlFor="contact-name"
                                >
                                    Name
                                </label>
                                <input
                                    className="w-full rounded-lg border border-slate-300 px-3 py-3 text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100"
                                    id="contact-name"
                                    name="name"
                                    autoComplete="name"
                                    placeholder="Your name"
                                    required
                                />
                            </div>
                            <div>
                                <label
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                    htmlFor="contact-email"
                                >
                                    Email
                                </label>
                                <input
                                    className="w-full rounded-lg border border-slate-300 px-3 py-3 text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100"
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                className="mb-2 block text-sm font-semibold text-slate-700"
                                htmlFor="contact-topic"
                            >
                                What can we help with?
                            </label>
                            <select
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100"
                                id="contact-topic"
                                name="topic"
                                defaultValue=""
                                required
                            >
                                <option value="" disabled>
                                    Select a topic
                                </option>
                                <option>Order support</option>
                                <option>Restaurant partnership</option>
                                <option>Feedback</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div>
                            <label
                                className="mb-2 block text-sm font-semibold text-slate-700"
                                htmlFor="contact-message"
                            >
                                Message
                            </label>
                            <textarea
                                className="min-h-36 w-full resize-y rounded-lg border border-slate-300 px-3 py-3 text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100"
                                id="contact-message"
                                name="message"
                                placeholder="Tell us a little more..."
                                required
                                rows={5}
                            />
                        </div>

                        <button
                            className="w-full rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:w-auto"
                            type="submit"
                        >
                            Send message
                        </button>
                        {submissionNotice && (
                            <p
                                className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900"
                                role="alert"
                            >
                                {submissionNotice}
                            </p>
                        )}
                    </form>
                </section>
            </div>
        </main>
    );
};

export default Contact;
