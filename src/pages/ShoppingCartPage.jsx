
import { useDispatch, useSelector } from "react-redux";
import { Minus, Plus, Trash2 } from "lucide-react";
import OrderSummary from "../components/OrderSummary";

import {
    increaseCount,
    decreaseCount,
    removeFromCart,
    toggleChecked,
    setAllChecked,
} from "../store/actions/shoppingCartActions";

function ShoppingCartPage() {

    const dispatch = useDispatch();

    const cart = useSelector(
        (state) => state.shoppingCart.cart
    );

    const totalCount = cart.reduce(
        (total, item) => total + item.count, 0
    );

    const totalPayment = cart
        .filter((item) => item.checked)
        .reduce(
            (total, item) =>
                total + item.product.price * item.count, 0
        );

    const allChecked =
        cart.length > 0 && cart.every((item) => item.checked);

    const formatPrice = (price) => {
        return Number(price).toLocaleString("tr-TR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }) + " TL";
    };

    return (
        <main className="min-h-screen bg-[#FAFAFA] px-4 py-10">

            <div className="mx-auto max-w-7xl">

                <h1 className="mb-8 text-2xl font-bold text-[#252B42]">
                    Sepette ({totalCount} Ürün)
                </h1>

                <div className="flex flex-col items-start gap-6 lg:flex-row">

                    <div className="w-full min-w-0 flex-1">

                        {cart.length === 0 ? (

                            <div className="rounded-lg border bg-white p-10 text-center text-[#737373]">
                                Sepetinizde ürün yok.
                            </div>

                        ) : (

                            <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">

                                <table className="w-full min-w-[750px] text-left">

                                    <thead className="border-b bg-gray-50 text-sm text-[#252B42]">

                                        <tr>

                                            <th className="p-4">
                                                <input
                                                    type="checkbox"
                                                    checked={allChecked}
                                                    onChange={(e) =>
                                                        dispatch(setAllChecked(e.target.checked))
                                                    }
                                                    aria-label="Tüm ürünleri seç"
                                                    className="h-4 w-4 cursor-pointer accent-[#23A6F0]"
                                                />
                                            </th>

                                            <th className="p-4">
                                                Ürün
                                            </th>

                                            <th className="p-4">
                                                Birim Fiyat
                                            </th>

                                            <th className="p-4">
                                                Adet
                                            </th>

                                            <th className="p-4">
                                                Toplam
                                            </th>

                                            <th className="p-4">
                                                Sil
                                            </th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {cart.map((item) => (

                                            <tr
                                                key={item.product.id}
                                                className="border-b border-gray-200"
                                            >

                                                <td className="p-4">

                                                    <input
                                                        type="checkbox"
                                                        checked={item.checked}
                                                        onChange={() =>
                                                            dispatch(toggleChecked(item.product.id))
                                                        }
                                                        aria-label={`${item.product.name} ürününü seç`}
                                                        className="h-4 w-4 cursor-pointer accent-[#23A6F0]"
                                                    />

                                                </td>

                                                <td className="p-4">

                                                    <div className="flex items-center gap-4">

                                                        <img
                                                            src={item.product.images?.[0]?.url}
                                                            alt={item.product.name}
                                                            className="h-28 w-20 rounded object-cover"
                                                        />

                                                        <div className="flex max-w-[250px] flex-col gap-2">

                                                            <h3 className="font-bold text-[#252B42]">
                                                                {item.product.name}
                                                            </h3>

                                                            <p className="line-clamp-2 text-xs text-[#737373]">
                                                                {item.product.description}
                                                            </p>

                                                        </div>

                                                    </div>

                                                </td>

                                                <td className="whitespace-nowrap p-4 text-sm font-bold text-[#252B42]">

                                                    {formatPrice(item.product.price)}

                                                </td>

                                                <td className="p-4">

                                                    <div className="flex w-fit items-center rounded border border-gray-200">

                                                        <button
                                                            onClick={() =>
                                                                dispatch(decreaseCount(item.product.id))
                                                            }
                                                            disabled={item.count === 1}
                                                            aria-label="Ürün adedini azalt"
                                                            className="cursor-pointer p-2 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
                                                        >
                                                            <Minus size={16} />
                                                        </button>

                                                        <span className="min-w-[35px] text-center text-sm font-bold">
                                                            {item.count}
                                                        </span>

                                                        <button
                                                            onClick={() =>
                                                                dispatch(increaseCount(item.product.id))
                                                            }
                                                            aria-label="Ürün adedini artır"
                                                            className="cursor-pointer p-2 text-[#23A6F0] hover:bg-gray-100"
                                                        >
                                                            <Plus size={16} />
                                                        </button>

                                                    </div>

                                                </td>

                                                <td className="whitespace-nowrap p-4 font-bold text-[#23856D]">

                                                    {formatPrice(item.product.price * item.count)}

                                                </td>

                                                <td className="p-4">

                                                    <button
                                                        onClick={() =>
                                                            dispatch(removeFromCart(item.product.id))
                                                        }
                                                        aria-label="Ürünü sepetten sil"
                                                        className="cursor-pointer text-[#737373] transition-colors hover:text-red-500"
                                                    >
                                                        <Trash2 size={20} />
                                                    </button>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        )}

                        <div className="mt-6 flex items-center justify-between rounded-lg border border-gray-200 bg-white p-6">

                            <h2 className="text-lg font-bold text-[#252B42]">
                                Toplam Tutar
                            </h2>

                            <span className="text-2xl font-bold text-[#23856D]">
                                {formatPrice(totalPayment)}
                            </span>

                        </div>

                    </div>

                    <aside className="w-full shrink-0 lg:w-[300px]">

                        <OrderSummary totalPayment={totalPayment} />

                    </aside>

                </div>

            </div>

        </main>
    );
}

export default ShoppingCartPage;
