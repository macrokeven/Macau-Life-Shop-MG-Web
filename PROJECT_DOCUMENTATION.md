# Macau Life Shop 项目文档

## 项目概述

**项目名称**: BootstrapVue Argon Dashboard PRO
**版本**: 1.2.0
**作者**: Creative Tim
**项目类型**: Vue.js 管理后台模板

这是一个基于 Vue.js 2.x 和 Bootstrap 4 的专业级管理仪表板项目，使用 BootstrapVue 组件库和 Argon 设计系统。

## 技术栈

### 核心框架
- **Vue.js**: 2.7.14
- **Vue Router**: 3.5.2
- **Bootstrap**: 4.6.0
- **BootstrapVue**: 2.23.1

### 构建工具
- **Vue CLI**: 4.5.13
- **Webpack**: (通过 Vue CLI 集成)
- **Babel**: 使用 @vue/app 预设
- **Sass**: 1.56.1
- **Sass Loader**: 10.1.1

## 项目结构

```
Macau Life Shop/
├── public/                      # 静态资源目录
│   ├── favicon.png             # 网站图标
│   ├── img/                    # 图片资源
│   │   ├── brand/              # 品牌相关图片
│   │   ├── icons/              # 图标资源
│   │   └── theme/              # 主题图片
│   └── index.html              # HTML 模板
│
├── src/                        # 源代码目录
│   ├── App.vue                 # 根组件
│   ├── main.js                 # 应用入口文件
│   ├── polyfills.js            # 浏览器兼容性补丁
│   │
│   ├── assets/                 # 资源文件
│   │   ├── css/                # CSS 样式文件
│   │   └── sass/               # Sass 样式文件
│   │
│   ├── components/             # 可复用组件
│   │   ├── Badge.vue           # 徽章组件
│   │   ├── BaseAlert.vue       # 基础警告组件
│   │   ├── BaseButton.vue      # 基础按钮组件
│   │   ├── BaseDropdown.vue    # 基础下拉菜单
│   │   ├── BaseHeader.vue      # 基础头部组件
│   │   ├── BasePagination.vue  # 分页组件
│   │   ├── BaseProgress.vue    # 进度条组件
│   │   ├── BaseSlider.vue      # 滑块组件
│   │   ├── BaseSwitch.vue      # 开关组件
│   │   ├── BaseTable.vue       # 表格组件
│   │   ├── Breadcrumb/         # 面包屑导航
│   │   ├── ButtonCheckbox.vue  # 复选按钮
│   │   ├── ButtonRadioGroup.vue # 单选按钮组
│   │   ├── Cards/              # 卡片组件
│   │   ├── Charts/             # 图表组件
│   │   ├── CloseButton.vue     # 关闭按钮
│   │   ├── Collapse/           # 折叠面板
│   │   ├── Feed/               # 动态流组件
│   │   ├── Inputs/             # 输入组件
│   │   ├── LoadingPanel.vue    # 加载面板
│   │   ├── Modal.vue           # 模态框
│   │   ├── Navbar/             # 导航栏组件
│   │   ├── NotificationPlugin/ # 通知插件
│   │   ├── SidebarPlugin/      # 侧边栏插件
│   │   ├── Tabs/               # 标签页组件
│   │   ├── Timeline/           # 时间线组件
│   │   ├── WorldMap/           # 世界地图组件
│   │   └── index.js            # 组件导出文件
│   │
│   ├── directives/             # 自定义指令
│   │   └── click-ouside.js     # 点击外部指令
│   │
│   ├── plugins/                # Vue 插件
│   │   ├── dashboard-plugin.js # 仪表板插件
│   │   ├── globalComponents.js # 全局组件注册
│   │   └── globalDirectives.js # 全局指令注册
│   │
│   ├── routes/                 # 路由配置
│   │   ├── router.js           # 路由实例
│   │   ├── routes.js           # 路由定义
│   │   └── starterRouter.js    # 启动路由
│   │
│   ├── util/                   # 工具函数
│   │   └── throttle.js         # 节流函数
│   │
│   └── views/                  # 页面视图
│       ├── Calendar/           # 日历页面
│       ├── Charts.vue          # 图表页面
│       ├── Components/         # 组件展示页面
│       ├── Dashboard/          # 仪表板页面
│       ├── Forms/              # 表单页面
│       ├── GeneralViews/       # 通用视图（如404页面）
│       ├── Layout/             # 布局组件
│       ├── Maps/               # 地图页面
│       ├── Pages/              # 其他页面
│       ├── Starter/            # 启动页面
│       ├── Tables/             # 表格页面
│       ├── Widgets/            # 小部件
│       └── Widgets.vue         # 小部件页面
│
├── .editorconfig               # 编辑器配置
├── .eslintrc.js                # ESLint 配置
├── .gitignore                  # Git 忽略文件
├── .npmrc                      # NPM 配置
├── .postcssrc.js               # PostCSS 配置
├── babel.config.js             # Babel 配置
├── package.json                # 项目依赖配置
├── vue.config.js               # Vue CLI 配置
├── CHANGELOG.md                # 更新日志
├── ISSUE_TEMPLATE.md           # Issue 模板
└── readme.md                   # 项目说明
```

## 依赖包详细清单

### 核心依赖 (dependencies)

#### UI 框架和组件库
| 包名 | 版本 | 说明 |
|------|------|------|
| vue | 2.7.14 | Vue.js 核心框架 |
| bootstrap | 4.6.0 | Bootstrap CSS 框架 |
| bootstrap-vue | 2.23.1 | Bootstrap 的 Vue.js 实现 |
| element-ui | 2.15.12 | Element UI 组件库 |
| vue2-transitions | 0.3.0 | Vue 2 过渡动画库 |

#### 路由
| 包名 | 版本 | 说明 |
|------|------|------|
| vue-router | 3.5.2 | Vue.js 官方路由管理器 |

#### 图表和可视化
| 包名 | 版本 | 说明 |
|------|------|------|
| chart.js | 2.9.4 | JavaScript 图表库 |
| vue-chartjs | 3.5.1 | Chart.js 的 Vue.js 封装 |
| d3 | 7.7.0 | 数据可视化库 |
| datamaps | 0.5.9 | 地图可视化库 |

#### 日历和时间
| 包名 | 版本 | 说明 |
|------|------|------|
| @fullcalendar/core | 5.11.3 | FullCalendar 核心库 |
| @fullcalendar/daygrid | 5.11.3 | FullCalendar 日视图 |
| @fullcalendar/interaction | 5.11.3 | FullCalendar 交互功能 |
| @fullcalendar/timegrid | 5.11.3 | FullCalendar 时间网格 |
| @fullcalendar/vue | 5.11.3 | FullCalendar Vue 集成 |
| date-fns | 2.29.3 | 现代化的日期工具库 |
| flatpickr | 4.6.13 | 日期时间选择器 |
| vue-flatpickr-component | 8.1.6 | Flatpickr 的 Vue 组件 |

#### UI 增强组件
| 包名 | 版本 | 说明 |
|------|------|------|
| nouislider | 15.6.1 | 轻量级范围滑块 |
| perfect-scrollbar | 1.5.5 | 自定义滚动条 |
| sweetalert2 | 11.6.15 | 美化的弹窗提示 |
| dropzone | 5.9.3 | 文件拖拽上传 |
| quill | 1.3.7 | 富文本编辑器 |

#### 工具库
| 包名 | 版本 | 说明 |
|------|------|------|
| core-js | ^3.26.1 | JavaScript 标准库的 polyfill |
| es6-promise | 4.2.8 | ES6 Promise polyfill |
| fuse.js | 6.6.2 | 轻量级模糊搜索库 |
| vue-clipboard2 | 0.3.3 | 剪贴板功能 |
| vee-validate | 3.4.13 | Vue.js 表单验证库 |

#### 地图
| 包名 | 版本 | 说明 |
|------|------|------|
| @googlemaps/js-api-loader | 1.15.1 | Google Maps JavaScript API 加载器 |

### 开发依赖 (devDependencies)

#### Vue CLI 和构建工具
| 包名 | 版本 | 说明 |
|------|------|------|
| @vue/cli-service | 4.5.13 | Vue CLI 服务 |
| @vue/cli-plugin-babel | 4.5.13 | Vue CLI Babel 插件 |
| @vue/cli-plugin-eslint | 4.5.13 | Vue CLI ESLint 插件 |
| vue-template-compiler | 2.7.14 | Vue 模板编译器 |

#### 代码质量和风格
| 包名 | 版本 | 说明 |
|------|------|------|
| eslint | 7.32.0 | JavaScript 代码检查工具 |
| eslint-plugin-vue | 7.18.0 | Vue.js 专用 ESLint 插件 |
| @babel/eslint-parser | 7.15.7 | Babel ESLint 解析器 |

#### 样式处理
| 包名 | 版本 | 说明 |
|------|------|------|
| sass | ^1.56.1 | Sass CSS 预处理器 |
| sass-loader | 10.1.1 | Webpack Sass 加载器 |

#### Babel 插件
| 包名 | 版本 | 说明 |
|------|------|------|
| babel-plugin-component | 1.1.1 | 按需加载组件的 Babel 插件 |

## 配置文件说明

### 1. package.json
项目的核心配置文件，定义了：
- 项目元信息（名称、版本、作者）
- NPM 脚本命令
- 依赖包列表
- 浏览器兼容性配置

### 2. vue.config.js
Vue CLI 配置文件，包含：
- **别名配置**: `assets` 指向 `src/assets`
- **Lint 配置**: 启用保存时检查
- **CSS 配置**: 开发环境启用 source map

### 3. babel.config.js
Babel 编译配置：
- 使用 `@vue/app` 预设
- 配置 `babel-plugin-component` 实现 Element UI 按需加载

### 4. .eslintrc.js
ESLint 代码检查配置：
- 使用 Vue 基础规则
- 生产环境禁止 console 和 debugger
- 使用 @babel/eslint-parser 解析器

### 5. .postcssrc.js
PostCSS 配置：
- 启用 autoprefixer 自动添加浏览器前缀

### 6. .editorconfig
统一不同编辑器的代码风格

### 7. .npmrc
NPM 配置文件

## NPM 脚本命令

| 命令 | 说明 |
|------|------|
| `npm run serve` | 启动开发服务器（自动打开浏览器） |
| `npm run dev` | 同 `npm run serve` |
| `npm run build` | 构建生产版本 |
| `npm run lint` | 运行 ESLint 检查代码 |

## 浏览器兼容性

项目支持以下浏览器：
- 市场份额 > 1%
- 最近的 2 个版本
- 不支持 IE 10 及以下版本

支持的现代浏览器：
- Chrome (最新 2 个版本)
- Firefox (最新 2 个版本)
- Edge (最新 2 个版本)
- Safari (最新 2 个版本)
- Opera (最新 2 个版本)

## 主要功能模块

### 1. 仪表板 (Dashboard)
- 数据统计展示
- 图表可视化
- 访问数据表格
- 社交流量统计
- 任务列表

### 2. 表单 (Forms)
- 表单元素
- 表单验证
- 表单组件

### 3. 表格 (Tables)
- 常规表格
- 分页表格
- 可排序表格

### 4. 图表 (Charts)
- 折线图 (LineChart)
- 条形图 (BarChart)
- 饼图 (PieChart)
- 环形图 (DoughnutChart)

### 5. 地图 (Maps)
- Google Maps 集成
- 矢量地图

### 6. 日历 (Calendar)
- 事件管理
- 日程安排

### 7. 组件展示 (Components)
展示各种可复用的 UI 组件

### 8. 小部件 (Widgets)
各种统计和展示小部件

## 核心插件说明

### dashboard-plugin.js
仪表板核心插件，负责：
- 注册全局组件
- 注册全局指令
- 集成第三方库

### globalComponents.js
全局组件注册，自动导入并注册常用组件

### globalDirectives.js
全局指令注册，如 click-outside 指令

## 样式架构

项目使用 Sass 作为 CSS 预处理器：
- 采用 Argon Design System 设计风格
- 基于 Bootstrap 4.6.0
- 使用 BEM 命名规范
- 支持主题定制

## 开发建议

### 1. 组件开发
- 优先使用已有的 Base 组件
- 遵循 Vue.js 单文件组件规范
- 保持组件的可复用性

### 2. 路由管理
- 路由配置在 `src/routes/` 目录
- 使用懒加载优化性能

### 3. 状态管理
项目未使用 Vuex，适合中小型项目

### 4. 代码规范
- 遵循 ESLint 规则
- 使用 EditorConfig 统一编码风格
- 组件名使用 PascalCase
- 文件名使用 kebab-case 或 PascalCase

## 资源链接

- **官方演示**: https://demos.creative-tim.com/bootstrap-vue-argon-dashboard-pro/
- **文档**: https://www.creative-tim.com/learning-lab/bootstrap-vue/quick-start/argon-dashboard
- **下载页面**: https://www.creative-tim.com/product/bootstrap-vue-argon-dashboard-pro
- **许可协议**: https://www.creative-tim.com/license
- **技术支持**: https://www.creative-tim.com/contact-us
- **问题反馈**: https://github.com/creativetimofficial/ct-bootstrap-vue-argon-dashboard-pro/issues

## 许可证

Copyright 2022 Creative Tim (https://www.creative-tim.com/)

## 版本历史

当前版本: **1.2.0**

详细更新日志请查看 `CHANGELOG.md` 文件。
