# 智云科技企业官网

一个简洁科技风的企业官网，包含首页、产品页和联系页，支持响应式布局、产品展示和表单留资功能。

## 功能特性

- **首页**: Banner展示、核心卖点、产品入口、CTA按钮
- **产品页**: 产品列表展示（名称 + 简介 + 按钮）
- **联系页**: 留资表单（姓名、电话、公司）
- **响应式设计**: 完美适配 PC 和 Mobile
- **科技感设计**: 蓝色主色 + 卡片式布局

## 技术栈

- React 18
- React Router 6
- Vite
- CSS3 (原生样式，无UI框架依赖)

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## GitHub Pages 部署

```bash
# 部署到 GitHub Pages
npm run deploy
```

## 项目结构

```
├── public/              # 静态资源
├── src/
│   ├── components/      # 公共组件
│   │   ├── Navbar.jsx   # 导航栏
│   │   └── Footer.jsx   # 页脚
│   ├── pages/           # 页面组件
│   │   ├── Home.jsx     # 首页
│   │   ├── Products.jsx # 产品页
│   │   └── Contact.jsx  # 联系页
│   ├── App.jsx          # 应用入口
│   ├── index.css        # 全局样式
│   └── main.jsx         # 渲染入口
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 自定义配置

### 修改公司信息

编辑 `src/pages/Contact.jsx` 中的联系信息：
- 电话: `400-888-9999`
- 邮箱: `contact@zhiyun.com`
- 地址: `北京市朝阳区科技园区`

### 修改产品信息

编辑 `src/pages/Products.jsx` 中的 `products` 数组。

### 修改样式主题

编辑 `src/index.css` 中的 CSS 变量：
```css
:root {
  --primary-color: #2563eb;
  --primary-dark: #1d4ed8;
  --primary-light: #3b82f6;
  /* ... */
}
```

## 许可证

MIT
