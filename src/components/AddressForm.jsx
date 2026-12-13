
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import { cities } from "../data/cities";
import {
    addAddress,
    updateAddress,
} from "../store/actions/clientActions";

function AddressForm({ address, onClose }) {
    const dispatch = useDispatch();

    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            title: "",
            name: "",
            surname: "",
            phone: "",
            city: "",
            district: "",
            neighborhood: "",
            address: "",
        },
    });

    useEffect(() => {
        if (address) {
            const [neighborhood, ...details] =
                (address.neighborhood || "").split("\n");

            reset({
                title: address.title || "",
                name: address.name || "",
                surname: address.surname || "",
                phone: address.phone || "",
                city: address.city || "",
                district: address.district || "",
                neighborhood: neighborhood,
                address: details.join("\n"),
            });
        } else {
            reset({
                title: "",
                name: "",
                surname: "",
                phone: "",
                city: "",
                district: "",
                neighborhood: "",
                address: "",
            });
        }
    }, [address, reset]);

    const onSubmit = async (data) => {
        setIsLoading(true);

        const addressData = {
            title: data.title,
            name: data.name,
            surname: data.surname,
            phone: data.phone,
            city: data.city,
            district: data.district,
            neighborhood:
                data.neighborhood + "\n" + data.address,
        };

        try {
            if (address) {
                await dispatch(
                    updateAddress({
                        ...addressData,
                        id: address.id,
                    })
                );

                toast.success("Adres güncellendi.");
            } else {
                await dispatch(addAddress(addressData));

                toast.success("Adres eklendi.");
            }

            onClose();

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Adres kaydedilemedi."
            );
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

            <h2 className="mb-6 text-xl font-bold text-[#252B42]">
                {address ? "Adresi Düzenle" : "Yeni Adres Ekle"}
            </h2>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-4"
            >

                <div>
                    <label className={labelClass}>
                        Adres Başlığı
                    </label>

                    <input
                        className={inputClass}
                        placeholder="Ev adresi"
                        {...register("title", {
                            required: "Adres başlığı zorunludur.",
                        })}
                    />

                    {errors.title && (
                        <p className={errorClass}>
                            {errors.title.message}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div>
                        <label className={labelClass}>Ad</label>

                        <input
                            className={inputClass}
                            {...register("name", {
                                required: "Ad zorunludur.",
                            })}
                        />

                        {errors.name && (
                            <p className={errorClass}>
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className={labelClass}>Soyad</label>

                        <input
                            className={inputClass}
                            {...register("surname", {
                                required: "Soyad zorunludur.",
                            })}
                        />

                        {errors.surname && (
                            <p className={errorClass}>
                                {errors.surname.message}
                            </p>
                        )}
                    </div>

                </div>

                <div>
                    <label className={labelClass}>Telefon</label>

                    <input
                        type="tel"
                        placeholder="05XXXXXXXXX"
                        className={inputClass}
                        {...register("phone", {
                            required: "Telefon zorunludur.",
                            pattern: {
                                value: /^05\d{9}$/,
                                message:
                                    "Geçerli bir telefon numarası giriniz.",
                            },
                        })}
                    />

                    {errors.phone && (
                        <p className={errorClass}>
                            {errors.phone.message}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div>
                        <label className={labelClass}>İl</label>

                        <select
                            className={inputClass}
                            {...register("city", {
                                required: "İl seçiniz.",
                            })}
                        >
                            <option value="">İl seçiniz</option>

                            {cities.map((city) => (
                                <option
                                    key={city}
                                    value={city.toLocaleLowerCase("tr-TR")}
                                >
                                    {city}
                                </option>
                            ))}
                        </select>

                        {errors.city && (
                            <p className={errorClass}>
                                {errors.city.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className={labelClass}>İlçe</label>

                        <input
                            className={inputClass}
                            {...register("district", {
                                required: "İlçe zorunludur.",
                            })}
                        />

                        {errors.district && (
                            <p className={errorClass}>
                                {errors.district.message}
                            </p>
                        )}
                    </div>

                </div>

                <div>
                    <label className={labelClass}>Mahalle</label>

                    <input
                        className={inputClass}
                        {...register("neighborhood", {
                            required: "Mahalle zorunludur.",
                        })}
                    />

                    {errors.neighborhood && (
                        <p className={errorClass}>
                            {errors.neighborhood.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>Açık Adres</label>

                    <textarea
                        rows={4}
                        className={inputClass}
                        placeholder="Cadde, sokak, bina ve daire numarası"
                        {...register("address", {
                            required: "Açık adres zorunludur.",
                        })}
                    />

                    {errors.address && (
                        <p className={errorClass}>
                            {errors.address.message}
                        </p>
                    )}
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
                        className="rounded-md bg-[#23A6F0] px-5 py-3 font-bold text-white disabled:opacity-50"
                    >
                        {isLoading
                            ? "Kaydediliyor..."
                            : "Adresi Kaydet"}
                    </button>

                </div>

            </form>
        </div>
    );
}

export default AddressForm;
