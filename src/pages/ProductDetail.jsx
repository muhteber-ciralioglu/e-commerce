
import { Link, useParams, useHistory } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    ChevronRight,
    ChevronLeft,
    Heart,
    ShoppingCart,
    Eye,
    ArrowLeft
} from "lucide-react";

import bestseller1 from "../assets/bestseller1.png";
import bestseller2 from "../assets/bestseller2.png";
import bestseller3 from "../assets/bestseller3.png";
import bestseller4 from "../assets/bestseller4.png";
import bestseller5 from "../assets/bestseller5.png";
import bestseller6 from "../assets/bestseller6.png";
import bestseller7 from "../assets/bestseller7.png";
import bestseller8 from "../assets/bestseller8.png";

import ProductCard from "../components/ProductCard";
import Brands from "../components/Brands";

import { fetchProduct } from "../store/actions/productActions";
import { addToCart } from "../store/actions/shoppingCartActions";

function ProductDetail() {

    const { productId, gender, categoryName, categoryId } = useParams();

    const history = useHistory();

    const dispatch = useDispatch();

    const { product, productFetchState } = useSelector(
        (state) => state.product
    );

    const [selectedImage, setSelectedImage] = useState(0);

    const bestsellers = [
        bestseller1,
        bestseller2,
        bestseller3,
        bestseller4,
        bestseller5,
        bestseller6,
        bestseller7,
        bestseller8
    ];

    useEffect(() => {
        setSelectedImage(0);
        dispatch(fetchProduct(productId));
    }, [dispatch, productId]);

    const images = product?.images || [];

    const handlePreviousImage = () => {
        if (images.length === 0) return;

        setSelectedImage((previous) =>
            previous === 0
                ? images.length - 1
                : previous - 1
        );
    };

    const handleNextImage = () => {
        if (images.length === 0) return;

        setSelectedImage((previous) =>
            previous === images.length - 1
                ? 0
                : previous + 1
        );
    };

    const handleBack = () => {
        history.push(`/shop/${gender}/${categoryName}/${categoryId}`);
    };

    return (
        <main className="flex w-full flex-col">

            <section className="flex w-full justify-center bg-[#FAFAFA]">

                <div className="flex w-full max-w-6xl flex-wrap items-center gap-3 px-6 py-6">

                    <Link
                        to="/"
                        className="text-sm font-bold text-[#252B42]"
                    >
                        Home
                    </Link>

                    <ChevronRight
                        size={18}
                        className="text-[#BDBDBD]"
                    />

                    <Link
                        to="/shop"
                        className="text-sm font-bold text-[#737373]"
                    >
                        Shop
                    </Link>

                    <ChevronRight
                        size={18}
                        className="text-[#BDBDBD]"
                    />

                    <span className="text-sm font-bold text-[#BDBDBD]">
                        {categoryName}
                    </span>

                    <button
                        onClick={handleBack}
                        className="ml-auto flex cursor-pointer items-center gap-2 rounded border border-[#23A6F0] px-4 py-2 text-sm font-bold text-[#23A6F0] transition-colors hover:bg-[#23A6F0] hover:text-white"
                    >
                        <ArrowLeft size={18} />
                        Geri
                    </button>

                </div>

            </section>

            {productFetchState === "FAILED" ? (

                <div className="flex w-full justify-center py-20">

                    <p className="font-bold text-red-500">
                        Product could not be loaded.
                    </p>

                </div>

            ) : productFetchState !== "FETCHED" ||
                !product ||
                String(product.id) !== String(productId) ? (

                <div className="flex w-full justify-center py-20">

                    <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-[#23A6F0]"></div>

                </div>

            ) : (

                <>

                    <section className="flex w-full justify-center bg-[#FAFAFA]">

                        <div className="flex w-full max-w-6xl flex-col gap-8 px-6 pb-12 lg:flex-row">

                            <div className="flex w-full flex-col gap-5 lg:w-1/2">

                                <div className="relative flex w-full">

                                    {images.length > 0 ? (

                                        <img
                                            src={images[selectedImage]?.url}
                                            alt={product.name}
                                            className="h-[450px] w-full object-cover"
                                        />

                                    ) : (

                                        <div className="flex h-[450px] w-full items-center justify-center bg-gray-100 text-gray-500">
                                            No image available
                                        </div>

                                    )}

                                    {images.length > 1 && (

                                        <>

                                            <button
                                                onClick={handlePreviousImage}
                                                aria-label="Previous image"
                                                className="absolute left-5 top-1/2 -translate-y-1/2 cursor-pointer text-white"
                                            >
                                                <ChevronLeft size={45} />
                                            </button>

                                            <button
                                                onClick={handleNextImage}
                                                aria-label="Next image"
                                                className="absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer text-white"
                                            >
                                                <ChevronRight size={45} />
                                            </button>

                                        </>

                                    )}

                                </div>

                                <div className="flex flex-wrap gap-5">

                                    {images.map((image, index) => (

                                        <button
                                            key={index}
                                            onClick={() => setSelectedImage(index)}
                                            className={`cursor-pointer border-2 ${
                                                selectedImage === index
                                                    ? "border-[#23A6F0]"
                                                    : "border-transparent"
                                            }`}
                                        >

                                            <img
                                                src={image.url}
                                                alt={`${product.name} ${index + 1}`}
                                                className="h-[75px] w-[100px] object-cover"
                                            />

                                        </button>

                                    ))}

                                </div>

                            </div>

                            <div className="flex w-full flex-col px-2 py-3 lg:w-1/2">

                                <h4 className="text-xl font-normal text-[#252B42]">
                                    {product.name}
                                </h4>

                                <div className="mt-3 flex items-center gap-2">

                                    <div className="flex text-[#F3CD03]">

                                        {Array.from({ length: 5 }, (_, index) => (

                                            <span key={index}>
                                                {index < Math.round(product.rating)
                                                    ? "★"
                                                    : "☆"}
                                            </span>

                                        ))}

                                    </div>

                                    <p className="text-sm font-bold text-[#737373]">
                                        {product.rating} / 5
                                    </p>

                                </div>

                                <h5 className="mt-5 text-2xl font-bold text-[#252B42]">
                                    ${product.price}
                                </h5>

                                <div className="mt-2 flex gap-2">

                                    <p className="text-sm font-bold text-[#737373]">
                                        Availability :
                                    </p>

                                    <p className={`text-sm font-bold ${
                                        product.stock > 0
                                            ? "text-[#23A6F0]"
                                            : "text-red-500"
                                    }`}>
                                        {product.stock > 0
                                            ? "In Stock"
                                            : "Out of Stock"}
                                    </p>

                                </div>

                                <p className="mt-2 text-sm text-[#737373]">
                                    Stock: {product.stock}
                                </p>

                                <p className="mt-2 text-sm text-[#737373]">
                                    Sold: {product.sell_count}
                                </p>

                                <p className="mt-8 max-w-[450px] text-sm leading-5 text-[#858585]">
                                    {product.description}
                                </p>

                                <div className="my-7 flex w-full border-t border-[#BDBDBD]" />

                                <div className="mt-16 flex items-center gap-3">

                                    <button 
                                    onClick={() => dispatch(addToCart(product))}
                                    className="rounded-md bg-[#23A6F0] px-5 py-3 text-sm font-bold text-white">
                                        Sepete Ekle
                                    </button>

                                    <button className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E8E8] bg-white">
                                        <Heart size={18} />
                                    </button>

                                    <button
                                        onClick={() => dispatch(addToCart(product))}
                                        aria-label="Add to cart"
                                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E8E8E8] bg-white transition-colors hover:bg-[#23A6F0] hover:text-white"
                                    >
                                        <ShoppingCart size={18} />
                                    </button>

                                    <button className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E8E8] bg-white">
                                        <Eye size={18} />
                                    </button>

                                </div>

                            </div>

                        </div>

                    </section>

                    <section className="flex w-full flex-col items-center bg-white">

                        <div className="flex w-full max-w-6xl justify-center gap-8 border-b border-[#ECECEC] px-6 py-6">

                            <p className="text-sm font-bold text-[#737373]">
                                Description
                            </p>

                            <p className="text-sm font-bold text-[#737373]">
                                Additional Information
                            </p>

                        </div>

                        <div className="flex w-full max-w-6xl flex-col gap-10 px-6 py-10 lg:flex-row">

                            <div className="flex w-full lg:w-1/3">

                                {images.length > 0 && (

                                    <img
                                        src={images[0].url}
                                        alt={product.name}
                                        className="w-full object-cover"
                                    />

                                )}

                            </div>

                            <div className="flex w-full flex-col gap-5 lg:w-1/3">

                                <h3 className="text-2xl font-bold text-[#252B42]">
                                    {product.name}
                                </h3>

                                <p className="text-sm leading-5 text-[#737373]">
                                    {product.description}
                                </p>

                            </div>

                            <div className="flex w-full flex-col gap-5 lg:w-1/3">

                                <h3 className="text-2xl font-bold text-[#252B42]">
                                    Product Information
                                </h3>

                                <div className="flex flex-col gap-3">

                                    <p className="text-sm font-bold text-[#737373]">
                                        Product ID: {product.id}
                                    </p>

                                    <p className="text-sm font-bold text-[#737373]">
                                        Category ID: {product.category_id}
                                    </p>

                                    <p className="text-sm font-bold text-[#737373]">
                                        Store ID: {product.store_id}
                                    </p>

                                    <p className="text-sm font-bold text-[#737373]">
                                        Stock: {product.stock}
                                    </p>

                                    <p className="text-sm font-bold text-[#737373]">
                                        Rating: {product.rating}
                                    </p>

                                    <p className="text-sm font-bold text-[#737373]">
                                        Total Sales: {product.sell_count}
                                    </p>

                                </div>

                            </div>

                        </div>

                    </section>

                </>

            )}

            <section className="bg-[#FAFAFA]">

                <div className="mx-auto flex max-w-6xl py-7">

                    <h3 className="font-bold">
                        BESTSELLER PRODUCTS
                    </h3>

                </div>

                <div className="mx-auto flex max-w-6xl flex-col flex-wrap gap-5 lg:flex-row">

                    {bestsellers.map((bestseller, index) => (

                        <ProductCard
                            key={index}
                            image={bestseller}
                            title="Graphic Design"
                            department="English Department"
                            oldPrice="16.48"
                            newPrice="6.48"
                            showColors={false}
                        />

                    ))}

                </div>

            </section>

            <section>
                <Brands />
            </section>

        </main>
    );
}

export default ProductDetail;
