module.exports = {
  plugins: {
    "postcss-pxtorem": {
      rootValue({ file }) {
        // 若文件路径包含 'vant'，使用 37.5（适配 375px 设计稿）
        // 否则使用 75（适配 750px 设计稿）
        return file && file.includes("vant") ? 37.5 : 75;
      },
      propList: ["*"], // 可以选择需要转换的属性，'*' 表示全部属性
      //   selectorBlackList: ["html"], // 需要忽略转换的类名，如html标签不转换
      unitPrecision: 5,
    },
  },
};
