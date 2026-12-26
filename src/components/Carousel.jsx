import { useEffect, useState } from "react";

const images = [
  {
    id: 1,
    url: "https://picsum.photos/id/1018/800/400",
    title: "Mountain",
  },
  {
    id: 2,
    url: "https://picsum.photos/id/1015/800/400",
    title: "River",
  },
  {
    id: 3,
    url: "https://picsum.photos/id/1019/800/400",
    title: "Forest",
  },
  {
    id: 4,
    url: "https://picsum.photos/id/1020/800/400",
    title: "Nature",
  },
];


export default function Carousel() {

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const [isHovered, setIsHoverd] = useState(false);

  useEffect(() => {
    if(isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3500);
    return () => clearInterval(interval);
  }, [currentIndex, isHovered]);

  

  return (
    <div className="px-1">
      <div className="max-w-lg mx-auto">
        <h2 className="text-center text-2xl p-4">Image Slider</h2>
        <div className="rounded-lg overflow-hidden">
          <img
            src={images[currentIndex].url}
            alt=""
            className="w-full h-72 object-cover cursor-pointer"
            onMouseEnter={()=>setIsHoverd(true)}
            onMouseLeave={()=>setIsHoverd(false)}
          />
        </div>
        <div className="mt-2 flex justify-between items-center px-2">
          <div
            className="bg-gray-400 text-white leading-none w-9 h-9 rounded-full flex justify-center items-center cursor-pointer"
            onClick={handlePrev}
          >
            &lt;
          </div>
          <div className="flex gap-2">
            {images.map((images, index) => (
              <div
                key={images.id}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full cursor-pointer ${currentIndex === index ? "bg-blue-700" : "bg-gray-700"}`}
              ></div>
            ))}
          </div>
          <div
            className="bg-gray-400 text-white leading-none w-9 h-9 rounded-full flex justify-center items-center cursor-pointer"
            onClick={handleNext}
          >
            &gt;
          </div>
        </div>
      </div>
    </div>
  );
}
