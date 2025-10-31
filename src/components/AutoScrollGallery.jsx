
import React from "react"; // Import React (needed for JSX)
const images = [
  { src: "/src/assets/images/pic1.jpg", desc: "Lightweight & comfy" },
  { src: "/src/assets/images/pic2.jpg", desc: "Built for speed" },
  { src: "/src/assets/images/pic3.jpg", desc: "Street style vibes" },
  { src: "/src/assets/images/pic5.jpg", desc: "Performance cushioning" },
];

const AutoScrollGallery = () => {
  return (
    <div className="overflow-hidden relative md:w-200 h-64">
      <div className="flex animate-scroll gap-4">
        {images.concat(images).map((img, idx) => (
          <div
            key={idx}
            className="relative min-w-[250px] h-64  rounded-xl overflow-hidden group"
          >
            <img
              src={img.src}
              alt="Nike Shoe"
              className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-110"
            />
            {/* Description overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center text-center px-4">
              <p className="text-white text-sm">{img.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AutoScrollGallery;