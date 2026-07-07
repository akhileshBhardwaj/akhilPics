import { useState } from "react";
import { StorageService } from "../services/storage.service";
import { STORGE_KEY } from "../config/env";

export const useFacrouit = () => {
  const [favrouits, setFavrouits] = useState(() => {
    return StorageService.get(STORGE_KEY) || [];
  });

  const toggleFacrouite = (img) => {
    setFavrouits((prev) => {
      const isFavrouit = prev.some((fav) => fav.id === img.id);

      const newFavrouits = isFavrouit
        ? prev.filter((fav) => fav.id !== img.id)
        : [...prev, img];

      StorageService.set(STORGE_KEY, newFavrouits);

      return newFavrouits;
    });
  };

  const isFavrouit = (imgId) => favrouits.some((fav) => fav.id === imgId);

  return {
    favrouits,
    toggleFacrouite,
    isFavrouit,
  };
};
