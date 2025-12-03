# My Pages

这个目录用于存放所有自定义开发的新页面。

## 目录结构建议

```
my-pages/
├── README.md           # 本文件
├── ExamplePage.vue     # 示例页面
└── ...                 # 其他自定义页面
```

## 使用说明

1. 在此目录创建新的 Vue 页面组件
2. 在 `src/routes/routes.js` 中添加路由配置
3. 可以复用 `src/components/` 中的现有组件

## 注意事项

- 页面命名使用 PascalCase（如 MyNewPage.vue）
- 保持代码风格与项目一致
- 所有新页面统一在此目录管理，便于维护
