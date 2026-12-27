import { useEffect, useState } from "react";
import Modal from "./Modal";

export default function Home() {
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  // will open modal in 20 Sec after load website.
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsModalOpen(true);
    }, 20000);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="p-4">
      <Modal isModalOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <h1>Home</h1>
    </div>
  );
}
