import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

// export default function LazyImage({ src, alt, width, height, className }) {
//   return (
//     <LazyLoadImage
//       alt={alt}
//       src={src}
//       effect="blur" // Effet de flou au chargement
//       width={width}
//       height={height}
//       className={className}
//     />
//   );
// }

export default function LazyImage({ src, alt, className }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      // effect="blur"
      className={className}
    />
  );
}