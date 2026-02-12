import InputForm from "@Elements/Input";


import { FaSearch } from "react-icons/fa"
import { FaUser } from "react-icons/fa";
import { AiOutlineShopping } from "react-icons/ai"

const Navbar = () => {
    return (
        <>
            <div className="navbar flex flex-row justify-around items-center" id="navbar">
                <div className="navbar__search">
                    <InputForm 
                        label="search"
                        htmlFor="search"
                        classname="sr-only" >
                        <InputForm.Icon> <FaSearch size="1em"/> </InputForm.Icon>
                        <InputForm.Form 
                            type="text" 
                            placeholder="Search"
                            classname="ps-10" />
                    </InputForm>
                </div>

                <img src="./images/beloved-logo.png" alt="Beloved-logo" className="navbar__logo w-24" />
                <div className="navbar__activity flex flex-row gap-x-3 items-center">
                    <FaUser size="1.5em" />
                    <AiOutlineShopping size="2em" />
                </div>
            </div>
        </>
    )
}


export default Navbar;