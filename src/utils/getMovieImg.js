export function getMovieImg(path, width = 300) {
  return path
    ? `https://image.tmdb.org/t/p/w${width}${path}`
    : "https://via.placeholder.com/300x450?text=Sin+Imagen";
}