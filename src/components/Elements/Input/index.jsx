import Label from "./Label";
import Input from "./Input";

const InputForm = (props) => {
    const {htmlFor, label, classname, children} = props; 
    return (
        <>
            <Label htmlFor={htmlFor} classname={classname}>{label}</Label>
            <div className="relative">
                {children}
            </div>
        </>
    )
}

const Icon = (props) => {
    const {children} = props
    return (
        <>
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                {children}
            </div>
            
        </>
    )
}

const Form = (props) =>  {
    const {type, placeholder, classname} = props; 

    return (
        <Input 
            type={type}
            placeholder={placeholder}
            classname={classname} />
    )
}


InputForm.Icon = Icon; 
InputForm.Form = Form; 

export default InputForm;