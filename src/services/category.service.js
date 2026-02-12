import axios from "axios";

export const getCategories = (callback) => {
    axios
        .get("https://api.escuelajs.co/api/v1/categories")
        .then((res) => {
            console.log(res.data)
            callback(res.data)
        })
        .catch((err) => {
            console.log(err)
        })
}