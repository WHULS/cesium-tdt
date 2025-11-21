const fs = require('fs');
const path = require('path');
const { minify } = require('uglify-js');

// 工具函数：格式化文件大小（字节转 KB/MB，保留两位小数）
function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i];
}

// 1. 读取 package.json 的版本号
const packageJson = require('../package.json');
const version = packageJson.version;

// 2. 定义文件路径
const srcFile = path.resolve(__dirname, '../src/cesiumTdt.js');
const distDir = path.resolve(__dirname, '../dist');
// 未压缩文件的输出路径
const distUnminifiedFile = path.resolve(distDir, `cesiumTdt@${version}.js`);
// 压缩文件的输出路径
const distMinifiedFile = path.resolve(distDir, `cesiumTdt@${version}.min.js`);

// 检查源文件是否存在
if (!fs.existsSync(srcFile)) {
  console.error(`❌ 源文件不存在：${srcFile}`);
  process.exit(1);
}

// 3. 读取源文件内容并获取源文件大小
const code = fs.readFileSync(srcFile, 'utf8');
const srcFileStats = fs.statSync(srcFile);
const srcSize = srcFileStats.size; // 源文件大小（字节）
const srcSizeFormatted = formatFileSize(srcSize); // 格式化后的源文件大小

// 4. 创建 dist 目录（不存在则创建）
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
  console.log(`📁 已创建 dist 目录：${distDir}`);
}

// 5. 输出未压缩的原始文件到 dist 目录
fs.writeFileSync(distUnminifiedFile, code, 'utf8');
const unminifiedStats = fs.statSync(distUnminifiedFile);
const unminifiedSize = unminifiedStats.size;
const unminifiedSizeFormatted = formatFileSize(unminifiedSize);
console.log(`📤 已输出未压缩文件：${distUnminifiedFile}`);
console.log(`📄 未压缩文件大小：${unminifiedSizeFormatted}（${unminifiedSize} 字节）`);

// 6. 压缩代码
console.log(`🚀 开始压缩文件：${srcFile}`);
const result = minify(code, {
  compress: {
    drop_console: false, // 如需移除 console 可设为 true
    drop_debugger: true, // 移除 debugger 语句
  },
  mangle: true, // 变量名混淆（可选，去掉则保留原变量名）
});

// 处理压缩错误
if (result.error) {
  console.error('❌ 压缩失败：', result.error);
  process.exit(1);
}

// 7. 写入压缩后的文件
fs.writeFileSync(distMinifiedFile, result.code, 'utf8');

// 8. 获取压缩后文件大小并计算压缩率
const minifiedStats = fs.statSync(distMinifiedFile);
const minifiedSize = minifiedStats.size;
const minifiedSizeFormatted = formatFileSize(minifiedSize);
const compressionRate = ((1 - minifiedSize / srcSize) * 100).toFixed(2);

// 9. 输出最终统计信息
console.log(`✅ 压缩成功！`);
console.log(`📦 压缩后文件：${minifiedSizeFormatted}（${minifiedSize} 字节）`);
console.log(`📉 压缩率（相对源文件）：${compressionRate}%`);
console.log(`📍 压缩文件输出路径：${distMinifiedFile}`);
console.log(`\n🎉 构建完成！dist 目录共生成 2 个文件：`);
console.log(`   - 未压缩：${path.basename(distUnminifiedFile)}`);
console.log(`   - 已压缩：${path.basename(distMinifiedFile)}`);