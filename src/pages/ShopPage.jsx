
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams,Link } from "react-router-dom";


import ProductCard from "../components/ProductCard";
import Brands from "../components/Brands";
import Shop from "../components/Shop";

import { Grid2X2, List, ChevronRight } from "lucide-react";

import {
    fetchProducts,
    setFilter,
    setSort,
    setOffset,
} from "../store/actions/productActions";

const createSlug = (text) => {
    return text
        .toLocaleLowerCase("tr-TR")
        .replace(/ç/g, "c")
        .replace(/ğ/g, "g")
        .replace(/ı/g, "i")
        .replace(/ö/g, "o")
        .replace(/ş/g, "s")
        .replace(/ü/g, "u")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

function ShopPage() {

    const dispatch = useDispatch();

    const { categoryId } = useParams();

    const {
        categories,
        productList,
        total,
        fetchState,
        filter,
        sort,
        limit,  
        offset, 
    } = useSelector((state) => state.product);

    const [selectedSort, setSelectedSort] = useState(sort);

    const topCategories = [...categories]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

    const getCategoryUrl = (category) => {
    const [genderCode, categoryName] = category.code.split(":");

    const gender = genderCode === "k"
        ? "kadin"
        : "erkek";

    return `/shop/${gender}/${createSlug(categoryName)}/${category.id}`;
};

    const previousCategoryId = useRef(categoryId);


    useEffect(() => {

        if (previousCategoryId.current !== categoryId) {
            previousCategoryId.current = categoryId;

            if (offset !== 0) {
                dispatch(setOffset(0));
                return;
            }
        }

        dispatch(
            fetchProducts(categoryId, filter, sort, limit, offset)
        );

    }, [dispatch, categoryId, filter, sort, limit, offset]);

    const handleFilter = () => {
        dispatch(setSort(selectedSort));
    };

    const totalPages = Math.ceil(total / limit);

    const currentPage = Math.floor(offset / limit) + 1;

    const visiblePageCount = 3;

    const startPage = Math.max(
        1,
        Math.min(
            currentPage - 1,
            totalPages - visiblePageCount + 1
        )
    );

    const visiblePages = Array.from(
        { length: Math.min(visiblePageCount, totalPages) },
        (_, index) => startPage + index
    );

    const handlePageChange = (page) => {

        if (page < 1 || page > totalPages) {
            return;
        }

        dispatch(setOffset((page - 1) * limit));
    };

    const getProductUrl = (product) => {

    const category = categories.find(
        (category) =>
            Number(category.id) === Number(product.category_id)
    );

    if (!category?.code) {
        return undefined;
    }

    const [genderCode, categoryName] = category.code.split(":");

    const gender = genderCode === "k"
        ? "kadin"
        : "erkek";

    const productNameSlug = createSlug(product.name);

    return `/shop/${gender}/${categoryName}/${category.id}/${productNameSlug}/${product.id}`;
};

    return (
        <main>

            <section className="bg-[#FAFAFA]">

                <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-8 lg:flex-row lg:justify-between">

                    <h2 className="text-2xl font-bold text-[#252B42]">
                        Shop
                    </h2>

                    <div className="flex items-center gap-3 text-sm font-bold">

                        <span className="text-[#252B42]">
                            Home
                        </span>

                        <ChevronRight
                            size={18}
                            className="text-[#BDBDBD]"
                        />

                        <span className="text-[#BDBDBD]">
                            Shop
                        </span>

                    </div>

                </div>

                <div className="mx-auto max-w-6xl px-6 pb-12">

                    <div className="flex flex-col gap-5 lg:flex-row">

                        {topCategories.map((category) => (
                            <Link
                                key={category.id}
                                to={getCategoryUrl(category)}
                                className="flex-1"
                            >
                                <Shop
                                    image={category.img}
                                    title={category.title}
                                    items={category.gender === "k" ? "Kadın" : "Erkek"}
                                />
                            </Link>
                        ))}

                    </div>

                </div>

            </section>

            <section>

                <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-8 lg:flex-row lg:justify-between">

                    <p className="text-sm font-bold text-[#737373]">
                        {fetchState === "FETCHING" ? (
                            "Loading..."
                        ) : fetchState === "FAILED" ? (
                            "Products could not be loaded."
                        ) : (
                            <>
                                Showing {productList.length === 0 ? 0 : offset + 1}
                                –{productList.length === 0 ? 0 : offset + productList.length}
                                {" "}of {total} results
                            </>
                        )}
                    </p>

                    <div className="flex items-center gap-4">

                        <span className="text-sm font-bold text-[#737373]">
                            Views:
                        </span>

                        <button className="flex h-12 w-12 items-center justify-center rounded border border-[#ECECEC]">
                            <Grid2X2
                                size={16}
                                className="text-[#252B42]"
                            />
                        </button>

                        <button className="flex h-12 w-12 items-center justify-center rounded border border-[#ECECEC]">
                            <List
                                size={16}
                                className="text-[#737373]"
                            />
                        </button>

                    </div>

                    <div className="flex flex-wrap gap-4">

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={filter}
                            onChange={(e) =>
                                dispatch(setFilter(e.target.value))
                            }
                            className="rounded border border-[#DDDDDD] bg-[#F9F9F9] px-4 py-3 text-sm text-[#737373]"
                        />

                        <select
                            value={selectedSort}
                            onChange={(e) =>
                                setSelectedSort(e.target.value)
                            }
                            className="rounded border border-[#DDDDDD] bg-[#F9F9F9] px-5 py-3 text-sm text-[#737373]"
                        >

                            <option value="">
                                Popularity
                            </option>

                            <option value="price:asc">
                                Price: Low to High
                            </option>

                            <option value="price:desc">
                                Price: High to Low
                            </option>

                            <option value="rating:asc">
                                Rating: Low to High
                            </option>

                            <option value="rating:desc">
                                Rating: High to Low
                            </option>

                        </select>

                        <button
                            onClick={handleFilter}
                            className="rounded bg-[#23A6F0] px-6 py-3 text-sm font-bold text-white"
                        >
                            Filter
                        </button>

                    </div>

                </div>

            </section>

            <section className="mx-auto max-w-6xl px-6">

                <div className="flex flex-col gap-5 lg:flex-row lg:flex-wrap">

                    {fetchState === "FETCHING" ? (

                        <div className="flex w-full justify-center py-20">
                            <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-[#23A6F0]"></div>
                        </div>

                    ) : fetchState === "FAILED" ? (

                        <p className="w-full py-20 text-center text-red-500">
                            Ürünler yüklenirken hata oluştu.
                        </p>

                    ) : (

                        productList.map((product) => (
                            <ProductCard
                                key={product.id}
                                image={product.images?.[0]?.url}
                                title={product.name}
                                department={product.description}
                                newPrice={product.price}
                                showColors={true}
                                productUrl={getProductUrl(product)}
                            />
                        ))

                    )}

                </div>

            </section>

                    {totalPages > 0 && (
            <section className="py-16">

                <div className="flex justify-center">

                    <button
                        onClick={() => handlePageChange(1)}
                        disabled={
                            currentPage === 1 ||
                            fetchState === "FETCHING"
                        }
                        className="rounded-l-md border border-[#E9E9E9] px-5 py-4 font-bold text-[#23A6F0] disabled:bg-[#F3F3F3] disabled:text-[#BDBDBD]"
                    >
                        First
                    </button>

                    {visiblePages.map((page) => (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            disabled={fetchState === "FETCHING"}
                            className={`border px-5 py-4 font-bold ${
                                currentPage === page
                                    ? "border-[#23A6F0] bg-[#23A6F0] text-white"
                                    : "border-[#E9E9E9] text-[#23A6F0]"
                            }`}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={
                            currentPage >= totalPages ||
                            fetchState === "FETCHING"
                        }
                        className="rounded-r-md border border-[#E9E9E9] px-5 py-4 font-bold text-[#23A6F0] disabled:bg-[#F3F3F3] disabled:text-[#BDBDBD]"
                    >
                        Next
                    </button>

                </div>

            </section>
        )}

            <section>
                <Brands />
            </section>

        </main>
    );
}

export default ShopPage;
