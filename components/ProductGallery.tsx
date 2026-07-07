
"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  images: string[];
  name: string;
};

export default function ProductGallery({ images, name }: Props) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div>

      {/* Main Image */}

      <div className="bg-white rounded-2xl shadow-lg p-10">

        <Image
          src={selectedImage}
          alt={name}
          width={700}
          height={700}
          className="w-full h-96 object-contain"
        />

      </div>

      {/* Thumbnail Images */}

      {images.length > 1 && (

        <div className="flex gap-4 mt-6 flex-wrap">

          {images.map((image, index) => (

            <button
              key={index}
              onClick={() => setSelectedImage(image)}
              className={`border rounded-xl p-2 transition ${
                selectedImage === image
                  ? "border-yellow-400"
                  : "border-gray-300"
              }`}
            >
              <Image
                src={image}
                alt={`${name} ${index + 1}`}
                width={90}
                height={90}
                className="object-contain h-20 w-20"
              />
            </button>

          ))}

        </div>

      )}

    </div>
  );
}

