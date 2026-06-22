import { motion } from "framer-motion";

export default function ProductItem({
    product,
    onIncrease,
    onDecrease,
    onDelete
}) {
    const outOfStock = product.quantity === 0;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
                rotate: 360,
                y: -80,
                scale: 0,
                opacity: 0,
                filter: "blur(6px)",
                transition: { duration: 0.6 }
            }}
            className={`flex items-center justify-between rounded-xl p-4 border
        ${outOfStock
                    ? "bg-white/5 border-white/5 opacity-50"
                    : "bg-white/10 border-white/10"
                }`}
        >
            {/* SOL BİLGİ */}
            <div className="max-w-[60%] overflow-hidden">

                <p
                    className="text-white font-semibold truncate"
                    title={product.brand}
                >
                    {product.brand}
                </p>

                <p
                    className="text-sm text-gray-300 truncate"
                    title={product.name}
                >
                    {product.name}
                </p>
                <p className="text-sm text-gray-400">
                    Adet: {product.quantity}
                </p>
            </div>

            {/* SAĞ AKSİYON */}
            <div className="flex items-center gap-2">
                <button
                    disabled={outOfStock}
                    onClick={() => onDecrease(product.id)}
                    className={`px-3 py-1 rounded-lg
            ${outOfStock
                            ? "bg-gray-600 cursor-not-allowed"
                            : "bg-red-500 hover:bg-red-600"
                        }`}
                >
                    -
                </button>

                <button
                    onClick={() => onIncrease(product.id)}
                    className="px-3 py-1 rounded-lg bg-green-500 hover:bg-green-600"
                >
                    +
                </button>

                <button
                    onClick={() => onDelete(product.id)}
                    className="ml-2 text-red-400 hover:text-red-500 text-sm"
                >
                    Sil
                </button>
            </div>
        </motion.div>
    );
}
