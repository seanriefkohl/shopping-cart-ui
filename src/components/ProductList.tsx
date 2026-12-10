import {useContext} from "react";
import ProductCard from "./ProductCard";
import {useProducts} from "../context/ProductContext";

function ProductList() {
    // @ts-ignore
    const {products, loading, error} = useProducts();

    if (loading) {
        return <p className="text-center">Loading products...</p>;
    }

    if (error) {
        return <p className="text-center text-red-500">{error}</p>;
    }

    if (!products || products.length === 0) {
        return <p className="text-center">No products found.</p>;
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((product) => (
                <ProductCard key={product.id} product={product}/>
            ))}
        </div>
    );
}

export default ProductList;
