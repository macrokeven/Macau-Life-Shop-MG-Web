const path = require('path');

function resolveSrc(_path) {
  return path.join(__dirname, _path);
}
// vue.config.js
module.exports = {
  lintOnSave: true,
  configureWebpack: {
    // Set up all the aliases we use in our app.
    resolve: {
      alias: {
        assets: resolveSrc('src/assets')
      }
    }
  },
  css: {
    // Enable CSS source maps.
    sourceMap: process.env.NODE_ENV !== 'production'
  },
  devServer: {
    proxy: {
      '/api': {
        // target: 'http://localhost:8001',
        target: 'https://mlifeapp.letoy.tech',
        ws: true,
        changeOrigin: true,
        pathRewrite: {
          '^/api': '' // 把路径中的 /api 替换成空字符串
        }
      },

    }
  },
};
