import Navbar from "@Fragments/Navbar";
import Banner from "@Fragments/Banner";
import CardProduct from "@Fragments/CardProduct";
import { getCategories } from "@Services/category.service";
import { useEffect, useState } from "react";
import { Link } from "react-router";


const HomePage = () => {
    const [categories, setCategories] = useState([])

    useEffect(() => {
        getCategories((data) => {
            // ensure we have an array and limit to 5 items
            setCategories(Array.isArray(data) ? data.slice(0, 6) : [])
        })
    }, [])

    return (
        <>
            <Navbar />
            <Banner /> 
            <div className="cardProduct flex flex-row flex-wrap justify-center-safe gap-7 m-10">
                {categories.map((category) => (
                    <Link 
                        key={category.id}
                        search="/product">

                        <CardProduct key={category.id}>
                            <CardProduct.Header image="./images/ai-generated-linen-pants-clip-art-free-png.png"></CardProduct.Header>    
                            <CardProduct.Body classname="text-center">{category.name}</CardProduct.Body>
                        </CardProduct>
                    </Link>
                ))}
            </div>
            
        </>
    )
}

export default HomePage; 