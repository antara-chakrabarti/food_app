import { Component } from "react";

class LiveStatistics extends Component {
    constructor(props) {
        super(props);

        this.state = {
            ordersDelivered: 1248,
        };
        this.timer = null;
    }

    componentDidMount() {
        this.timer = setInterval(() => {
            this.setState((prevState) => ({
                ordersDelivered: prevState.ordersDelivered + 5,
            }));
        }, 3000);
    }

    componentWillUnmount() {
        clearInterval(this.timer);
    }

    render() {
        return (
            <div
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                role="group"
                aria-label="Our service statistics"
            >
                <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-100 text-2xl" aria-hidden="true">
                        👨‍🍳
                    </span>
                    <h3 className="mt-4 text-3xl font-extrabold text-slate-900">500+</h3>
                    <p className="mt-1 font-semibold text-slate-800">Partner Kitchens</p>
                    <p className="mt-1 text-sm text-slate-500">Diverse local culinary spots</p>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-100 text-2xl" aria-hidden="true">
                        📍
                    </span>
                    <h3 className="mt-4 text-3xl font-extrabold text-slate-900">50+</h3>
                    <p className="mt-1 font-semibold text-slate-800">Neighborhoods</p>
                    <p className="mt-1 text-sm text-slate-500">Serving your community daily</p>
                </article>

                <article className="rounded-2xl border border-orange-200 bg-orange-50 p-5 shadow-sm">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-2xl" aria-hidden="true">
                        🛵
                    </span>
                    <h3 className="mt-4 text-3xl font-extrabold text-slate-900">
                        {this.state.ordersDelivered.toLocaleString("en-IN")}
                    </h3>
                    <p className="mt-1 font-semibold text-slate-800">Orders Delivered Today</p>
                    <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-green-700">
                        <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
                        Live · Updating in real time
                    </p>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-100 text-2xl" aria-hidden="true">
                        ⭐
                    </span>
                    <h3 className="mt-4 text-3xl font-extrabold text-slate-900">4.8</h3>
                    <p className="mt-1 font-semibold text-slate-800">Customer Rating</p>
                    <p className="mt-1 text-sm text-slate-500">Based on customer reviews</p>
                </article>
            </div>
        );
    }
}

export default LiveStatistics;
