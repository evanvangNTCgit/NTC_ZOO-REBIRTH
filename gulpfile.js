
const gulp = require("gulp");
const cleanCSS = require("gulp-clean-css");
const { watch } = require("gulp");
const webpack = require("webpack");
const webpackConfig = require("./webpack.config.js");

// Minify CSS files.
gulp.task("minify-css", () => {
  return gulp
    .src("views/styling/*.css")
    .pipe(cleanCSS({ compatibility: "ie8" }))
    .pipe(gulp.dest("views/"));
});

// Bundle JavaScript files using Webpack.
gulp.task("bundle-js", (callback) => {
  webpack(webpackConfig, (err, stats) => {
    if (err) {
      console.error(err.stack || err);
      return callback(err);
    }

    if (stats.hasErrors()) {
      console.error(stats.toString({ errors: true }));
      return callback(new Error("Webpack compilation failed."));
    }

    console.log(stats.toString({ colors: true }));
    callback();
  });
});

// Watch CSS and JavaScript files.
gulp.task("watch", () => {
  watch(
    ["views/styling/*.css"],
    gulp.series("minify-css")
  );

  watch(
    [
      "views/scripts/**/*.js",
      "views/pages/Scripts/**/*.js",
      "views/pages/Components/**/*.js"
    ],
    gulp.series("bundle-js")
  );
});
