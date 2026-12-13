
import { ChevronRight } from "lucide-react";
import { useHistory } from "react-router-dom";

function OrderSummary({ totalPayment, showButton = true }) {

    const history = useHistory();

    const shippingPrice = totalPayment > 0 ? 29.99 : 0;

    const discount = totalPayment >= 150 ? shippingPrice : 0;

    const grandTotal = totalPayment + shippingPrice - discount;

    const formatPrice = (price) => {
        return price.toLocaleString("tr-TR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }) + " TL";
    };

    return (
        <div className="flex w-full flex-col gap-4">

            <div className="rounded-lg border border-gray-200 bg-white p-5">

                <h2 className="mb-5 text-xl font-bold text-[#252B42]">
                    Sipariş Özeti
                </h2>

                <div className="flex flex-col gap-4 text-sm text-[#737373]">

                    <div className="flex items-center justify-between">
                        <span>Ürünlerin Toplamı</span>

                        <span className="font-bold text-[#252B42]">
                            {formatPrice(totalPayment)}
                        </span>
                    </div>

                    <div className="flex items-center justify-between">
                        <span>Kargo Ücreti</span>

                        <span className="font-bold text-[#252B42]">
                            {formatPrice(shippingPrice)}
                        </span>
                    </div>

                    <div className="flex items-center justify-between">
                        <span>İndirim</span>

                        <span className="font-bold text-[#23856D]">
                            -{formatPrice(discount)}
                        </span>
                    </div>

                </div>

                <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-5">

                    <span className="font-bold text-[#252B42]">
                        Genel Toplam
                    </span>

                    <span className="text-xl font-bold text-[#23856D]">
                        {formatPrice(grandTotal)}
                    </span>

                </div>

            </div>

            {showButton && (
                <button
                    type="button"
                    onClick={() => history.push("/order")}
                    disabled={totalPayment <= 0}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#23A6F0] py-4 font-bold text-white transition-colors hover:bg-[#198ACB] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Siparişi Oluştur
                    <ChevronRight size={20} />
                </button>
            )}

        </div>
    );
}

export default OrderSummary;
