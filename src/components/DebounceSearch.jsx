import { useState, useEffect } from "react";

export default function DebounceSearch() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    
    if (!search.trim()) {
      setProducts([]);
      setLoading(false);
      setError(null);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`,
        );

        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await res.json();

        setProducts(data.products);
      } catch (err) {
        setError(err.message || "something went wrong");
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Product Search</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

      {loading && <p className="mt-4">Loading...</p>}

      {error && <p className="text-red-500 mt-4">{error}</p>}

      {!loading && !error && search.trim() && products.length === 0 && (
        <p className="mt-4">No products found</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        {!loading &&
          !error &&
          products.map((product) => (
            <div key={product.id} className="border rounded-lg p-4">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-40 object-contain"
              />

              <h2 className="font-semibold mt-2">{product.title}</h2>

              <p className="text-green-600">${product.price}</p>
            </div>
          ))}
      </div>
    </div>
  );
}
