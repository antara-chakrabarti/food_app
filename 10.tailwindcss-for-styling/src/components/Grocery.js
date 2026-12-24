import { useState } from "react";
import { useCart } from "../utils/CartContext";
import { formatPrice, products } from "../utils/groceryProducts";

const categories = ["All", "Produce", "Dairy & Eggs", "Bakery", "Pantry"];

const Grocery = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchText, setSearchText] = useState("");
    const { items, itemCount, subtotal, addItem } = useCart();

    const visibleProducts = products.filter((product) => {
        const matchesCategory =
            activeCategory === "All" || product.category === activeCategory;
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchText.trim().toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <main className="min-h-screen bg-slate-50">
            <section className="bg-[#fff7ec]">
                <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
                    <p className="text-sm font-bold uppercase tracking-[0.16em] text-green-700">
                        Fresh picks, every day
                    </p>
                    <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                        <div>
                            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                                Your grocery basket
                            </h1>
                            <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-600">
                                Everyday essentials and fresh favourites, all in one place.
                            </p>
                        </div>
                        <div
                            className="rounded-xl border border-orange-200 bg-white px-5 py-3 shadow-sm"
                            aria-live="polite"
                        >
                            <p className="text-sm font-medium text-slate-500">Your basket</p>
                            <p className="mt-1 font-bold text-slate-900">
                                {itemCount} {itemCount === 1 ? "item" : "items"}
                                <span className="mx-2 text-slate-300">·</span>
                                {formatPrice(subtotal)}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div
                        className="flex flex-wrap gap-2"
                        role="group"
                        aria-label="Filter products by category"
                    >
                        {categories.map((category) => (
                            <button
                                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 ${
                                    activeCategory === category
                                        ? "bg-green-700 text-white"
                                        : "border border-slate-200 bg-white text-slate-700 hover:border-green-600 hover:text-green-800"
                                }`}
                                type="button"
                                key={category}
                                aria-pressed={activeCategory === category}
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                    <div className="w-full lg:max-w-sm">
                        <label className="sr-only" htmlFor="grocery-search">
                            Search groceries
                        </label>
                        <input
                            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
                            id="grocery-search"
                            type="search"
                            placeholder="Search groceries"
                            value={searchText}
                            onChange={(event) => setSearchText(event.target.value)}
                        />
                    </div>
                </div>

                <div className="mb-5 mt-8 flex items-center justify-between gap-4">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                        {activeCategory === "All" ? "Popular groceries" : activeCategory}
                    </h2>
                    <p className="text-sm text-slate-500">
                        {visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"}
                    </p>
                </div>

                {visibleProducts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {visibleProducts.map((product) => {
                            const quantity =
                                items.find((item) => item.id === product.id)?.quantity ?? 0;

                            return (
                                <article
                                    className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                                    key={product.id}
                                >
                                    <div
                                        className="grid aspect-[16/10] place-items-center bg-gradient-to-br from-green-50 to-orange-50 text-6xl"
                                        aria-hidden="true"
                                    >
                                        {product.icon}
                                    </div>
                                    <div className="flex flex-1 flex-col p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
                                            {product.category}
                                        </p>
                                        <h3 className="mt-1 text-lg font-bold text-slate-900">
                                            {product.name}
                                        </h3>
                                        <p className="mt-1 text-sm text-slate-500">
                                            {product.unit}
                                        </p>
                                        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                                            <span className="text-lg font-bold text-slate-900">
                                                {formatPrice(product.price)}
                                            </span>
                                            <button
                                                className="rounded-lg border border-green-700 px-4 py-2 text-sm font-bold text-green-800 transition-colors hover:bg-green-700 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
                                                type="button"
                                                aria-label={`Add ${product.name} to basket`}
                                                onClick={() => addItem(product)}
                                            >
                                                {quantity ? `Add more (${quantity})` : "Add"}
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <p className="rounded-xl bg-white px-4 py-10 text-center text-slate-600">
                        No groceries match that search. Try another name or category.
                    </p>
                )}
            </section>
            <p className="mx-auto max-w-7xl px-4 pb-8 text-sm text-slate-500 sm:px-6">
                Sample grocery catalog. Basket changes are kept while you browse this app.
            </p>
        </main>
    );
};

export default Grocery;
