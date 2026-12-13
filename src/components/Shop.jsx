function Shop({image,title, items}){

    return(
        <div className="relative h-[300px] flex-1 overflow-hidden md:h-[220px]">
            <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"/>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">

                <h3 className="font-bold">{title}</h3>
                <p className="text-sm">{items}</p>

            </div>

        </div>

    )
}

export default Shop;