module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("./src/*.{png,svg,ico,webmanifest}");
  eleventyConfig.addPassthroughCopy("./src/js");
  eleventyConfig.addPassthroughCopy("./src/js");
  eleventyConfig.addPassthroughCopy("./src/images");

  // Faster Than Wind: a pre-built Vite game, copied through untouched
  eleventyConfig.addPassthroughCopy("src/pirates");
  eleventyConfig.ignores.add("src/pirates/**");

  // Keep raw Eleventy builds and the development server on the same game bundle.
  eleventyConfig.addWatchTarget("obol");
  eleventyConfig.addWatchTarget("harbor");
  eleventyConfig.addPassthroughCopy("src/test");
  eleventyConfig.ignores.add("src/test/**");
  eleventyConfig.on("eleventy.before", () => {
    require("node:child_process").execFileSync(process.execPath, ["obol/build.mjs"], { stdio: "inherit" });
  });
  eleventyConfig.addPassthroughCopy("src/obol");
  eleventyConfig.ignores.add("src/obol/**");

  // Date filter
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes"
    }
  };
};