import { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "What is React?",
    answer: "React is a JavaScript library used to build user interfaces.",
  },
  {
    id: 2,
    question: "What is JSX?",
    answer: "JSX lets us write HTML-like syntax inside JavaScript.",
  },
  {
    id: 3,
    question: "What is useState?",
    answer: "useState is a React Hook used to manage component state.",
  },
  {
    id: 4,
    question: "What is the Virtual DOM?",
    answer:
      "It is a lightweight representation of the UI that React uses to calculate updates.",
  },
];

export default function Accordian() {
  const [activeId, setActiveId] = useState(null);

  function toggleActiveId(id) {
    setActiveId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="p-4 bg-gray-100">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-center text-2xl my-5">
          Frequently Asked Questions
        </h1>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div key={faq.id}>
              <button
                onClick={() => toggleActiveId(faq.id)}
                className=" w-full px-4 py-1 border border-gray-400 outline-none rounded-lg flex justify-between items-center"
              >
                {faq.question} <span>{activeId == faq.id ? "-" : "+"}</span>
              </button>

              {/* can't show transition on condition rendering because we remove element from DOM */}
              {/* {
                activeId === faq.id && (
                    <div className="px-4 pb-4 pt-2">
                        {faq.answer}
                    </div>
                )
              } */}

              {/* all elements are there, we give it, its height on selected */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  activeId === faq.id ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4 text-gray-600">{faq.answer}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
