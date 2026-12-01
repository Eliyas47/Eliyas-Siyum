const UniversityImage = ({ src, alt, className = "" }) => (
  <div
    className={`university-image-banner relative w-full overflow-hidden ${className}`}
  >
    <div className="university-image-bg absolute inset-0" aria-hidden="true" />
    <img
      src={src}
      alt={alt}
      className="absolute inset-0 w-full h-full object-cover object-[center_40%]"
      loading="lazy"
    />
  </div>
);

export default UniversityImage;
