import React from "react";
import ImageCard from "./ImageCard";

const ImageGrid = ({ images, onToggleFavrouit, isFavrouit, }) => {
 // let onToggleFavrouit = () => console.log("Hii");
  //let isFavrouitCheck = () => console.log("hello");

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
        {images.map((img, idx) => (
          <ImageCard
            key={idx}
            img={img}
            onToggleFavrouit={onToggleFavrouit}
            isFavrouit={isFavrouit(img.id)}
          />
        ))}
      </div>
    </>
  );
};

export default ImageGrid;
