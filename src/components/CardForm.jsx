
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import {
    addCreditCard,
    updateCreditCard,
} from "../store/actions/clientActions";

function CardForm({ card, onClose }) {
    const dispatch = useDispatch();

    const [isLoading, setIsLoading] = useState(false);

    const currentYear = new Date().getFullYear();

    const months = Array.from(
        { length: 12 },
        (_, index) => index + 1
    );

    const years = Array.from(
        { length: 15 },
        (_, index) => currentYear + index
    );

    const {
        register,
        handleSubmit,
        reset,
        getValues,
        formState: { errors },
    } = useForm({
        defaultValues: {
            card_no: "",
            expire_month: "",
            expire_year: "",
            name_on_card: "",
        },
    });

    useEffect(() => {
        if (card) {
            reset({
                card_no: "",
                expire_month: card.expire_month,
                expire_year: card.expire_year,
                name_on_card: card.name_on_card,
            });
        } else {
            reset({
                card_no: "",
                expire_month: "",
                expire_year: "",
                name_on_card: "",
            });
        }
    }, [card, reset]);

    const onSubmit = async (data) => {
        setIsLoading(true);

        const cardData = {
            card_no: data.card_no.replace(/\s/g, ""),
            expire_month: Number(data.expire_month),
            expire_year: Number(data.expire_year),
            name_on_card: data.name_on_card.trim(),
        };

        try {
            if (card) {
                await dispatch(
                    updateCreditCard({
                        ...cardData,
                        id: card.id,
                    })
                );

                toast.success("Kart güncellendi.");
            } else {
                await dispatch(addCreditCard(cardData));

                toast.success("Kart eklendi.");
            }

            reset();
            onClose();

        } catch (error) {
            toast.error("Kart kaydedilemedi.");
        } finally {
            setIsLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-md border border-gray-300 p-3 outline-none focus:border-[#23A6F0]";

    const labelClass =
        "mb-1 block text-sm font-medium text-[#252B42]";

    const errorClass = "mt-1 text-xs text-red-500";

    return (
        <div className="rounded-lg border border-gray-200 bg-white p-6">

            <h2 className="mb-5 text-xl font-bold text-[#252B42]">
                {card ? "Kartı Düzenle" : "Yeni Kart Ekle"}
            </h2>

            <p className="mb-5 text-xs text-[#737373]">
                kartı bilgileri kullanınız.
            </p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-5"
            >

                <div>
                    <label className={labelClass}>
                        Kart Üzerindeki İsim
                    </label>

                    <input
                        type="text"
                        placeholder="Ad Soyad"
                        className={inputClass}
                        {...register("name_on_card", {
                            required: "Kart sahibi zorunludur.",
                            validate: (value) =>
                                value.trim().length > 0 ||
                                "Kart sahibi zorunludur.",
                        })}
                    />

                    {errors.name_on_card && (
                        <p className={errorClass}>
                            {errors.name_on_card.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>
                        Kart Numarası
                    </label>

                    <input
                        type="text"
                        inputMode="numeric"
                        maxLength={19}
                        placeholder="0000 0000 0000 0000"
                        className={inputClass}
                        {...register("card_no", {
                            required: "Kart numarası zorunludur.",
                            validate: (value) =>
                                /^\d{16}$/.test(
                                    value.replace(/\s/g, "")
                                ) ||
                                "Kart numarası 16 haneli olmalıdır.",
                        })}
                    />

                    {card && (
                        <p className="mt-1 text-xs text-[#737373]">
                            Kart numaranızı yeniden giriniz.
                        </p>
                    )}

                    {errors.card_no && (
                        <p className={errorClass}>
                            {errors.card_no.message}
                        </p>
                    )}
                </div>

                {/* Son kullanma tarihi */}

                <div>
                    <label className={labelClass}>
                        Son Kullanma Tarihi
                    </label>

                    <div className="grid grid-cols-2 gap-4">

                        <div>
                            <select
                                className={inputClass}
                                {...register("expire_month", {
                                    required: "Ay seçiniz.",
                                })}
                            >
                                <option value="">Ay</option>

                                {months.map((month) => (
                                    <option
                                        key={month}
                                        value={month}
                                    >
                                        {String(month).padStart(2, "0")}
                                    </option>
                                ))}
                            </select>

                            {errors.expire_month && (
                                <p className={errorClass}>
                                    {errors.expire_month.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <select
                                className={inputClass}
                                {...register("expire_year", {
                                    required: "Yıl seçiniz.",
                                    validate: (value) => {
                                        const now = new Date();

                                        const month = Number(
                                            getValues("expire_month")
                                        );

                                        const year = Number(value);

                                        return (
                                            year > now.getFullYear() ||
                                            (
                                                year === now.getFullYear() &&
                                                month >= now.getMonth() + 1
                                            ) ||
                                            "Kartın son kullanma tarihi geçmiş."
                                        );
                                    },
                                })}
                            >
                                <option value="">Yıl</option>

                                {years.map((year) => (
                                    <option
                                        key={year}
                                        value={year}
                                    >
                                        {year}
                                    </option>
                                ))}
                            </select>

                            {errors.expire_year && (
                                <p className={errorClass}>
                                    {errors.expire_year.message}
                                </p>
                            )}
                        </div>

                    </div>
                </div>

                <div className="flex justify-end gap-3">

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isLoading}
                        className="rounded-md border border-gray-300 px-5 py-3"
                    >
                        Vazgeç
                    </button>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="rounded-md bg-[#23A6F0] px-5 py-3 font-bold text-white hover:bg-[#198ACB] disabled:opacity-50"
                    >
                        {isLoading
                            ? "Kaydediliyor..."
                            : "Kartı Kaydet"}
                    </button>

                </div>

            </form>
        </div>
    );
}

export default CardForm;
