import LiveStatistics from "./LiveStatistics";

const OurStory = ({ 
    sectionMessage, 
    headingMessage, 
    moto 
}) => {
    return (
        <div className="brand-overview">
            <div className="brand-details">
                <h2>{sectionMessage}</h2>
                <h3>{headingMessage}</h3>
                <p>{moto}</p>
            </div>

            {/* <div className="brand-visual">
                <div className="food-pattern" aria-hidden="true">
                    <span>🌮</span>
                    <span>🍔</span>
                    <span>🥗</span>
                    <span>🍕</span>
                    <span>🍜</span>
                    <span>🥪</span>
                    <span>🍝</span>
                    <span>🍛</span>
                    <span>🥙</span>
                    <span>🍱</span>
                    <span>🥑</span>
                    <span>🍲</span>
                </div>
                <p>500+ Partner Kitchens <span>·</span> 50+ Neighborhoods <span>·</span> Live Order Tracking</p>
            </div> */}
            <LiveStatistics />
        </div>
    );
};

export default OurStory;