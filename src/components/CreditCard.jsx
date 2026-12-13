
import { CreditCard as CreditCardIcon, Pencil, Trash2 } from "lucide-react";

function CreditCard({
    card,
    selected,
    onSelect,
    onEdit,
    onDelete,
}) {
    return (
        <div
            className={`rounded-lg border bg-white p-4 transition-colors ${
                selected
                    ? "border-[#23A6F0]"
                    : "border-gray-200"
            }`}
        >

            <div className="mb-4 flex items-center justify-between gap-3">

                <label className="flex cursor-pointer items-center gap-2">

                    <input
                        type="radio"
                        name="paymentCard"
                        checked={selected}
                        onChange={() => onSelect(card.id)}
                        className="accent-[#23A6F0]"
                    />

                    <span className="text-sm font-bold text-[#252B42]">
                        Kayıtlı Kart
                    </span>

                </label>

                <div className="flex items-center gap-3">

                    <button
                        type="button"
                        onClick={() => onEdit(card)}
                        className="cursor-pointer text-[#737373] hover:text-[#23A6F0]"
                        aria-label="Kartı düzenle"
                    >
                        <Pencil size={17} />
                    </button>

                    <button
                        type="button"
                        onClick={() => onDelete(card.id)}
                        className="cursor-pointer text-red-500 hover:text-red-700"
                        aria-label="Kartı sil"
                    >
                        <Trash2 size={17} />
                    </button>

                </div>

            </div>

            <div className="flex min-h-[170px] flex-col justify-between rounded-lg bg-[#252B42] p-4 text-white">

                <div className="flex items-center justify-between">

                    <span className="text-sm font-medium">
                        Banka / Kredi Kartı
                    </span>

                    <CreditCardIcon size={25} />

                </div>

                <div className="my-5 text-lg font-bold tracking-wider">
                    •••• •••• •••• {card.lastFour}
                </div>

                <div className="flex items-end justify-between gap-3">

                    <div>
                        <p className="mb-1 text-xs text-gray-300">
                            Kart Sahibi
                        </p>

                        <p className="text-sm font-medium uppercase">
                            {card.name_on_card}
                        </p>
                    </div>

                    <div>
                        <p className="mb-1 text-xs text-gray-300">
                            Son Kullanma
                        </p>

                        <p className="text-sm font-medium">
                            {String(card.expire_month).padStart(2, "0")}
                            /
                            {card.expire_year}
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default CreditCard;
