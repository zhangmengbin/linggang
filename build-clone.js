// build-clone.js - 生成灵感导航完整 HTML
const fs = require('fs');
const path = require('path');

const base = path.dirname(__filename);

const htmlTemplate = fs.readFileSync(path.join(base, 'html_template.html'), 'utf8');
const style = fs.readFileSync(path.join(base, 'style.css.full'), 'utf8');
const globalConfig = fs.readFileSync(path.join(base, 'global-config.js.full'), 'utf8');
const designData = fs.readFileSync(path.join(base, 'design-data-full.js'), 'utf8');
const mainJs = fs.readFileSync(path.join(base, 'main.js.full'), 'utf8');

// 如果没有 html_template.html，输出提示
if (!fs.existsSync(path.join(base, 'html_template.html'))) {
    console.log('缺少 html_template.html，克隆项目需要先从浏览器另存完整 HTML 页面');
    return;
}

let html = htmlTemplate;
html = html.replace('<style></style>', `<style>\\n${style}\\n</style>`);
html = html.replace('window.GLOBAL_CONFIG = {};', globalConfig);
html = html.replace('window.DESIGN_DATA = [];', designData);
html = html.replace('<script>\\n// --- 核心逻辑 ---\\n</script>', `<script>\\n${mainJs}\\n</script>`);

const outPath = path.join(path.dirname(base), '灵感导航_temp.html');
fs.writeFileSync(outPath, html);
console.log('生成完成:', outPath);
