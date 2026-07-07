import React, { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Categories from "./components/layout/Categories";
import ImageGrid from "./components/images/ImageGrid";
import { useImageFetch } from "./hooks/useImageFetch";
import { CATEGORIES } from "./config/env";
import LoadingSpinner from "./components/ui/LoadingSpinner";
import { useInfniteScroll } from "./hooks/useInfniteScroll";
import { Hash } from "lucide-react";
import { useFacrouit } from "./hooks/useFacrouit";

const App = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [showFavrouits, setshowFavrouits] = useState(false);

  const {favrouits, toggleFacrouite, isFavrouit} = useFacrouit();

  const {
    images,
    loding,
    loadingMore,
    error,
    hasMore,
    fetchImages,
    resetImages,
  } = useImageFetch();

  useEffect(() => {
    fetchImages(query, 1, false);
  }, []);

  useEffect(() => {
    if (page > 1) {
      fetchImages(query, page, true);
    }
  }, [page]);

  useInfniteScroll(() => {
    if (!loadingMore && hasMore && !loding) {
      setPage((prev) => prev + 1);
    }
  }, [loadingMore, hasMore, loding]);

  const handleCategoryClick = (cat) => {
    const searchTerm = cat === "Trending" ? "nature" : cat;
    setQuery(searchTerm);
    setPage(1);
    resetImages();
    setshowFavrouits(false);
    fetchImages(searchTerm, 1, false);
  };

  const handleSearch = () => {
    if (query.trim()) {
      setPage(1);
      resetImages();
      fetchImages(query, 1, false);
      setshowFavrouits(false)
    }
  };

  console.log("images = ", images);
  const displayImages = showFavrouits ? favrouits : images;

  return (
    <div className="min-h-screen bg-zinc-900 text-white  ">
      <Navbar onSearch={handleSearch} query={query} setQuery={setQuery} favrouits={favrouits} showFavrouits={showFavrouits} setshowFavrouits={setshowFavrouits} />

      <Categories handleCategoryClick={handleCategoryClick} />

      <main className="max-w-7xl mx-auto px-8 py-8">
        {loding ? (
          <LoadingSpinner />
        ) : (
          <>
            <ImageGrid images={displayImages} onToggleFavrouit={toggleFacrouite} isFavrouit={isFavrouit} />
            {loadingMore && !showFavrouits && (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-10 h-10 border-3 border-violet-500/30 border-t-violet-500 rounded-full animate-spin "></div>
                <p className="mt-3 text-gray-500 text-sm ">Loading More...</p>
              </div>
            )}

            {!hasMore && images.length > 0 && !showFavrouits && (
              <>
                <div className="text-center py-12">
                  <p className="text-gray-600 text-sm ">That's all for now</p>
                </div>
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default App;
