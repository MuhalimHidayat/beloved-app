import CardProduct from "@Fragments/CardProduct";
import { getProducts } from "@Services/product.service"
import { useEffect, useState } from "react";

const ProductsPage = () => {
    const [ products, setProducts ] = useState([]); 
    useEffect(() => {
        getProducts((data) => {
            setProducts(data)
        })
    }, [])

    return (
        <>
            <div className="my-10 text-3xl flex justify-center">
                <p>Products Page</p>
            </div>
            <div className="flex flex-row flex-wrap justify-center gap-5 gap-y-20">
                {products.map((product) => (
                    <CardProduct key={product.id}>
                        <CardProduct.Header image={product.images[0]}></CardProduct.Header>    
                        <CardProduct.Body classname="text-center">
                            <p className="text-xl my-3">{(product.title).substring(0,7)}</p>
                            <p className="text-sm">{(product.description).substring(0,100)}...</p>
                        </CardProduct.Body>
                    </CardProduct>
                ))}
            </div>
        </>
    )
}

export default ProductsPage;