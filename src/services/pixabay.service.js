import { ENV } from "../config/env";

export class PixabayService {
  static async fetchImages(
    searchQuery,
    pageNum = 1,
    perPage = ENV.VITE_PER_PAGE_INITIAL,
  ) {
    //https://pixabay.com/api/?key=29950138-3321eba478f0cb24e1573a5d0&q=yellow+flowers&image_type=photo
    const url = `${ENV.PIXABAY_BASE_URL}?key=${ENV.PIXABAY_API_KEY}&q=${encodeURIComponent(searchQuery)}&image_type=photo&per_page=${perPage}&page=${pageNum}&safesearch=false&pretty=true`;

    const response = await fetch(url);
    if (!response) {
      throw new Error("Failed to Fetch images");
    }
    return await response.json();
  }
}
