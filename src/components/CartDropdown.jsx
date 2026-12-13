
import { ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import { useState } from "react";
import { Link } from "react-router-dom";

function CartDropdown() {

    const cart = useSelector(
        (state) => state.shoppingCart.cart
    );

    const [isOpen, setIsOpen] = useState(false);

    const totalCount = cart.reduce(
        (total, item) => total + item.count, 0
    );

    const totalPrice = cart.reduce(
        (total, item) =>
            total + item.product.price * item.count, 0
    );

    return (
        <div
            className="relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex cursor-pointer items-center gap-1 text-[#23A6F0]"
            >
                <ShoppingCart size={20} />
                <span className="text-sm">{totalCount}</span>
            </button>

            {isOpen && (
                <div className="absolute right-0 top-full z-50 w-[300px] pt-3 sm:w-[360px]">

                    <div className="rounded-md border border-gray-200 bg-white p-4 shadow-xl">

                        <h3 className="mb-4 border-b pb-3 font-bold text-[#252B42]">
                            Sepetinde ({totalCount} Ürün)
                        </h3>

                        {cart.length === 0 ? (
                            <p className="py-5 text-center text-sm text-gray-500">
                                Sepetinizde ürün yok.
                            </p>
                        ) : (
                            <>
                                <div className="flex max-h-[350px] flex-col gap-4 overflow-y-auto">

                                    {cart.map((item) => (
                                        <div
                                            key={item.product.id}
                                            className="flex items-center gap-3 border-b pb-3"
                                        >
                                            <img
                                                src={item.product.images?.[0]?.url}
                                                alt={item.product.name}
                                                className="h-20 w-16 rounded object-cover"
                                            />

                                            <div className="flex flex-1 flex-col gap-1">

                                                <h4 className="text-sm font-bold text-[#252B42]">
                                                    {item.product.name}
                                                </h4>

                                                <p className="text-xs text-[#737373]">
                                                    Adet: {item.count}
                                                </p>

                                                <p className="text-sm font-bold text-[#23856D]">
                                                    ${(item.product.price * item.count).toFixed(2)}
                                                </p>

                                            </div>
                                        </div>
                                    ))}

                                </div>

                                <div className="mt-4 flex items-center justify-between">

                                    <span className="font-bold text-[#252B42]">
                                        Toplam:
                                    </span>

                                    <span className="font-bold text-[#23856D]">
                                        ${totalPrice.toFixed(2)}
                                    </span>

                                </div>
                            </>
                        )}

                        <Link
                            to="/cart"
                            onClick={() => setIsOpen(false)}
                            className="mt-4 block w-full rounded-md bg-[#23A6F0] py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#198ACB]"
                        >
                            Sepeti Görüntüle
                        </Link>

                    </div>
                </div>
            )}
        </div>
    );
}

export default CartDropdown;
