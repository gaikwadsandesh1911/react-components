import { useState } from "react";

const products = [
  { id: 1, name: "iPhone 16", category: "Electronics", price: 79900 },
  {
    id: 2,
    name: "Samsung Galaxy S25",
    category: "Electronics",
    price: 74999,
  },
  { id: 3, name: "Nike Air Max", category: "Fashion", price: 8999 },
  { id: 4, name: "Adidas Ultraboost", category: "Fashion", price: 12999 },
  { id: 5, name: "Atomic Habits", category: "Books", price: 499 },
  { id: 6, name: "Clean Code", category: "Books", price: 650 },
];

const categories = [
  "All",
  ...new Set(products.map((product) => product.category)),
];

export default function SearchFilter() {
  
  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [sortOrder, setSortOrder] = useState("default");

  

  // search + category
  const filteredProducts = products.filter((product) => {
    // search on name and category
    const matchedSearch =
      product.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      product.category.toLowerCase().includes(search.trim().toLowerCase());

    const matchedCategory = category === "All" || product.category === category;

    return matchedSearch && matchedCategory;
  });


  // sort filtered product
  const sortedProducts = filteredProducts.sort((a, b) => {
    if (sortOrder === "low") return a.price - b.price;
    if (sortOrder === "high") return b.price - a.price;
    return 0;
  });

  return (
    <div className="bg-gray-100">
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl text-center">Products Explorer</h1>

        {/* search */}
        <div className="my-5 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-400 rounded-lg px-4 py-1 outline-none focus:ring-2 focus:ring-blue-400 w-full"
          />
          <select value={sortOrder} onChange={(e)=>setSortOrder(e.target.value)} className="border outline-none border-gray-400 text-gray-500 rounded-lg px-4 py-2">
            <option value="default">Default order</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* categories */}
        <div className="flex flex-wrap items-center gap-3">
          {categories.map((item) => (
            <button
              key={item}
              className={`${category === item ? "bg-blue-600 text-white" : "bg-gray-400 text-gray-700"}  px-4 py-1 rounded-2xl cursor-pointer`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* productsList */}
        <div className="my-5">
          {sortedProducts.length === 0 ? (
            <div className="text center text-gray-600 py-10">
              No Product Found
            </div>
          ) : (
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
              {sortedProducts.map((product) => (
                <div
                  key={product.id}
                  className="border rounded-xl p-4 shadow-sm"
                >
                  <h2>{product.name}</h2>
                  <p>{product.category}</p>
                  <p>{product.price}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
