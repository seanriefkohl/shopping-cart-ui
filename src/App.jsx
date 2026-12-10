import React from 'react';
import ProductList from "./components/ProductList.tsx";
import Header from "./components/Header.tsx";


function App(props) {
    return (

        <>
            <Header/>
            <div className="min-h-screen bg-gray-100 p-6">
                <h1 className="text-3xl font-bold mb-6">
                    Product Catalog </h1>
                <ProductList/>
            </div>
        </>

    );
}

export default App;