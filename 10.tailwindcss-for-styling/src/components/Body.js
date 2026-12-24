import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import RestaurantCard from "./RestaurantCard";
import { RESTAURANT_LIST_API } from "../utils/constants";
import { resList } from "../utils/mockData";
import useOnlineStatus from "../utils/useOnlineStatus";

const Body = () => {
    const [restaurants, setRestaurants] = useState(resList);
    const [searchText, setSearchText] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [showTopRated, setShowTopRated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const onlineStatus = useOnlineStatus();

    useEffect(() => {
        const controller = new AbortController(); // https://www.linkedin.com/feed/update/activity:7429525116658782208

        const fetchRestaurants = async () => {
            try {
                const response = await fetch(RESTAURANT_LIST_API, {
                    signal: controller.signal,
                });
                if (!response.ok) {
                    throw new Error(`Restaurant request failed (${response.status}).`);
                }

                const json = await response.json();
                const liveRestaurants = (json?.data?.cards ?? []).flatMap(
                    (card) =>
                        card?.card?.card?.gridElements?.infoWithStyle?.restaurants ?? []
                ).filter(
                    (restaurant) =>
                        restaurant?.info?.id != null &&
                        typeof restaurant.info.name === "string"
                );
                const uniqueRestaurants = [
                    ...new Map(
                        liveRestaurants.map((restaurant) => [
                            String(restaurant.info.id),
                            restaurant,
                        ])
                    ).values(),
                ];

                if (uniqueRestaurants.length === 0) {
                    throw new Error("The restaurant service returned no listings.");
                }

                setRestaurants(uniqueRestaurants);
                setLoadError("");
            } catch (error) {
                if (error.name === "AbortError") return;
                setLoadError(
                    onlineStatus
                        ? "Live listings could not be loaded. Showing sample restaurants."
                        : "You are offline. Showing sample restaurants."
                );
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchRestaurants();
        return () => controller.abort();
    }, [onlineStatus]);

    const visibleRestaurants = restaurants.filter((restaurant) => {
        const matchesSearch = restaurant.info.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        const matchesRating = !showTopRated || restaurant.info.avgRating > 4;
        return matchesSearch && matchesRating;
    });

    return (
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Restaurants near you
                </h1>
                <p className="mt-1 text-slate-600">
                    Find something delicious to enjoy.
                </p>
            </div>

            <form
                className="mb-6 flex flex-col gap-3 sm:flex-row"
                onSubmit={(event) => {
                    event.preventDefault();
                    setSearchQuery(searchText.trim());
                }}
            >
                <label className="sr-only" htmlFor="restaurant-search">
                    Search restaurants
                </label>
                <input
                    id="restaurant-search"
                    className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    type="search"
                    placeholder="Search restaurants"
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                />
                <button
                    className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                    type="submit"
                >
                    Search
                </button>
                <button
                    className={`rounded-lg border px-5 py-3 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                        showTopRated
                            ? "border-orange-500 bg-orange-50 text-orange-700"
                            : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                    type="button"
                    aria-pressed={showTopRated}
                    onClick={() => setShowTopRated((isActive) => !isActive)}
                >
                    {showTopRated ? "Show all restaurants" : "Top rated"}
                </button>
            </form>

            {(isLoading || loadError) && (
                <p
                    className={`mb-5 rounded-lg px-4 py-3 text-sm ${
                        loadError
                            ? "bg-amber-50 text-amber-900"
                            : "bg-slate-100 text-slate-600"
                    }`}
                    role="status"
                >
                    {loadError || "Loading live listings. Sample restaurants are shown meanwhile."}
                </p>
            )}

            {visibleRestaurants.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {visibleRestaurants.map((restaurant) => (
                        <Link
                            className="block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                            key={String(restaurant.info.id)}
                            to={`/restaurants/${restaurant.info.id}`}
                        >
                            <RestaurantCard resData={restaurant.info} />
                        </Link>
                    ))}
                </div>
            ) : (
                <p className="rounded-lg bg-slate-100 px-4 py-8 text-center text-slate-600">
                    No restaurants match your search. Try another name or clear the
                    top-rated filter.
                </p>
            )}
        </main>
    );
};

export default Body;
