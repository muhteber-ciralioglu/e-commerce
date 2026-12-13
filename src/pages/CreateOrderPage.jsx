
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, ChevronRight } from "lucide-react";
import { toast } from "react-toastify";

import AddressCard from "../components/AddressCard";
import AddressForm from "../components/AddressForm";
import OrderSummary from "../components/OrderSummary";
import PaymentStep from "../components/PaymentStep";
import { useHistory } from "react-router-dom";

import {
    fetchAddresses,
    deleteAddress,
} from "../store/actions/clientActions";

import {
    setShippingAddress,
    setReceiptAddress,
} from "../store/actions/shoppingCartActions";

function CreateOrderPage() {
    const dispatch = useDispatch();
    const history = useHistory();

    const addressList = useSelector(
        (state) => state.client.addressList
    );

    const { cart, address } = useSelector(
        (state) => state.shoppingCart
    );

    const { shippingAddressId, receiptAddressId } = address;

    const [showForm, setShowForm] = useState(false);
    const [editingAddress, setEditingAddress] = useState(null);
    const [sameAddress, setSameAddress] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [step, setStep] = useState(1);

    const totalPayment = cart
        .filter((item) => item.checked)
        .reduce(
            (total, item) =>
                total + item.product.price * item.count,
            0
        );

    useEffect(() => {
        const loadAddresses = async () => {
            try {
                await dispatch(fetchAddresses());
            } catch (error) {
                setLoadError(true);
                toast.error("Adresler alınamadı.");
            } finally {
                setIsLoading(false);
            }
        };

        loadAddresses();
    }, [dispatch]);

    useEffect(() => {
        if (isLoading || loadError) return;

        const shippingExists = addressList.some(
            (item) => item.id === shippingAddressId
        );

        const receiptExists = addressList.some(
            (item) => item.id === receiptAddressId
        );

        if (!shippingExists) {
            dispatch(setShippingAddress(null));
        }

        if (!receiptExists) {
            dispatch(setReceiptAddress(null));
        }
    }, [
        addressList,
        shippingAddressId,
        receiptAddressId,
        isLoading,
        loadError,
        dispatch,
    ]);

    useEffect(() => {
        if (sameAddress) {
            dispatch(setReceiptAddress(shippingAddressId));
        }
    }, [sameAddress, shippingAddressId, dispatch]);

    const handleAddAddress = () => {
        setEditingAddress(null);
        setShowForm(true);
    };

    const handleEditAddress = (selectedAddress) => {
        setEditingAddress(selectedAddress);
        setShowForm(true);
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditingAddress(null);
    };

    const handleDeleteAddress = async (addressId) => {
        const confirmed = window.confirm(
            "Bu adresi silmek istediğinize emin misiniz?"
        );

        if (!confirmed) return;

        try {
            await dispatch(deleteAddress(addressId));

            if (shippingAddressId === addressId) {
                dispatch(setShippingAddress(null));
            }

            if (receiptAddressId === addressId) {
                dispatch(setReceiptAddress(null));
            }

            if (editingAddress?.id === addressId) {
                handleCloseForm();
            }

            toast.success("Adres silindi.");

        } catch (error) {
            toast.error("Adres silinemedi.");
        }
    };

    const handleShippingSelect = (addressId) => {
        dispatch(setShippingAddress(addressId));

        if (sameAddress) {
            dispatch(setReceiptAddress(addressId));
        }
    };

    const handleContinue = () => {
        const shippingExists = addressList.some(
            (item) => item.id === shippingAddressId
        );

        const receiptExists = addressList.some(
            (item) => item.id === receiptAddressId
        );

        if (!shippingExists) {
            toast.error("Lütfen teslimat adresi seçiniz.");
            return;
        }

        if (!receiptExists) {
            toast.error("Lütfen fatura adresi seçiniz.");
            return;
        }

        if (!cart.some((item) => item.checked)) {
            toast.error("Sipariş için ürün seçiniz.");
            return;
        }

        setStep(2);
    };

    const handleOrderSuccess = (orderId) => {
        history.replace("/order-success", {
            orderId: orderId,
        });
    };

    return (
        <main className="min-h-screen bg-[#FAFAFA] px-4 py-10">

            <div className="mx-auto max-w-7xl">

                <h1 className="mb-6 text-2xl font-bold text-[#252B42]">
                    Sipariş Oluştur
                </h1>

                <div className="mb-6 grid grid-cols-2 gap-3">

                    <button
                        type="button"
                        onClick={() => setStep(1)}
                        className={`rounded-lg border bg-white p-5 text-left ${
                            step === 1
                                ? "border-[#23A6F0]"
                                : "border-gray-200"
                        }`}
                    >
                        <span className="text-sm text-[#737373]">
                            1. Adım
                        </span>

                        <h2 className="font-bold text-[#252B42]">
                            Adres Bilgileri
                        </h2>
                    </button>

                    <div
                        className={`rounded-lg border bg-white p-5 ${
                            step === 2
                                ? "border-[#23A6F0]"
                                : "border-gray-200"
                        }`}
                    >
                        <span className="text-sm text-[#737373]">
                            2. Adım
                        </span>

                        <h2 className="font-bold text-[#252B42]">
                            Ödeme Bilgileri
                        </h2>
                    </div>

                </div>

                <div className="flex flex-col items-start gap-6 lg:flex-row">

                    <div className="flex w-full min-w-0 flex-1 flex-col gap-6">

                        {step === 1 && (
                            <>
                                <section className="rounded-lg border border-gray-200 bg-white p-5">

                                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                                        <h2 className="text-xl font-bold text-[#252B42]">
                                            Teslimat Adresi
                                        </h2>

                                        <button
                                            type="button"
                                            onClick={handleAddAddress}
                                            className="flex cursor-pointer items-center gap-2 font-medium text-[#23A6F0]"
                                        >
                                            <Plus size={20} />
                                            Yeni Adres Ekle
                                        </button>

                                    </div>

                                    {isLoading ? (
                                        <div className="flex justify-center py-10">
                                            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#23A6F0]"></div>
                                        </div>
                                    ) : loadError ? (
                                        <p className="py-5 text-red-500">
                                            Adresler yüklenemedi.
                                        </p>
                                    ) : addressList.length === 0 ? (
                                        <p className="py-5 text-[#737373]">
                                            Henüz kayıtlı adresiniz bulunmamaktadır.
                                        </p>
                                    ) : (
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                            {addressList.map((item) => (
                                                <AddressCard
                                                    key={item.id}
                                                    address={item}
                                                    selected={
                                                        shippingAddressId === item.id
                                                    }
                                                    groupName="shipping"
                                                    onSelect={handleShippingSelect}
                                                    onEdit={handleEditAddress}
                                                    onDelete={handleDeleteAddress}
                                                />
                                            ))}

                                        </div>
                                    )}

                                    <label className="mt-6 flex cursor-pointer items-center gap-2 text-sm text-[#252B42]">

                                        <input
                                            type="checkbox"
                                            checked={sameAddress}
                                            onChange={(e) =>
                                                setSameAddress(e.target.checked)
                                            }
                                            className="accent-[#23A6F0]"
                                        />

                                        Fatura adresim teslimat adresimle aynı olsun.

                                    </label>

                                </section>

                                {!sameAddress && (
                                    <section className="rounded-lg border border-gray-200 bg-white p-5">

                                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                                            <h2 className="text-xl font-bold text-[#252B42]">
                                                Fatura Adresi
                                            </h2>

                                            <button
                                                type="button"
                                                onClick={handleAddAddress}
                                                className="flex cursor-pointer items-center gap-2 font-medium text-[#23A6F0]"
                                            >
                                                <Plus size={20} />
                                                Yeni Adres Ekle
                                            </button>

                                        </div>

                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                            {addressList.map((item) => (
                                                <AddressCard
                                                    key={item.id}
                                                    address={item}
                                                    selected={
                                                        receiptAddressId === item.id
                                                    }
                                                    groupName="receipt"
                                                    onSelect={(id) =>
                                                        dispatch(setReceiptAddress(id))
                                                    }
                                                    onEdit={handleEditAddress}
                                                    onDelete={handleDeleteAddress}
                                                />
                                            ))}

                                        </div>

                                    </section>
                                )}

                                {showForm && (
                                    <AddressForm
                                        address={editingAddress}
                                        onClose={handleCloseForm}
                                    />
                                )}

                                <button
                                    type="button"
                                    onClick={handleContinue}
                                    disabled={isLoading || loadError || showForm}
                                    className="flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#23A6F0] py-4 font-bold text-white hover:bg-[#198ACB] disabled:opacity-50"
                                >
                                    Kaydet ve Devam Et
                                    <ChevronRight size={20} />
                                </button>

                            </>
                        )}


                        {step === 2 && (
                            <PaymentStep
                                totalPayment={totalPayment}
                                onBack={() => setStep(1)}
                                onSuccess={handleOrderSuccess}
                            />
                        )}

                    </div>

                    <aside className="w-full shrink-0 lg:w-[300px]">

                        <OrderSummary
                            totalPayment={totalPayment}
                            showButton={false}
                        />

                    </aside>

                </div>

            </div>

        </main>
    );
}

export default CreateOrderPage;
