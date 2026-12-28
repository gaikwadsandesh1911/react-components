import { useState } from "react";
import Pagination from "./Pagination";

const products = Array.from({ length: 52 }, (_, index) => ({
  id: index + 1,
  name: `product ${index + 1}`,
  price: (index + 1) * 10,
}));

export default function ProductsWithPagination() {

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const totalPages = Math.ceil(products.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const paginatedProducts = products.slice(startIndex, endIndex);

  return (
    <div className="p-4">
      <div className="max-w-lg mx-auto p-4">
        <h2 className="text-2xl text-center mb-5">Products Pagination</h2>
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
          {paginatedProducts.map((product) => (
            <div
              key={product.id}
              className="border border-gray-300 p-2 rounded-lg shadow"
            >
              <p className=" text-lg font-semibold">{product.name}</p>
              <p>price: {product.price}</p>
            </div>
          ))}
        </div>
      </div>
      <Pagination totalPages={totalPages} currentPage={currentPage} setCurrentPage={setCurrentPage}/>
    </div>
  );
}
