import { useState } from "react";

export default function StarRating() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-center text-2xl">Star Rating</h2>
      <div className="flex gap-2 mt-5 justify-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            className={`text-4xl ${star <= (hover || rating) ? "text-yellow-400" : "text-gray-300"}`}
            onClick={() => setRating((prev) => (prev === star ? 0 : star))}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
          >
            ★
          </button>
        ))}
      </div>
      <p className="text-center mt-4">Rating: {rating}</p>
    </div>
  );
}
