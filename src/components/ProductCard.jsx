
import { Link } from "react-router-dom";

function ProductCard({
    image,
    title,
    department,
    oldPrice,
    newPrice,
    showColors = true,
    productUrl
}) {

    const content = (
        <>
            <img
                src={image}
                alt={title}
                className="w-full object-cover"
            />

            <div className="flex flex-col items-center py-6">
                <h3 className="font-bold">
                    {title}
                </h3>

                <p className="mt-2 font-bold text-gray-500">
                    {department}
                </p>

                <div className="mt-2 flex gap-2">

                    {oldPrice != null && (
                        <span className="text-gray-400 font-bold">
                            ${oldPrice}
                        </span>
                    )}

                    <span className="font-bold text-green-700">
                        ${newPrice}
                    </span>

                </div>

                {showColors && (
                    <div className="mt-4 flex gap-2">
                        <span className="h-4 w-4 rounded-full bg-[#23A6F0]"></span>
                        <span className="h-4 w-4 rounded-full bg-[#23856D]"></span>
                        <span className="h-4 w-4 rounded-full bg-[#E77C40]"></span>
                        <span className="h-4 w-4 rounded-full bg-[#252B42]"></span>
                    </div>
                )}

            </div>
        </>
    );

    if (productUrl) {
        return (
            <Link
                to={productUrl}
                className="flex w-full cursor-pointer flex-col items-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:w-[22%]"
            >
                {content}
            </Link>
        );
    }

    return (
        <div className="flex w-full flex-col items-center lg:w-[22%]">
            {content}
        </div>
    );
}

export default ProductCard;
