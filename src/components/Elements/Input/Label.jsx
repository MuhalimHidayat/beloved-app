const Label = ({htmlFor, classname, children}) => {
    return (
        <label 
            htmlFor= {htmlFor} 
            className={`block mb-2.5 text-sm font-medium text-heading ${classname}`}
            >
            {children}
        </label>
    )
}

export default Label; 