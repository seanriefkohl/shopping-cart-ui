import {createContext, useState, useEffect, useContext} from "react";

// @ts-ignore
export const CartContext = createContext();

export function CartProvider({children}) {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });
    const [removeItem, setRemoveItem] = useState([]);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
        setRemoveItem(id);
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    const clearCart = () => {
        setCart([]);
        localStorage.removeItem('cart');
    }

    const addToCart = (product) => {
        setCart((prevCart) => {
            // @ts-ignore
            const existingProduct = prevCart.find((item) => item.id === product.id);

            if (existingProduct) {
                return prevCart.map((item) =>
                    item.id === product.id ? {...item, quantity: item.quantity + 1} : item
                );
            }
            return [...prevCart, {...product, quantity: 1}];

        });


    }

    return (
        <div>
            <CartContext.Provider value={{cart, addToCart, removeFromCart, clearCart}}>
                {children}
            </CartContext.Provider>
        </div>
    )
}

export function useCart() {
    return useContext(CartContext);
}
