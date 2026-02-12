const BannerFragment = ({alt, classname}) => {
    return (
        <>
            <div className="pagination">
                <img src="./images/banner.png" alt={alt} className={`w-full bg-cover ${classname}`} />
            </div>
        </>
    )
}

export default BannerFragment; 