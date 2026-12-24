import { LOGO_URL } from "../utils/constants";
import { useState } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import { useCart } from "../utils/CartContext";

const Header = () => {
    const [btnName, setBtnName] = useState("Login");
    const onlineStatus = useOnlineStatus();
    const { itemCount } = useCart();

    return (
        <header className="flex flex-col gap-3 bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <Link
                to="/"
                aria-label="Food App home"
                className="self-center sm:self-auto"
            >
                <img
                    className="h-12 w-12 object-contain"
                    src={LOGO_URL}
                    alt="Food App"
                />
            </Link>
            <nav aria-label="Main navigation">
                <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-medium text-slate-700 sm:justify-end sm:gap-x-5">
                    <li className="text-slate-600">
                        <span className={onlineStatus ? "text-green-600" : "text-red-600"}>
                            <span aria-hidden="true">● </span>
                            {onlineStatus ? "Online" : "Offline"}
                        </span>
                    </li>
                    <li>
                        <Link
                            className="transition-colors hover:text-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
                            to="/"
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            className="transition-colors hover:text-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
                            to="/grocery"
                        >
                            Grocery
                        </Link>
                    </li>
                    <li>
                        <Link
                            className="transition-colors hover:text-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
                            to="/about"
                        >
                            About Us
                        </Link>
                    </li>
                    <li>
                        <Link
                            className="transition-colors hover:text-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
                            to="/contact"
                        >
                            Contact Us
                        </Link>
                    </li>
                    <li>
                        <Link
                            className="inline-flex items-center gap-1 transition-colors hover:text-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
                            to="/cart"
                            aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
                        >
                            Cart
                            {itemCount > 0 && (
                                <span className="rounded-full bg-orange-100 px-1.5 py-0.5 text-xs font-bold text-orange-700">
                                    {itemCount}
                                </span>
                            )}
                        </Link>
                    </li>
                    <li>
                        <button
                            className="rounded-md bg-orange-500 px-4 py-2 font-semibold text-white transition-colors hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                            type="button"
                            onClick={() =>
                                setBtnName((currentName) =>
                                    currentName === "Login" ? "LogOut" : "Login",
                                )
                            }
                        >
                            {btnName}
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;
