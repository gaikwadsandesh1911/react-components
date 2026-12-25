import { useEffect, useState } from "react";

export default function Modal() {
  const [isOpen, setIsOpen] = useState(false);

  //   close on ESC
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.addEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="p-4">
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg"
      >
        Open Modal
      </button>
      {isOpen && (
        // overlay
        <div
          className="min-h-screen flex justify-center items-center fixed inset-0 bg-black/70 px-2"
          onClick={() => setIsOpen(false)}
        >
          {/* contente */}
          <div
            className="border max-w-md p-4 rounded-lg bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl">Modal Title</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Accusamus magnam commodi hic, ut eos sapiente sit qui. Ipsa iusto
              obcaecati amet accusantium, officiis earum adipisci temporibus
              omnis assumenda molestiae? Mollitia!
            </p>
            <button
              className="bg-blue-700 px-3 py-1 rounded-lg mt-4"
              onClick={() => setIsOpen(false)}
            >
              {" "}
              close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
