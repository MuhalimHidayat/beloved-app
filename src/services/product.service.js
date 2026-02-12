import axios from "axios";

export const getProducts = (callback) => {
    axios
        .get("https://api.escuelajs.co/api/v1/products")
        .then((res) => {
            console.log(res.data)
            callback(res.data)
        })
        .catch((err) => {
            console.log(err)
        })
}