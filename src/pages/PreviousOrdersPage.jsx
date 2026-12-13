
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import { Package, ShoppingBag } from "lucide-react";

import { fetchOrders } from "../store/actions/orderActions";
import OrderTable from "../components/OrderTable";

function PreviousOrdersPage() {
    const dispatch = useDispatch();
    const history = useHistory();

    const orders = useSelector(
        (state) => state.client.orders
    );

    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);

    useEffect(() => {
        const loadOrders = async () => {
            try {
                await dispatch(fetchOrders());
            } catch (error) {
                setLoadError(true);
            } finally {
                setIsLoading(false);
            }
        };

        loadOrders();
    }, [dispatch]);

    const sortedOrders = [...orders].sort(
        (a, b) =>
            new Date(b.order_date) - new Date(a.order_date)
    );

    return (
        <main className="min-h-screen bg-[#FAFAFA] px-4 py-10">

            <div className="mx-auto max-w-7xl">


                <div className="mb-8">

                    <div className="mb-2 flex items-center gap-3">

                        <Package
                            size={28}
                            className="text-[#23A6F0]"
                        />

                        <h1 className="text-2xl font-bold text-[#252B42]">
                            Siparişlerim
                        </h1>

                    </div>

                    <p className="text-sm text-[#737373]">
                        Geçmiş siparişlerinizi ve sipariş
                        detaylarınızı görüntüleyebilirsiniz.
                    </p>

                </div>

                {isLoading ? (

                    <div className="flex justify-center py-20">

                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-[#23A6F0]"></div>

                    </div>

                ) : loadError ? (

          
                    <div className="rounded-lg border border-gray-200 bg-white p-10 text-center">

                        <p className="font-medium text-red-500">
                            Siparişleriniz yüklenemedi.
                            Lütfen daha sonra tekrar deneyiniz.
                        </p>

                    </div>

                ) : orders.length === 0 ? (

                    <div className="flex flex-col items-center gap-5 rounded-lg border border-gray-200 bg-white p-12 text-center">

                        <ShoppingBag
                            size={64}
                            className="text-gray-300"
                        />

                        <h2 className="text-xl font-bold text-[#252B42]">
                            Henüz siparişiniz bulunmamaktadır.
                        </h2>

                        <p className="text-sm text-[#737373]">
                            Alışverişe başlayarak ilk
                            siparişinizi oluşturabilirsiniz.
                        </p>

                        <button
                            type="button"
                            onClick={() => history.push("/")}
                            className="cursor-pointer rounded-md bg-[#23A6F0] px-8 py-3 font-bold text-white hover:bg-[#198ACB]"
                        >
                            Alışverişe Başla
                        </button>

                    </div>

                ) : (

                   
                    <OrderTable orders={sortedOrders} />

                )}

            </div>

        </main>
    );
}

export default PreviousOrdersPage;
