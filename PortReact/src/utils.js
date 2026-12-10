const images = import.meta.glob("../assets/**/*.{png,jpg,jpeg,webp,svg,gif}", {
  eager: true,
  query: "?url",
  import: "default",
});

export const getImageUrl = (path) => images[`../assets/${path}`];
