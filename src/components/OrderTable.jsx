
import { useState, Fragment } from "react";
import {
    ChevronDown,
    ChevronUp,
    CreditCard,
    Package,
} from "lucide-react";

function OrderTable({ orders }) {
    const [expandedOrders, setExpandedOrders] = useState([]);

    const toggleOrder = (orderId) => {
        setExpandedOrders((prev) =>
            prev.includes(orderId)
                ? prev.filter((id) => id !== orderId)
                : [...prev, orderId]
        );
    };

    const formatPrice = (price) => {
        return Number(price).toLocaleString("tr-TR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }) + " TL";
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("tr-TR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    };

    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">

            <table className="w-full min-w-[650px] text-left text-sm">

                <thead className="bg-[#F5F5F5] text-[#252B42]">

                    <tr>
                        <th className="p-4">Sipariş No</th>
                        <th className="p-4">Sipariş Tarihi</th>
                        <th className="p-4">Ürün Adedi</th>
                        <th className="p-4">Toplam Tutar</th>
                        <th className="p-4">Detaylar</th>
                    </tr>

                </thead>

                <tbody>

                    {orders.map((order) => {

                        const isExpanded = expandedOrders.includes(
                            order.id
                        );

                        const totalCount = order.products.reduce(
                            (total, product) =>
                                total + Number(product.count),
                            0
                        );

                        return (
                            <Fragment key={order.id}>

                                <tr className="border-t border-gray-200">

                                    <td className="p-4 font-bold text-[#23A6F0]">
                                        #{order.id}
                                    </td>

                                    <td className="p-4 text-[#737373]">
                                        {formatDate(order.order_date)}
                                    </td>

                                    <td className="p-4 text-[#737373]">
                                        {totalCount} Adet
                                    </td>

                                    <td className="p-4 font-bold text-[#23856D]">
                                        {formatPrice(order.price)}
                                    </td>

                                    <td className="p-4">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                toggleOrder(order.id)
                                            }
                                            aria-expanded={isExpanded}
                                            className="flex cursor-pointer items-center gap-2 font-medium text-[#23A6F0]"
                                        >
                                            {isExpanded
                                                ? "Gizle"
                                                : "Görüntüle"}

                                            {isExpanded ? (
                                                <ChevronUp size={18} />
                                            ) : (
                                                <ChevronDown size={18} />
                                            )}
                                        </button>

                                    </td>

                                </tr>

                                {isExpanded && (

                                    <tr className="border-t border-gray-200">

                                        <td colSpan={5} className="bg-[#FAFAFA] p-5">

                                            <div className="flex flex-col gap-5">

                                                <div className="flex items-center gap-2">

                                                    <Package
                                                        size={22}
                                                        className="text-[#23A6F0]"
                                                    />

                                                    <h3 className="text-lg font-bold text-[#252B42]">
                                                        Sipariş Detayları
                                                    </h3>

                                                </div>

                                                {order.products.map((product, index) => (

                                                    <div
                                                        key={`${product.id}-${index}`}
                                                        className="flex flex-wrap items-center gap-5 rounded-md border border-gray-200 bg-white p-4"
                                                    >

                                                        {product.images?.[0]?.url ? (

                                                            <img
                                                                src={product.images[0].url}
                                                                alt={product.name}
                                                                loading="lazy"
                                                                className="h-24 w-20 rounded-md object-cover"
                                                            />

                                                        ) : (

                                                            <div className="flex h-24 w-20 items-center justify-center rounded-md bg-gray-100">
                                                                <Package
                                                                    size={30}
                                                                    className="text-gray-400"
                                                                />
                                                            </div>

                                                        )}

                                                   
                                                        <div className="min-w-[180px] flex-1">

                                                            <h4 className="mb-2 font-bold text-[#252B42]">
                                                                {product.name}
                                                            </h4>

                                                            <p className="mb-2 text-sm text-[#737373]">
                                                                {product.description}
                                                            </p>

                                                            <p className="text-sm text-[#737373]">
                                                                Adet: {product.count}
                                                            </p>

                                                        </div>

                                                   
                                                        <div className="flex flex-col gap-2 text-right">

                                                            <p className="text-sm text-[#737373]">
                                                                Birim Fiyat
                                                            </p>

                                                            <p className="font-medium text-[#252B42]">
                                                                {formatPrice(product.price)}
                                                            </p>

                                                            <p className="font-bold text-[#23856D]">
                                                                {formatPrice(
                                                                    product.price *
                                                                    product.count
                                                                )}
                                                            </p>

                                                        </div>

                                                    </div>

                                                ))}

                                           
                                                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-5">

                                                    <div className="flex items-center gap-3 text-[#737373]">

                                                        <CreditCard size={24} />

                                                        <div>

                                                            <p className="text-xs">
                                                                Ödeme Kartı
                                                            </p>

                                                            <p className="font-medium text-[#252B42]">
                                                                {order.lastFour
                                                                    ? `•••• •••• •••• ${order.lastFour}`
                                                                    : "Bilgi bulunamadı"}
                                                            </p>

                                                        </div>

                                                    </div>

                                                    <div className="text-right">

                                                        <p className="mb-1 text-sm text-[#737373]">
                                                            Sipariş Toplamı
                                                        </p>

                                                        <p className="text-xl font-bold text-[#23856D]">
                                                            {formatPrice(order.price)}
                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                        </td>

                                    </tr>

                                )}

                            </Fragment>
                        );
                    })}

                </tbody>

            </table>

        </div>
    );
}

export default OrderTable;
