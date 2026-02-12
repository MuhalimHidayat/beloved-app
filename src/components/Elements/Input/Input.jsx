const Input = ({ type, placeholder, classname}) => {
    return (
        <input 
            type={type} 
            className={`block w-full p-3 ${classname} bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs   placeholder:text-body`}
            placeholder={placeholder} />
    )
}

export default Input; 