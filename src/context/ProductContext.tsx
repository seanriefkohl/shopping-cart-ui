// @ts-ignore
import {createContext, useState, useEffect, useContext} from "react";

// @ts-ignore
export const ProductContext = createContext();

export function ProductProvider({children}) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        // @ts-ignore
        const fetchData = async () => {
            setLoading(true);

            try {
                const response = await fetch('/api/products')
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                const data = await response.json()
                setProducts(data);
                setLoading(false);
                setError(null);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }

        }

        fetchData()

    }, [])

    // @ts-ignore
    return (
        <div>
            <ProductContext.Provider value={{products, loading, error}}>
                {children}
            </ProductContext.Provider>
        </div>
    )
}

export function useProducts() {
    return useContext(ProductContext);
}

