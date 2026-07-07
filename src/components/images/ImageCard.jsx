import React from "react";
import { Download, Heart, Eye } from "lucide-react";

const ImageCard = ({ img, onToggleFavrouit, isFavrouit }) => {
  return (
    <>
      <div className="group relative break-inside-auto mb-4 cursor-pointer  ">
        <div className=" relative overflow-hidden rounded-lg bg-zinc-800  ">
          <img
            src={img.webformatURL}
            alt=""
            className="w-full h-auto group-hover:scale-110 transition-transform duration-700 ease-in-out"
            loading="lazy"
          />

          {/* userName, views, likes section */}
          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 ">
            <div className=" absolute bottom-0 left-0 right-0 p-4  ">
              <div className="flex items-center justify-between ">
                <div className="flex items-center gap-2 ">
                  <div className="w-7 h-7 rounded-full bg-linear-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                    {img.userImageURL ? (
                      <img
                        src={img.userImageURL}
                        alt=""
                        className="w-full h-auto rounded-full"
                      />
                    ) : (
                      img.user.charAt(0).toUpperCase()
                    )}
                  </div>
                  <span className="text-sm font-medium">{img.user} </span>
                </div>

                <div className=" flex items-center gap-3 text-white text-xs  ">
                  <span className="flex items-center justify-center gap-1 ">
                    <Heart
                      size={24}
                      fill="currentColor"
                      className=" text-red-400"
                    />{" "}
                    {img.likes}
                  </span>
                  <span className="flex items-center justify-center gap-1 ">
                    <Eye size={24} className="text-blue-400 " /> {img.views}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Downloads and favrouit */}
          <button className=" absolute top-2 right-2 bg-black/60 backdrop-blur-2xl p-2 rounded-xl opacity-0 group-hover:opacity-100 transition hover:bg-black/50 cursor-pointer">
            <Download size={24} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavrouit(img);
            }}
            className=" absolute top-2 left-2 bg-black/50 backdrop-blur-2xl p-2 rounded-xl opacity-0 group-hover:opacity-100 transition hover:bg-black/30 cursor-pointer "
          >
            <Heart
              size={24}
              fill={isFavrouit ? "currentColor" : "none"}
              className={isFavrouit ? "text-red-500" : "text-white"}
            />
          </button>
        </div>
      </div>
    </>
  );
};

export default ImageCard;
