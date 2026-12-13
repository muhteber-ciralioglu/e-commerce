
import { CheckCircle, ShoppingBag } from "lucide-react";
import { useHistory, useLocation, Redirect } from "react-router-dom";

function OrderSuccessPage() {
    const history = useHistory();
    const location = useLocation();

    const orderId = location.state?.orderId;

    if (orderId == null) {
        return <Redirect to="/" />;
    }

    return (
        <main className="flex min-h-[70vh] items-center justify-center bg-[#FAFAFA] px-4 py-12">

            <div className="flex w-full max-w-lg flex-col items-center gap-6 rounded-lg border border-gray-200 bg-white p-10 text-center shadow-sm">

                <CheckCircle
                    size={80}
                    className="text-[#23856D]"
                />

                <h1 className="text-3xl font-bold text-[#252B42]">
                    Tebrikler!
                </h1>

                <h2 className="text-xl font-bold text-[#252B42]">
                    Siparişiniz Başarıyla Oluşturuldu.
                </h2>

                <p className="text-[#737373]">
                    Bizi tercih ettiğiniz için teşekkür ederiz.
                </p>

                <div className="w-full rounded-md bg-[#FAFAFA] p-5">

                    <p className="mb-2 text-sm text-[#737373]">
                        Sipariş Numaranız
                    </p>

                    <p className="text-2xl font-bold text-[#23856D]">
                        #{orderId}
                    </p>

                </div>

                <button
                    type="button"
                    onClick={() => history.replace("/")}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#23A6F0] py-4 font-bold text-white transition-colors hover:bg-[#198ACB]"
                >
                    <ShoppingBag size={20} />
                    Alışverişe Devam Et
                </button>

            </div>

        </main>
    );
}

export default OrderSuccessPage;
