const UniversityImage = ({ src, alt, className = "", isGraphicBanner = false }) => (
  <div
    className={`${
      isGraphicBanner
        ? "aspect-[16/9] max-h-[340px] bg-[#0b1524] border-b border-[var(--color-border)]"
        : "university-image-banner"
    } relative w-full overflow-hidden ${className}`}
  >
    <div
      className={`${isGraphicBanner ? "bg-[#0b1524]" : "university-image-bg"} absolute inset-0`}
      aria-hidden="true"
    />
    <img
      src={src}
      alt={alt}
      className={`absolute inset-0 w-full h-full ${
        isGraphicBanner ? "object-contain" : "object-cover object-[center_40%]"
      }`}
      loading="lazy"
    />
  </div>
);

export default UniversityImage;
