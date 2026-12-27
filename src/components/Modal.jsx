import { createPortal } from "react-dom";

export default function Modal({ isModalOpen, onClose }) {
  if (!isModalOpen) return null;
  return createPortal(
    <div
      className={`fixed inset-0 bg-black/40 z-50 flex items-center justify-center `}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-md w-full rounded-lg p-4 border bg-white shadow"
      >
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Culpa, vel
          quam? Earum laudantium facere ratione voluptatem, sequi voluptatum
          voluptatibus asperiores iste minus rerum voluptate fuga! Et quos vero
          natus dolore qui, quisquam molestiae! Natus sint quod molestias!
          Architecto soluta quaerat, necessitatibus doloribus dolores odit
          minima vitae. Sunt molestias quae consectetur!
        </p>
        <div className="flex justify-end mt-4">
          <button
            className="bg-blue-700 text-white px-4 py-1 rounded-lg"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.getElementById("root-modal"),
  );
}
