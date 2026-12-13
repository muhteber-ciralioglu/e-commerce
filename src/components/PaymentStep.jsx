
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Lock } from "lucide-react";
import { toast } from "react-toastify";

import CardForm from "./CardForm";
import CreditCard from "./CreditCard";
import PaymentOptions from "./PaymentOptions";

import {
    fetchCreditCards,
    deleteCreditCard,
} from "../store/actions/clientActions";

import {
    setPaymentCard,
    resetShoppingCart,
} from "../store/actions/shoppingCartActions";

import { createOrder } from "../store/actions/orderActions";

function PaymentStep({ totalPayment, onBack, onSuccess }) {
    const dispatch = useDispatch();

    const creditCards = useSelector(
        (state) => state.client.creditCards
    );

    const { cart, address, payment } = useSelector(
        (state) => state.shoppingCart
    );

    const { shippingAddressId } = address;
    const { cardId, installment } = payment;

    const [showForm, setShowForm] = useState(false);
    const [editingCard, setEditingCard] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const [cardNumber, setCardNumber] = useState("");
    const [ccv, setCcv] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const selectedCard = creditCards.find(
        (card) => card.id === cardId
    );

    const shippingPrice = totalPayment > 0 ? 29.99 : 0;
    const discount = totalPayment >= 150 ? shippingPrice : 0;
    const grandTotal = totalPayment + shippingPrice - discount;

    useEffect(() => {
        const loadCards = async () => {
            try {
                await dispatch(fetchCreditCards());
            } catch (error) {
                setLoadError(true);
                toast.error("Kartlar alınamadı.");
            } finally {
                setIsLoading(false);
            }
        };

        loadCards();
    }, [dispatch]);


    useEffect(() => {
        if (isLoading || loadError || cardId == null) return;

        const cardExists = creditCards.some(
            (card) => card.id === cardId
        );

        if (!cardExists) {
            dispatch(setPaymentCard(null));
        }
    }, [
        creditCards,
        cardId,
        isLoading,
        loadError,
        dispatch,
    ]);


    useEffect(() => {
        setCardNumber("");
        setCcv("");
    }, [cardId]);

    const handleAddCard = () => {
        setEditingCard(null);
        setShowForm(true);
    };

    const handleEditCard = (card) => {
        setEditingCard(card);
        setShowForm(true);
        setCardNumber("");
        setCcv("");
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditingCard(null);
    };

    const handleCardSelect = (selectedCardId) => {
        dispatch(setPaymentCard(selectedCardId));
    };

    const handleDeleteCard = async (selectedCardId) => {
        if (isDeleting || isSubmitting) return;

        const confirmed = window.confirm(
            "Bu kartı silmek istediğinize emin misiniz?"
        );

        if (!confirmed) return;

        setIsDeleting(true);

        try {
            await dispatch(deleteCreditCard(selectedCardId));

            if (cardId === selectedCardId) {
                dispatch(setPaymentCard(null));
            }

            if (editingCard?.id === selectedCardId) {
                handleCloseForm();
            }

            toast.success("Kart silindi.");

        } catch (error) {
            toast.error("Kart silinemedi.");
        } finally {
            setIsDeleting(false);
        }
    };


    const handleCreateOrder = async (event) => {
        event.preventDefault();

        if (isSubmitting) return;

        if (shippingAddressId == null) {
            toast.error("Lütfen teslimat adresi seçiniz.");
            return;
        }

        if (!selectedCard) {
            toast.error("Lütfen ödeme kartı seçiniz.");
            return;
        }

        if (installment == null) {
            toast.error("Lütfen ödeme seçeneğini seçiniz.");
            return;
        }

        const cleanCardNumber = cardNumber.replace(/\s/g, "");

        if (!/^\d{16}$/.test(cleanCardNumber)) {
            toast.error("Kart numarası 16 haneli olmalıdır.");
            return;
        }

        if (!cleanCardNumber.endsWith(selectedCard.lastFour)) {
            toast.error("Kart numarası seçilen kartla eşleşmiyor.");
            return;
        }

        if (!/^\d{3}$/.test(ccv)) {
            toast.error("Güvenlik kodu 3 haneli olmalıdır.");
            return;
        }

        const selectedProducts = cart.filter(
            (item) => item.checked
        );

        if (selectedProducts.length === 0) {
            toast.error("Sepetinizde seçili ürün bulunmamaktadır.");
            return;
        }

        const now = new Date();

        const expireYear = Number(selectedCard.expire_year);
        const expireMonth = Number(selectedCard.expire_month);

        if (
            expireYear < now.getFullYear() ||
            (
                expireYear === now.getFullYear() &&
                expireMonth < now.getMonth() + 1
            )
        ) {
            toast.error("Kartın son kullanma tarihi geçmiş.");
            return;
        }

        const localDate = new Date(
            now.getTime() - now.getTimezoneOffset() * 60000
        );

        const orderData = {
            address_id: Number(shippingAddressId),
            order_date: localDate.toISOString().slice(0, 19),
            card_no: Number(cleanCardNumber),
            card_name: selectedCard.name_on_card,
            card_expire_month: expireMonth,
            card_expire_year: expireYear,
            card_ccv: Number(ccv),
            price: Number(grandTotal.toFixed(2)),

            products: selectedProducts.map((item) => ({
                product_id: Number(item.product.id),
                count: item.count,
                detail: item.detail || [
                    item.color,
                    item.size,
                ].filter(Boolean).join(" - "),
            })),
        };

        setIsSubmitting(true);

        try {
            const response = await dispatch(
                createOrder(orderData)
            );

            setCardNumber("");
            setCcv("");

            dispatch(resetShoppingCart());

            toast.success("Tebrikler! Siparişiniz oluşturuldu.");

            onSuccess(response.id);

        } catch (error) {
            setCcv("");
            toast.error("Sipariş oluşturulamadı.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const formatPrice = (price) => {
        return price.toLocaleString("tr-TR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }) + " TL";
    };

    return (
        <section className="flex w-full flex-col gap-6">

            <div className="rounded-lg border border-gray-200 bg-white p-5">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                    <h2 className="text-xl font-bold text-[#252B42]">
                        Ödeme Bilgileri
                    </h2>

                    <button
                        type="button"
                        onClick={handleAddCard}
                        disabled={
                            isLoading ||
                            loadError ||
                            isDeleting ||
                            isSubmitting
                        }
                        className="flex cursor-pointer items-center gap-2 font-medium text-[#23A6F0] disabled:opacity-50"
                    >
                        <Plus size={20} />
                        Yeni Kart Ekle
                    </button>

                </div>

                <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">

                   
                    <div className="flex min-w-0 flex-col gap-4">

                        <h3 className="font-bold text-[#252B42]">
                            Kayıtlı Kartlarım
                        </h3>

                        {isLoading ? (

                            <div className="flex justify-center py-10">
                                <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#23A6F0]"></div>
                            </div>

                        ) : loadError ? (

                            <p className="py-5 text-sm text-red-500">
                                Kartlar yüklenemedi.
                            </p>

                        ) : creditCards.length === 0 ? (

                            <div className="rounded-md border border-gray-200 p-5 text-center">

                                <p className="mb-4 text-sm text-[#737373]">
                                    Henüz kayıtlı kartınız bulunmamaktadır.
                                </p>

                                <button
                                    type="button"
                                    onClick={handleAddCard}
                                    className="font-bold text-[#23A6F0]"
                                >
                                    Yeni Kart Ekle
                                </button>

                            </div>

                        ) : (

                            creditCards.map((card) => (
                                <CreditCard
                                    key={card.id}
                                    card={card}
                                    selected={cardId === card.id}
                                    onSelect={handleCardSelect}
                                    onEdit={handleEditCard}
                                    onDelete={handleDeleteCard}
                                />
                            ))

                        )}

                    </div>

                  
                    <div className="min-w-0">

                        {!isLoading && !loadError && (
                            <PaymentOptions
                                totalPayment={totalPayment}
                            />
                        )}

                    </div>

                </div>

            </div>

         
            {showForm && (
                <CardForm
                    card={editingCard}
                    onClose={handleCloseForm}
                />
            )}

       
            {selectedCard && !showForm && (

                <form
                    onSubmit={handleCreateOrder}
                    className="flex flex-col gap-5 rounded-lg border border-gray-200 bg-white p-5"
                >

                    <h2 className="text-xl font-bold text-[#252B42]">
                        Kart Bilgilerini Doğrula
                    </h2>

                    <div>

                        <label className="mb-2 block text-sm font-medium text-[#252B42]">
                            Kart Numarası
                        </label>

                        <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="off"
                            maxLength={16}
                            value={cardNumber}
                            disabled={isSubmitting}
                            onChange={(event) =>
                                setCardNumber(
                                    event.target.value.replace(/\D/g, "")
                                )
                            }
                            placeholder={`•••• •••• •••• ${selectedCard.lastFour}`}
                            className="w-full rounded-md border border-gray-300 p-3 outline-none focus:border-[#23A6F0]"
                        />

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-medium text-[#252B42]">
                            CCV / Güvenlik Kodu
                        </label>

                        <input
                            type="password"
                            inputMode="numeric"
                            autoComplete="off"
                            maxLength={3}
                            value={ccv}
                            disabled={isSubmitting}
                            onChange={(event) =>
                                setCcv(
                                    event.target.value.replace(/\D/g, "")
                                )
                            }
                            placeholder="•••"
                            className="w-full rounded-md border border-gray-300 p-3 outline-none focus:border-[#23A6F0]"
                        />

                    </div>

                    <button
                        type="submit"
                        disabled={
                            isSubmitting ||
                            isDeleting ||
                            isLoading ||
                            loadError ||
                            installment == null ||
                            cardNumber.length !== 16 ||
                            ccv.length !== 3 ||
                            totalPayment <= 0
                        }
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#23A6F0] py-4 font-bold text-white hover:bg-[#198ACB] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Lock size={18} />

                        {isSubmitting
                            ? "Sipariş Oluşturuluyor..."
                            : `Ödeme Yap - ${formatPrice(grandTotal)}`}
                    </button>

                </form>

            )}

            <button
                type="button"
                onClick={onBack}
                disabled={showForm || isDeleting || isSubmitting}
                className="self-start font-bold text-[#23A6F0] disabled:opacity-50"
            >
                ← Adres Bilgilerine Dön
            </button>

        </section>
    );
}

export default PaymentStep;
