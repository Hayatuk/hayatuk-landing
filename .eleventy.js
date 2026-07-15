module.exports = function (eleventyConfig) {
  // Only .njk files are templates; everything else is copied verbatim.
  eleventyConfig.setTemplateFormats(["njk"]);

  // Static files land at the site root, mirroring the old flat layout.
  eleventyConfig.addPassthroughCopy({
    "src/styles.css": "styles.css",
    "src/logo.png": "logo.png",
    "src/assets": "assets",
    "src/CNAME": "CNAME",
    "src/.nojekyll": ".nojekyll",
    "src/privacy.html": "privacy.html",
    "src/terms.html": "terms.html",
    "src/account-deletion.html": "account-deletion.html",
  });

  return {
    dir: { input: "src", output: "_site", data: "_data" },
    htmlTemplateEngine: "njk",
  };
};
