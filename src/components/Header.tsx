// @ts-ignore
import React, {useState} from "react";
import {useCart} from "../context/CartContext";
import {FaShoppingCart} from "react-icons/fa";
import CartDropdown from "./CardDropDown";

// @ts-ignore

function Header() {
    // @ts-ignore
    const {cart} = useCart();
    const [showCart, setShowCart] = useState(false);

    const itemCount = cart.reduce(
        (acc, item) => acc + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (acc, item) => acc + item.quantity * item.price,
        0
    );

    return (
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">
                ShopMate
            </h1>

            <div className="relative">
                <button
                    type="button"
                    onClick={() => setShowCart(!showCart)}
                    className="relative flex items-center justify-center p-2.5
                               rounded-full text-gray-600 hover:text-gray-900
                               hover:bg-gray-100 transition-all duration-200
                               focus:outline-none cursor-pointer"
                    aria-label="Shopping cart"
                >
                    <FaShoppingCart className="text-xl"/>

                    {itemCount > 0 && (
                        <span className="absolute -top-1 -right-1 min-w-[20px]
                                         h-5 px-1 flex items-center justify-center
                                         rounded-full bg-red-500 text-white
                                         text-[11px] font-bold border-2
                                         border-white shadow-sm">
                            {itemCount}
                        </span>
                    )}
                </button>

                {showCart && (
                    <CartDropdown
                        cart={cart}
                        itemCount={itemCount}
                        totalPrice={totalPrice}
                    />
                )}
            </div>
        </header>
    );
}

export default Header;