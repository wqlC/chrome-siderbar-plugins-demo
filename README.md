# Hello World Chrome 侧边栏扩展

一个简单的Chrome扩展V3，点击扩展图标后在浏览器右侧弹出侧边栏显示"HELLO WORLD"。

## 功能特点

- ✅ Chrome Extension Manifest V3
- ✅ 点击扩展图标打开侧边栏
- ✅ 美观的UI设计
- ✅ 实时时间显示
- ✅ 响应式设计

## 文件结构

```
chrome-plugins/
├── manifest.json          # 扩展配置文件
├── background.js          # 后台服务工作者
├── sidepanel.html         # 侧边栏HTML
├── sidepanel.js           # 侧边栏JavaScript
├── sidepanel.css          # 侧边栏样式
└── README.md              # 说明文档
```

## 安装步骤

### 1. 开发者模式加载

1. 打开Chrome浏览器
2. 访问 `chrome://extensions/`
3. 开启右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择本项目文件夹 (`chrome-plugins`)
6. 扩展将自动加载并显示在扩展列表中

### 2. 使用方法

1. 在Chrome工具栏中找到扩展图标
2. 点击扩展图标
3. 侧边栏将在浏览器右侧打开
4. 显示"HELLO WORLD"和当前时间

## 技术实现

### Manifest V3 配置
- 使用 `sidePanel` 权限
- 配置 `service_worker` 后台脚本
- 定义侧边栏默认页面

### 侧边栏功能
- HTML结构化布局
- CSS现代化样式设计
- JavaScript交互逻辑
- 实时时间更新

### 权限说明
- `sidePanel`: 允许创建侧边栏
- `activeTab`: 访问当前活动标签页信息

## 注意事项

1. **图标文件**: 由于简化，当前版本使用文本图标。可以添加 icon16.png, icon48.png, icon128.png 图标文件
2. **关闭侧边栏**: Chrome扩展V3中，侧边栏通常需要用户手动关闭
3. **权限最小化**: 仅申请必需的权限

## 扩展功能建议

- 添加自定义图标
- 增加更多交互功能
- 连接外部API
- 保存用户设置
- 多语言支持

## 故障排除

如果扩展无法正常工作：

1. 检查Chrome版本是否支持Manifest V3 (Chrome 88+)
2. 确认开发者模式已开启
3. 查看扩展详情页面的错误信息
4. 重新加载扩展

---

**开发日期**: 2025-09-18  
**Chrome扩展版本**: Manifest V3  
**兼容性**: Chrome 88+

