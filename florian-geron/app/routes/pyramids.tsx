import type { MetaFunction } from "@remix-run/node";
import { ogImage, pageMeta } from "~/lib/meta";
import { useState, useEffect } from "react";
import Photo from "~/components/Photo";

export const meta: MetaFunction = (args) =>
  pageMeta(args, {
    title: "Florian Géron",
    description: "Me and my friends making pyramids in different places.",
    image: ogImage("pyramids/2025 Pai"),
  });

const images = [
  {
    title: "Nice, Sept 2016",
    image: "pyramids/2016 Nice",
  },
  {
    title: "Madrid, Feb 2017",
    image: "pyramids/2017 Madrid",
  },
  {
    title: "Porto, Sept 2017",
    image: "pyramids/2017 Porto",
  },
  {
    title: "Barcelona, Feb 2018",
    image: "pyramids/2018 Barcelona",
  },
  {
    title: "Sweden, Jul 2018",
    image: "pyramids/2018 Zweden",
  },
  {
    title: "Valencia, Feb 2019",
    image: "pyramids/2019 Valencia",
  },
  {
    title: "Montpellier, Sept 2020",
    image: "pyramids/2020 Montpellier",
  },
  {
    title: "Berlin, May 2023",
    image: "pyramids/2023 Berlijn",
  },
  {
    title: "Albania, Sept 2023",
    image: "pyramids/2023 Albanie",
  },
  {
    title: "Malta, May 2024",
    image: "pyramids/2024 Malta",
  },
  {
    title: "France, Sept 2024",
    image: "pyramids/2024 France",
  },
  {
    title: "Thailand (Pai), Nov 2025",
    image: "pyramids/2025 Pai",
  },
  {
    title: "Thailand (Maya Bay), Nov 2025",
    image: "pyramids/2025 Maya",
  },
];

export default function Pyramids() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [rotations, setRotations] = useState<number[]>(new Array(images.length).fill(0)); // Store rotations for each image

  // Function to generate a random tilt between -7.5 and +7.5 degrees
  const getRandomTilt = () => {
    return Math.random() * 15 - 7.5; // Random number between -7.5 and 7.5
  };

  useEffect(() => {
    // Update rotation for the current image if it's not set yet
    setRotations((prevRotations) => {
      const newRotations = [...prevRotations];
      if (newRotations[currentIndex] === 0) {
        newRotations[currentIndex] = getRandomTilt();
      }
      return newRotations;
    });
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrevious = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  return (
    <div className="flex flex-col items-center gap-16 w-full pb-10">
      {/* Header Section */}
      <header className="flex flex-col items-center gap-9 pt-12">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Banlieu Pyramids<span className="sr-only"> Florian Géron</span>
        </h1>
        <p className="text-center max-w-2xl">
          Our high-school friend group has developed the habit of building human pyramids wherever we go! Who was part of the most pyramids?
        </p>
      </header>

      {/* Pictures Section */}
      <div className="relative w-full max-w-[1000px] min-h-[70vh] flex justify-center items-center">
        
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute max-w-[800px] flex flex-col items-center transition-opacity duration-[1000ms] ease-in-out ${
              index <= currentIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{
              zIndex: index === currentIndex ? images.length : index,
              transform: `rotate(${rotations[index]}deg)`,
              transition: "transform 0.5s ease", // Smooth transition for the tilt effect
            }}
          >
            {/* Frame Container */}
            <div
              className="relative bg-white border border-gray-300 shadow-md p-2"
              style={{
                display: "inline-block",
              }}
            >
              <Photo
                src={image.image}
                alt={`Pyramid in ${image.title}`}
                // The frame sizes itself to the photo, so let the photo keep its
                // natural size within maxWidth/maxHeight below.
                width={undefined}
                height={undefined}
                className="block object-contain"
                style={{
                  maxWidth: "100%",
                  maxHeight: "60vh",
                }}
              />
              <p
                className="mt-4 text-center text-3xl font-medium text-gray-700 dark:text-gray-300"
                style={{
                  fontFamily: "'Dancing Script', cursive", // Apply handwriting font
                  fontSize: "1.5rem", // Larger font size
                  letterSpacing: "0.05em", // Optional: add some letter spacing for a more natural look
                }}
              >
                {image.title}
              </p>
            </div>
          </div>
        ))}

        {/* Navigation Buttons */}
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50 z-50"
          style={{ pointerEvents: "auto" }}
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          disabled={currentIndex === images.length - 1}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50 z-50"
          style={{ pointerEvents: "auto" }}
        >
          Next
        </button>

      </div>
    </div>
  );
}
