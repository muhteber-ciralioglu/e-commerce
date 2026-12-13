
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function TopCategories() {

    const categories = useSelector(
        (state) => state.product.categories
    );

    const topCategories = [...categories]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

    return (
        <section className="max-w-6xl mx-auto px-6 py-12">

            <h2 className="text-center text-2xl font-bold mb-8">
                Top Categories
            </h2>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-5">

                {topCategories.map((category) => {

                    const [genderCode, categoryName] =
                        category.code.split(":");

                    const gender =
                        genderCode === "k" ? "kadin" : "erkek";

                    return (
                        <Link
                            key={category.id}
                            to={`/shop/${gender}/${categoryName}/${category.id}`}
                            className="relative group overflow-hidden"
                        >
                            <img
                                src={category.img}
                                alt={category.title}
                                className="w-full h-64 object-cover"
                            />

                            <div className="absolute inset-0 bg-black/30 flex items-end justify-center pb-6">
                                <h3 className="text-white font-bold">
                                    {category.title}
                                </h3>
                            </div>
                        </Link>
                    );
                })}

            </div>
        </section>
    );
}

export default TopCategories;
