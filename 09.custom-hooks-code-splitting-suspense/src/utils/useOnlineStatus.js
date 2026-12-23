import { useEffect, useState } from "react";

const useOnlineStatus = () => {
    const [onlineStatus, setOnlineStatus] = useState(true);
    useEffect(() => {
        window.addEventListener("online", () => {
            console.log("You are now connected to the network.");
            setOnlineStatus(true);
        });
        window.addEventListener("offline", () => {
            console.log("You are now disconnected from the network.");
            setOnlineStatus(false);
        });
    }, []);
    return onlineStatus;
};
export default useOnlineStatus;
