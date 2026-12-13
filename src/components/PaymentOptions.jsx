
import { useDispatch, useSelector } from "react-redux";
import { setInstallment } from "../store/actions/shoppingCartActions";

function PaymentOptions({ totalPayment }) {
    const dispatch = useDispatch();

    const { cardId, installment } = useSelector(
        (state) => state.shoppingCart.payment
    );

    const shippingPrice = totalPayment > 0 ? 29.99 : 0;

    const discount = totalPayment >= 150 ? shippingPrice : 0;

    const grandTotal = totalPayment + shippingPrice - discount;

    const paymentOptions = [
        {
            installment: 1,
            monthlyPayment: grandTotal,
        },
    ];

    const formatPrice = (price) => {
        return price.toLocaleString("tr-TR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }) + " TL";
    };

    return (
        <section className="flex w-full flex-col gap-4">

            <div>
                <h2 className="text-xl font-bold text-[#252B42]">
                    Taksit Seçenekleri
                </h2>

                <p className="mt-1 text-sm text-[#737373]">
                    Kartınıza uygun taksit seçeneğini seçiniz.
                </p>
            </div>

            {cardId == null ? (
                <div className="rounded-md border border-gray-200 bg-white p-5 text-sm text-[#737373]">
                    Taksit seçeneklerini görüntülemek için
                    lütfen bir kart seçiniz.
                </div>
            ) : (
                <div className="overflow-hidden rounded-md border border-gray-200">

                    <table className="w-full text-left text-sm">

                        <thead className="bg-[#F5F5F5] text-[#252B42]">

                            <tr>
                                <th className="border-b border-gray-200 p-4">
                                    Taksit Sayısı
                                </th>

                                <th className="border-b border-l border-gray-200 p-4">
                                    Aylık Ödeme
                                </th>
                            </tr>

                        </thead>

                        <tbody className="bg-white">

                            {paymentOptions.map((option) => (
                                <tr key={option.installment}>

                                    <td className="p-4">

                                        <label className="flex cursor-pointer items-center gap-2">

                                            <input
                                                type="radio"
                                                name="installment"
                                                checked={
                                                    installment ===
                                                    option.installment
                                                }
                                                onChange={() =>
                                                    dispatch(
                                                        setInstallment(
                                                            option.installment
                                                        )
                                                    )
                                                }
                                                className="accent-[#23A6F0]"
                                            />

                                            <span className="font-medium text-[#23A6F0]">
                                                {option.installment === 1
                                                    ? "Tek Çekim"
                                                    : `${option.installment} Taksit`}
                                            </span>

                                        </label>

                                    </td>

                                    <td className="border-l border-gray-200 p-4 font-medium text-[#23A6F0]">
                                        {formatPrice(option.monthlyPayment)}
                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>
            )}

        </section>
    );
}

export default PaymentOptions;
