# cesium-tdt

适配最新cesium版本的天地图地形插件。

# 来源说明

天地图官方提供了针对cesium地形的开发插件（[官方文档](http://lbs.tianditu.gov.cn/docs/#/sanwei/?id=%e4%bb%a3%e7%a0%81%e7%a4%ba%e4%be%8b)），截止到2025年11月21日，其三维地形插件支持的Cesium版本是1.108.0，具体可以在[这里](https://api.tianditu.gov.cn/cdn/demo/sanwei/static/cesium/Cesium.js)查看官方使用的Cesium版本号。

目前官网的插件有两个：
- [Cesium_ext_min.js](https://api.tianditu.gov.cn/cdn/plugins/cesium/Cesium_ext_min.js) - 支持到1.108.0（可能还会往后支持几个版本，但具体是哪个暂不清楚。已知1.123.0无法正常使用，提示：`Cannot redefine property: primitiveAdded`）
- [cesiumTdt.js](https://api.tianditu.gov.cn/cdn/plugins/cesium/cesiumTdt.js) - 支持到1.91，因为1.92+去掉了when，已经不兼容了

# 开发指引

## 开发

打开 `src/cesiumTdt.js`，直接编辑（这个文件是混淆过的，有点难搞，能少改就少改一些），开发时不需要安装依赖

## 构建

### 安装依赖

`pnpm i`

### 版本号

位于`package.json`，建议和要适配的[cesiumjs](https://cesium.com/platform/cesiumjs/)版本保持一致

### 构建
`pnpm build`

构建后生成：
1. `dist/cesiumTdt@<版本号>.min.js` - 压缩后文件
2. `dist/cesiumTdt@<版本号>.js` - 未压缩文件

### 推荐使用

- 包管理工具：[pnpm](https://pnpm.io/)
- 格式化工具：VS Code插件[Prettier - Code formatter by esbenp](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

# 特别鸣谢

https://github.com/zhengjie9510/cesium-tdt