import React, { useState } from "react";
import { ENV } from "../config/env";
import { PixabayService } from "../services/pixabay.service";

export const useImageFetch = () => {
  const [images, setImages] = useState([]);
  const [loding, setLoding] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchImages = async (searchQuery, pageNum = 1, append = false) => {
    if (append) {
      setLoadingMore(true);
      await new Promise((resolve) =>
      setTimeout(resolve, ENV.LOAD_MORE_DELAY)
      );
    } else {
      setLoding(true);
    }

    setError(null);

    try {
      const perPage = append
        ? ENV.PER_PAGE_LOAD_MORE
        : ENV.VITE_PER_PAGE_INITIAL;
      const data = await PixabayService.fetchImages(
        searchQuery,
        pageNum,
        perPage,
      );

      if (data.hits && data.hits.length > 0) {
        if (append) {
          setImages((prev) => [...prev, ...data.hits]);
        } else {
          setImages(data.hits);
        }
        setHasMore(data.hits.length == perPage);
      } else {
        setError("No Images Found");
        setHasMore(false);
      }
    } catch (error) {
      setError(error.message);
      setHasMore(false);
    } finally {
      setLoding(false);
      setLoadingMore(false);
    }
  };

  const resetImages = () => {
    setImages([]);
    setHasMore(true);
  };

  return {
    images,
    loding,
    loadingMore,
    error,
    hasMore,
    fetchImages,
    resetImages,
  };
};
