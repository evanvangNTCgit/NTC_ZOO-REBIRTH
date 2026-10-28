const path = require("node:path");

const isDevelopment = process.env.NODE_ENV === "development";

module.exports = {
	mode: isDevelopment ? "development" : "production",
	entry: {
		site: [
			"./views/scripts/navScript.js",
			"./views/scripts/registerServiceWorker.js",
			"./views/scripts/csrfTokenHandling.js",
		],
		contact: "./views/pages/Scripts/ContactFormRegEx.js",
		location: "./views/pages/Scripts/locationPage.js",
		registration: "./views/pages/Scripts/RegistrationFormRegEx.js",
	},
	module: {
		rules: [{ test: /\.js$/, type: "javascript/auto" }],
	},
	output: {
		path: path.resolve(__dirname, "views", "dist"),
		filename: "[name].bundle.js",
		publicPath: "/dist/",
		clean: true,
	},
	devtool: isDevelopment ? "source-map" : false,
};
