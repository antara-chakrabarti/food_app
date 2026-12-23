import {Component} from "react";

class LiveStatistics extends Component {
    constructor(props){
        super(props)

        this.state = {
            ordersDelivered: 1248
        }

        this.timer = null;
        console.log("LiveStatistics - Constructor")
    }

    componentDidMount(){
        console.log("LiveStatistics - Component Did Mount")
        this.timer = setInterval(() => {
            this.setState((prevState) => ({
                ordersDelivered: prevState.ordersDelivered + 5
            }))
        }, 3000)
    }

    componentDidUpdate(prevProps, prevState){
        if(prevState.ordersDelivered !== this.state.ordersDelivered){
            console.log("LiveStatistics - Component Did Update")
            console.log("Previous Orders Count: ", prevState.ordersDelivered)
            console.log("Current Orders Count: ", this.state.ordersDelivered)
        }
    }

    componentWillUnmount(){
        console.log("LiveStatistics - Component Will Unmount")
        clearInterval(this.timer)
    }

    render() {
        console.log("LiveStatistics - Render")
        return (
            <div className="ourStory-card-container">
                <div className="partner-kitchen">
                    <span className="partner-kitchen-icon">👨‍🍳</span>
                    <h2>500+</h2>
                    <h3>Partner Kitchens</h3>
                    <p>Diverse local culinary spots</p>
                </div>
                <div className="neighbourhoods">
                    <span className="neighbourhoods-icon">📍</span>
                    <h2>50+</h2>
                    <h3>Neighborhoods</h3>
                    <p>Serving your community daily</p>
                </div>
                <div className="statistics-card">
                    <span className="statistics-icon">
                        🛵
                    </span>

                    <h2>
                        {this.state.ordersDelivered.toLocaleString("en-IN")}
                    </h2>

                    <h3>Orders Delivered Today</h3>

                    <div className="live-status">
                        LIVE · Updating in real time
                    </div>
                </div>
                <div className="rating-card">
                    <span className="rating-icon">
                        ⭐
                    </span>
                    <h2>4.8</h2>
                    <h3>Customer Rating</h3>
                    <p>Based on customer reviews</p>
                </div>

                {/* <h3>Live Statistics</h3>
                <p>Orders Delivered: {this.state.ordersDelivered}</p> */}
            </div>
        )
    }
}

export default LiveStatistics;