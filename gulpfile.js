// Imports needed for minifying (uglify) CSS files.
const gulp = require("gulp");
const cleanCSS = require("gulp-clean-css");
const { watch } = require("gulp");

gulp.task("minify-css", () => {
  return gulp
    .src("views/styling/*.css") // Look in views dir.
    .pipe(cleanCSS({ compatibility: "ie8" }))
    .pipe(gulp.dest("views/")); // Send to views dir.
});

// https://gulpjs.com/docs/en/api/watch/
// Watcher task so I do not have to keep retyping npx blah blah blah.
// When running watch task looks for changes automatically minifies.
gulp.task("watch", () => {
  watch(["views/styling/*.css"], gulp.series("minify-css"));
});

// How to add onto what tasks to run in watcher example:
// gulp.watch(['views/*.css', 'views/*.js'], gulp.series("minify-css", "minify-js"));
