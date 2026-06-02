import path from "node:path"
import HtmlWebpackPlugin from "html-webpack-plugin"

export default {
  mode: "development",
  entry: "./src/scripts.js",

  output: {
    filename: "main.js",
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },

  //html plugin
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html",
      filename: "index.html",
    }),
    new HtmlWebpackPlugin({
      template: "./src/watchlist.html",
      filename: "watchlist.html",
    }),
  ],
  //Loading css
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
    ],
  },
  //webpack dev server
  devtool: "eval-source-map",
  devServer: {
    static: {
      directory: path.resolve(import.meta.dirname, "dist"),
    },
    watchFiles: ["./src/**/*.html"],
    open: true,
  },
}
