import { CDN_URL } from "../utils/constants";

const RestaurantCard = ({ resData }) => {
    const {
        name,
        avgRating,
        cuisines = [],
        sla,
        cloudinaryImageId,
        costForTwo,
    } = resData;
    const deliveryTime = sla?.deliveryTime;

    return (
        <article className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
            {cloudinaryImageId ? (
                <img
                    className="aspect-[4/3] w-full bg-slate-100 object-cover"
                    alt={`${name} restaurant`}
                    src={`${CDN_URL}${cloudinaryImageId}`}
                    loading="lazy"
                />
            ) : (
                <div className="grid aspect-[4/3] place-items-center bg-orange-50 text-5xl" aria-hidden="true">
                    🍽️
                </div>
            )}
            <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                    <h2 className="line-clamp-2 text-lg font-bold text-slate-900">
                        {name}
                    </h2>
                    <span className="shrink-0 rounded-full bg-green-50 px-2.5 py-1 text-sm font-semibold text-green-700">
                        ★ {avgRating}
                    </span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {cuisines.join(", ")}
                </p>
                <div className="mt-4 flex items-center justify-between gap-2 text-sm font-medium text-slate-500">
                    <span>{costForTwo}</span>
                    {deliveryTime && <span>{deliveryTime} min</span>}
                </div>
            </div>
        </article>
    );
};

export default RestaurantCard;
