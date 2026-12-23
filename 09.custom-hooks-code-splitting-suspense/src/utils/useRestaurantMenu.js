import { useEffect, useState } from "react";
import { MENU_API } from "./constants";

const useRestaurantMenu = (resId) => {

    const [resMenu, setResMenu] = useState(null);
    useEffect(() => {
        fetchMenu();
    }, [resId]);

    // Fetch restaurant menu data
    const fetchMenu = async () => {
        try {
            const response = await fetch(MENU_API + resId);
            const json = await response.json();

            setResMenu(json?.data);

        } catch (error) {
            console.error("Failed to fetch restaurant menu:", error);
        }
    };

    console.log("AAAA - resMenu", resMenu);
    return resMenu;
}

export default useRestaurantMenu;
