# 芯片网站 (Xinpian Website)

基于 GigaDevice 风格设计的芯片产品展示网站。

## 技术栈

- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS 4
- **国际化**: next-intl
- **动画**: Framer Motion
- **图标**: Lucide React

## 开始开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 项目结构

```
xinpian-website/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── [locale]/     # 国际化路由
│   │   ├── globals.css   # 全局样式
│   │   └── layout.tsx    # 根布局
│   ├── components/       # React 组件
│   │   ├── layout/       # 布局组件
│   │   ├── home/         # 首页组件
│   │   └── ui/           # UI 组件
│   ├── lib/             # 工具函数
│   └── i18n.ts          # 国际化配置
├── messages/            # 翻译文件
│   ├── zh.json         # 中文
│   └── en.json         # 英文
└── public/             # 静态资源
```

## 设计风格

采用 GigaDevice 官网的设计风格：
- 蓝色科技主题 (#0066e6, #003d80)
- 深色导航栏和页脚
- 卡片式布局
- 现代化的响应式设计

## 功能模块

- 🏠 首页 - 公司介绍和产品展示
- 💾 Flash 产品 - SPI NOR/NAND Flash系列
- 🖥️ MCU 产品 - 32位微控制器系列
- 📊 DRAM 产品 - 利基型DRAM系列
- 📡 传感器 - 各类传感器产品
- 🏢 关于我们 - 公司简介和发展历程
- 📞 联系我们 - 联系方式和在线咨询

## License

Private - All rights reserved
