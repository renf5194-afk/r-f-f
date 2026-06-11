# AI创业工具库

帮助普通人通过 AI 工具打造一人公司的现代化 Web 应用。

## 技术栈

- Next.js App Router
- TypeScript
- TailwindCSS
- React
- Lucide Icons

## 已实现功能

- 首页工具展示
- 搜索功能
- 分类筛选
- 工具详情页
- 收藏功能，本地保存到浏览器
- 响应式设计
- 深色模式
- 预置 100 个热门 AI 工具

## 分类

AI聊天、AI编程、Agent、自动化、内容创作、视频生成、图像生成、办公效率、流量增长。

## 运行项目

```bash
npm install
npm run dev
```

也可以使用 pnpm：

```bash
pnpm install
pnpm dev
```

打开：

```text
http://localhost:3000
```

生产构建：

```bash
npm run build
npm run start
```

## 项目结构

```text
app/                 Next.js 页面和全局样式
components/          搜索、筛选、卡片、收藏、主题切换组件
lib/tools.ts         100 个 AI 工具数据和查询函数
```
