
import { User, Phone, MapPin, Pencil, Trash2 } from "lucide-react";

function AddressCard({
    address,
    selected,
    onSelect,
    onEdit,
    onDelete,
    groupName,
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
                        name={groupName}
                        checked={selected}
                        onChange={() => onSelect(address.id)}
                        className="accent-[#23A6F0]"
                    />

                    <span className="font-bold text-[#252B42]">
                        {address.title}
                    </span>
                </label>

                <div className="flex items-center gap-3">

                    <button
                        type="button"
                        onClick={() => onEdit(address)}
                        className="cursor-pointer text-[#737373] hover:text-[#23A6F0]"
                        aria-label="Adresi düzenle"
                    >
                        <Pencil size={17} />
                    </button>

                    <button
                        type="button"
                        onClick={() => onDelete(address.id)}
                        className="cursor-pointer text-red-500 hover:text-red-700"
                        aria-label="Adresi sil"
                    >
                        <Trash2 size={17} />
                    </button>

                </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-gray-200 pt-4 text-sm text-[#737373]">

                <div className="flex items-center gap-2">
                    <User size={17} />

                    <span className="font-medium text-[#252B42]">
                        {address.name} {address.surname}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <Phone size={17} />

                    <span>{address.phone}</span>
                </div>

                <div className="flex items-start gap-2">
                    <MapPin size={17} className="shrink-0" />

                    <div>
                        <p className="whitespace-pre-line">
                            {address.neighborhood}
                        </p>

                        <p className="mt-1 capitalize">
                            {address.district} / {address.city}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default AddressCard;
