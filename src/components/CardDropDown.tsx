// @ts-ignore
import React from "react";
import {FaShoppingCart} from "react-icons/fa";
import {FaTrash} from "react-icons/fa";
import {useCart} from "../context/CartContext";

function CartDropdown({cart, itemCount, totalPrice}) {

    // @ts-ignore
    const {removeFromCart, clearCart} = useCart();

    return (
        <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl
                        shadow-xl border border-gray-200 z-50 overflow-hidden">

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div>
                    <h2 className="text-base font-semibold text-gray-800">
                        Shopping Cart
                    </h2>

                    <p className="text-xs text-gray-500 mt-1">
                        {itemCount} {itemCount === 1 ? "item" : "items"}
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    {cart.length > 0 && (
                        <button
                            type="button"
                            onClick={clearCart}
                            className="flex items-center gap-1.5 text-xs font-medium
                           text-gray-400 hover:text-red-500
                           transition-colors duration-200 cursor-pointer"
                            title="Clear Cart"
                        >
                            <FaTrash className="text-xs"/>
                            Clear Cart
                        </button>
                    )}


                </div>
            </div>

            {/* Cart Content */}
            <div className="max-h-72 overflow-y-auto">
                {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
                        <FaShoppingCart className="text-4xl text-gray-200 mb-3"/>

                        <p className="text-sm font-medium text-gray-700">
                            Your cart is empty
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                            Add some products to get started.
                        </p>
                    </div>
                ) : (
                    <ul className="divide-y divide-gray-100 px-5">
                        {cart.map((item) => (
                            <li
                                key={item.id}
                                className="flex justify-between items-center py-3"
                            >
                                <div>
                                    <p className="text-sm font-medium text-gray-700">
                                        {item.name}
                                    </p>

                                    <p className="text-xs text-gray-400 mt-1">
                                        ${Number(item.price).toFixed(2)} each
                                    </p>
                                </div>

                                <div className="text-right">
    <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
        Qty: {item.quantity}
    </span>

                                    <p className="text-sm font-semibold text-gray-800 mt-1">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => removeFromCart(item.id)}
                                        className="mt-2 text-gray-400 hover:text-red-500 transition-colors duration-200 cursor-pointer"
                                        title="Remove item"
                                        aria-label={`Remove ${item.name} from cart`}
                                    >
                                        <FaTrash className="text-sm"/>
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
                <div className="border-t border-gray-200 p-4">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-sm font-medium text-gray-600">
                            Subtotal
                        </span>

                        <span className="text-lg font-bold text-gray-900">
                            ${totalPrice.toFixed(2)}
                        </span>
                    </div>

                    <button
                        type="button"
                        className="w-full py-2.5 px-4 rounded-lg bg-gray-900
                                   hover:bg-gray-700 text-white text-sm font-semibold
                                   transition-colors duration-200 cursor-pointer"
                    >
                        View Cart
                    </button>
                </div>
            )}
        </div>
    );
}

export default CartDropdown;