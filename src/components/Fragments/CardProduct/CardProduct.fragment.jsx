const CardProductFragment = (props) => {
    const { children } = props; 
    return (
        <div className="cardProduct__item bg-gray-100 flex flex-col items-center w-64">
            {children}
        </div>
    )
}


const Header = ({image}) => {
    return (
        <> 
            <img className="cardProduct__image bg-contain bg-center w-64 h-60" src={image} alt="" />
        </>
    )
}

const Body = ({children, classname}) => {
    return (
        <>
            <div className={`cardProduct__content  ${classname}`}>
                {children}
            </div>
        </>
    )
}

const Footer = () => {
    return (
        <div className="cardProduct__footer">Footer Card</div>
    )
}

CardProductFragment.Header = Header; 
CardProductFragment.Body = Body;
CardProductFragment.Footer = Footer; 

export default CardProductFragment; 