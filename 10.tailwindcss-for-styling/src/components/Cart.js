import { Link } from "react-router-dom";
import { useCart } from "../utils/CartContext";
import { formatPrice } from "../utils/groceryProducts";

const Cart = () => {
    const { items, itemCount, subtotal, updateQuantity, removeItem } = useCart();

    return (
        <main className="min-h-screen bg-slate-50">
            <section className="bg-[#fff7ec]">
                <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
                    <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-600">
                        Your picks
                    </p>
                    <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                        Your cart
                    </h1>
                    <p className="mt-3 text-lg text-slate-600">
                        {itemCount} {itemCount === 1 ? "item" : "items"} in your basket
                    </p>
                </div>
            </section>

            {items.length === 0 ? (
                <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
                    <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 shadow-sm">
                        <span className="text-5xl" aria-hidden="true">🛒</span>
                        <h2 className="mt-5 text-2xl font-bold text-slate-900">
                            Your cart is empty
                        </h2>
                        <p className="mt-2 text-slate-600">
                            Browse the grocery catalog and add something you love.
                        </p>
                        <Link
                            className="mt-6 inline-flex rounded-lg bg-green-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
                            to="/grocery"
                        >
                            Browse groceries
                        </Link>
                    </div>
                </section>
            ) : (
                <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:py-12">
                    <section aria-labelledby="cart-items-heading">
                        <h2
                            className="mb-4 text-xl font-bold text-slate-900"
                            id="cart-items-heading"
                        >
                            Items in your cart
                        </h2>
                        <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                            {items.map((item) => (
                                <li className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5" key={item.id}>
                                    <div
                                        className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-green-50 to-orange-50 text-4xl"
                                        aria-hidden="true"
                                    >
                                        {item.icon}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-bold text-slate-900">
                                            {item.name}
                                        </h3>
                                        <p className="mt-1 text-sm text-slate-500">
                                            {item.unit} · {formatPrice(item.price)} each
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between gap-5 sm:justify-end">
                                        <div className="inline-flex items-center rounded-lg border border-slate-200">
                                            <button
                                                className="grid h-10 w-10 place-items-center text-lg font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-700"
                                                type="button"
                                                aria-label={`Decrease ${item.name} quantity`}
                                                onClick={() =>
                                                    updateQuantity(item.id, item.quantity - 1)
                                                }
                                            >
                                                −
                                            </button>
                                            <span
                                                className="min-w-8 text-center text-sm font-semibold text-slate-900"
                                                aria-live="polite"
                                            >
                                                {item.quantity}
                                            </span>
                                            <button
                                                className="grid h-10 w-10 place-items-center text-lg font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-700"
                                                type="button"
                                                aria-label={`Increase ${item.name} quantity`}
                                                onClick={() =>
                                                    updateQuantity(item.id, item.quantity + 1)
                                                }
                                            >
                                                +
                                            </button>
                                        </div>
                                        <span className="min-w-16 text-right font-bold text-slate-900">
                                            {formatPrice(item.price * item.quantity)}
                                        </span>
                                    </div>
                                    <button
                                        className="self-start text-sm font-semibold text-red-600 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:self-center"
                                        type="button"
                                        aria-label={`Remove ${item.name} from cart`}
                                        onClick={() => removeItem(item.id)}
                                    >
                                        Remove
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <Link
                            className="mt-5 inline-flex font-semibold text-green-800 hover:text-green-900"
                            to="/grocery"
                        >
                            ← Continue shopping
                        </Link>
                    </section>

                    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <h2 className="text-xl font-bold text-slate-900">Order summary</h2>
                        <div className="mt-5 flex justify-between text-slate-600">
                            <span>
                                Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
                            </span>
                            <span className="font-semibold text-slate-900">
                                {formatPrice(subtotal)}
                            </span>
                        </div>
                        <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-6 text-slate-500">
                            Delivery and checkout aren’t available in this demo.
                        </p>
                        <button
                            className="mt-5 w-full cursor-not-allowed rounded-lg bg-slate-300 px-5 py-3 font-semibold text-slate-600"
                            type="button"
                            disabled
                        >
                            Checkout unavailable
                        </button>
                    </aside>
                </div>
            )}
            <p className="mx-auto max-w-7xl px-4 pb-8 text-sm text-slate-500 sm:px-6">
                This demo cart is kept in memory and clears when the app is refreshed.
            </p>
        </main>
    );
};

export default Cart;
