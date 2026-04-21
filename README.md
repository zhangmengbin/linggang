# 灵感导航 - 源码说明

## 文件说明

| 文件 | 说明 |
|------|------|
| `灵感导航.html` | 完整打包的独立 HTML（CSS/JS/数据全部内嵌，离线可用） |
| `style.css.full` | 原站抓取的完整 CSS 样式 |
| `main.js.full` | 原站抓取的完整 JS 逻辑 |
| `global-config.js.full` | 全局配置（通知公告/搜索引擎/快捷链接等） |
| `design-data-full.js` | 分类导航数据（14个一级分类） |
| `build-clone.js` | 构建脚本 |

## 如何重新构建

完整构建需要先从浏览器保存 `https://hao.zizao.top/` 的完整 HTML（右键"网页另存为"完整页面），重命名为 `html_template.html` 放入本目录，然后运行：

```
node build-clone.js
```

输出文件会生成到上级目录 `D:\灵感导航_temp.html`。
