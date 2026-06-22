import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProductItem from "./Components/ProductItem";

function App() {
  const initialProducts = [
    { id: 1, brand: "Apple", name: "iPhone 13", quantity: 5 },
    { id: 2, brand: "Samsung", name: "Galaxy S22", quantity: 3 },
    { id: 3, brand: "Xiaomi", name: "Redmi Note 12", quantity: 8 },
    { id: 4, brand: "Lenovo", name: "ThinkPad E14", quantity: 2 },
    { id: 5, brand: "HP", name: "Pavilion 15", quantity: 0 },
    { id: 6, brand: "Asus", name: "ROG Strix G16", quantity: 4 },
    { id: 7, brand: "Logitech", name: "MX Master 3S Mouse", quantity: 6 },
    { id: 8, brand: "Razer", name: "BlackWidow Klavye", quantity: 1 },
    { id: 9, brand: "Sony", name: "WH-1000XM5 Kulaklık", quantity: 7 },
    { id: 10, brand: "JBL", name: "Flip 6 Bluetooth Hoparlör", quantity: 9 },

    { id: 11, brand: "Dell", name: "UltraSharp 27'' Monitör", quantity: 2 },
    { id: 12, brand: "MSI", name: "RTX 4060 Ekran Kartı", quantity: 0 },
    { id: 13, brand: "Corsair", name: "Vengeance 16GB RAM", quantity: 10 },
    { id: 14, brand: "Kingston", name: "NV2 1TB SSD", quantity: 12 },
    { id: 15, brand: "SteelSeries", name: "Arctis 7 Kulaklık", quantity: 3 },

    { id: 16, brand: "Apple", name: "MacBook Air M2", quantity: 1 },
    { id: 17, brand: "Samsung", name: "T7 Portable SSD", quantity: 5 },
    { id: 18, brand: "Anker", name: "65W USB-C Charger", quantity: 14 },
    { id: 19, brand: "Baseus", name: "USB-C Hub", quantity: 0 },
    { id: 20, brand: "TP-Link", name: "Archer AX55 Router", quantity: 4 },
  ];


  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("safak_products");
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [brand, setBrand] = useState("");
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);


  useEffect(() => {
    localStorage.setItem("safak_products", JSON.stringify(products));
  }, [products]);

  const addProduct = (e) => {
    e.preventDefault();
    if (!brand || !name || quantity < 1) return;

    setProducts([
      {
        id: Date.now(),
        brand,
        name,
        quantity,
      },
      ...products,
    ]);

    setBrand("");
    setName("");
    setQuantity(1);
  };

  const increaseQty = (id) =>
    setProducts(products.map(p =>
      p.id === id ? { ...p, quantity: p.quantity + 1 } : p
    ));

  const decreaseQty = (id) =>
    setProducts(products.map(p =>
      p.id === id && p.quantity > 0
        ? { ...p, quantity: p.quantity - 1 }
        : p
    ));

  const confirmDelete = (id) => {
    setDeleteTarget(id);
  };

  const handleDelete = () => {
    setProducts(products.filter(p => p.id !== deleteTarget));
    setDeleteTarget(null);
  };

  const filteredProducts = products.filter(p =>
    `${p.brand} ${p.name}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black p-6">
      <div className="max-w-5xl mx-auto">

        {/* BAŞLIK */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            StockLite
          </h1>
          <p className="text-sm text-gray-400 mt-1 tracking-widest uppercase">
            Ürün Takip Sistemi
          </p>
        </div>

        {/* ➕ ÜRÜN EKLEME */}
        <div className="mb-8">
          <div className="bg-white/10 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
            <h2 className="text-white text-lg font-semibold mb-4 text-center tracking-wide">
              Yeni Ürün Ekle
            </h2>

            <form onSubmit={addProduct} className="grid grid-cols-4 gap-3">
              <input
                placeholder="Marka"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="col-span-1 rounded-lg bg-black/30 text-white px-3 py-2 outline-none"
              />

              <input
                placeholder="Ürün Adı"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="col-span-2 rounded-lg bg-black/30 text-white px-3 py-2 outline-none"
              />

              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="rounded-lg bg-black/30 text-white px-3 py-2 outline-none"
              />

              <button className="col-span-4 bg-blue-600 hover:bg-blue-700 transition rounded-lg py-2 text-white font-semibold">
                Ürün Ekle
              </button>
            </form>
          </div>
        </div>

        {/* 🔍 SEARCH */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h2 className="text-2xl font-semibold text-white">
            Ürünler
          </h2>

          <input
            placeholder="Ürün ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-72 rounded-lg bg-white/10 text-white px-4 py-2 outline-none"
          />
        </div>

        {/* 📋 ÜRÜNLER */}
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          <AnimatePresence>
            {filteredProducts.map(product => (
              <ProductItem
                key={product.id}
                product={product}
                onIncrease={increaseQty}
                onDecrease={decreaseQty}
                onDelete={confirmDelete}
              />
            ))}
          </AnimatePresence>
        </div>

      </div>

      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-80 text-center"
            >
              <h2 className="text-white text-lg font-semibold mb-2">
                Ürünü silmek istiyor musun?
              </h2>
              <p className="text-gray-400 text-sm mb-6">
                Bu işlem geri alınamaz.
              </p>

              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setDeleteTarget(null)}
                  className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-white"
                >
                  Vazgeç
                </button>

                <button
                  onClick={handleDelete}
                  className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white"
                >
                  Sil
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
