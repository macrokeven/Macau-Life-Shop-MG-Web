# Vue 3 升级计划

## 项目概况

**当前版本**: Vue 2.7.14
**目标版本**: Vue 3.x
**项目规模**:
- 65 个 Vue 页面组件
- 44 个可复用组件
- 26 个 JavaScript 文件
- 总计约 109 个 Vue 文件

---

## 一、复杂度评估总览

### 复杂度等级: **🔴 高复杂度 (8/10)**

### 关键挑战:
1. ❌ **BootstrapVue 不兼容** - 需要完全替换 UI 库
2. ❌ **Element UI 2.x 不兼容** - 需要升级到 Element Plus
3. ❌ **vue-chartjs 3.x 不兼容** - 需要升级到 v4/v5
4. ❌ **vee-validate 3.x API 完全重写** - 需要大量重构
5. ⚠️ **大量使用插槽旧语法** - 161 处需要更新
6. ⚠️ **自定义插件系统** - 需要重写 4 个核心插件

---

## 二、详细迁移步骤与工作量评估

### 阶段 1: 依赖包升级 (复杂度: 🔴 高)

#### 1.1 核心框架升级

| 包名 | 当前版本 | 目标版本 | 兼容性 | 工作量 |
|------|---------|---------|--------|-------|
| vue | 2.7.14 | 3.4.x | ❌ 破坏性变更 | 基础 |
| vue-router | 3.5.2 | 4.x | ❌ API 变更 | 2-4 小时 |
| @vue/cli-service | 4.5.13 | 5.x | ⚠️ 需要配置调整 | 1-2 小时 |

**主要变更:**
- `new Vue()` → `createApp()`
- `new VueRouter()` → `createRouter()`
- 路由 `mode: 'history'` → `history: createWebHistory()`
- 移除 `Vue.prototype.$xxx` → 使用 `app.config.globalProperties`

#### 1.2 UI 框架替换 (🔴 最高复杂度)

##### 方案 A: 使用 BootstrapVue Next (推荐)

| 包名 | 当前版本 | 目标版本 | 状态 | 影响范围 |
|------|---------|---------|------|---------|
| bootstrap-vue | 2.23.1 | bootstrap-vue-next | ⚠️ 开发中 (不稳定) | 全局 |

**BootstrapVue 不兼容问题:**
- BootstrapVue Next 仍在开发中,API 不稳定
- 部分组件缺失或不完整
- 可能需要混合使用原生 Bootstrap 5 + Vue 3

**工作量**: 40-80 小时

**影响文件**:
- 所有使用 `<b-*>` 组件的文件 (估计 80+ 个文件)
- 主要组件: `b-row`, `b-col`, `b-button`, `b-form`, `b-table`, `b-modal`, `b-nav`, `b-card` 等

**迁移难点:**
- 需要逐个组件检查 API 差异
- 可能需要自己封装部分组件
- 样式可能需要重新调整

##### 方案 B: 替换为其他 Vue 3 UI 库

**选项 1: Naive UI**
- ✅ 完全支持 Vue 3
- ✅ TypeScript 支持
- ❌ 设计风格不同,需要大量样式调整
- 工作量: 60-100 小时

**选项 2: PrimeVue**
- ✅ 功能全面
- ✅ 文档完善
- ❌ 设计风格差异大
- 工作量: 60-100 小时

**选项 3: 保留 Bootstrap 5 + 自定义封装**
- ✅ 保持视觉一致性
- ❌ 需要大量自定义开发
- 工作量: 80-120 小时

#### 1.3 Element UI 升级

| 包名 | 当前版本 | 目标版本 | 兼容性 | 工作量 |
|------|---------|---------|--------|-------|
| element-ui | 2.15.12 | element-plus | ❌ API 变更 | 4-8 小时 |

**变更内容:**
- 包名: `element-ui` → `element-plus`
- 按需导入方式变更
- 部分组件 API 变更
- 国际化方式变更

**影响文件**:
- `src/plugins/dashboard-plugin.js` (L15-16)
- `src/plugins/globalComponents.js` (L18, L41, L44-45)
- 所有使用 `el-*` 组件的页面

#### 1.4 表单验证库升级 (🔴 高复杂度)

| 包名 | 当前版本 | 目标版本 | 兼容性 | 工作量 |
|------|---------|---------|--------|-------|
| vee-validate | 3.4.13 | 4.x | ❌ 完全重写 | 20-40 小时 |

**重大变更:**
- `ValidationProvider` / `ValidationObserver` 组件移除
- 改用 Composition API 形式: `useField`, `useForm`
- 验证规则配置方式完全不同
- 需要重写所有表单验证逻辑

**影响文件** (估计 30+ 个文件):
- `src/components/Inputs/BaseInput.vue` (核心组件)
- `src/plugins/dashboard-plugin.js` (L25-34)
- `src/plugins/globalComponents.js` (L17, L42-43)
- 所有表单页面: `Forms/FormValidation/*`, `Forms/FormElements.vue`, `Forms/FormComponents.vue`
- 登录/注册页面: `Pages/Login.vue`, `Pages/Register.vue`
- 用户资料页面: `Pages/UserProfile/EditProfileForm.vue`

**迁移策略:**
1. 先改造 `BaseInput.vue` 组件适配新 API
2. 逐个页面迁移表单验证
3. 或考虑替换为其他验证库 (如 Formkit)

#### 1.5 图表库升级

| 包名 | 当前版本 | 目标版本 | 兼容性 | 工作量 |
|------|---------|---------|--------|-------|
| vue-chartjs | 3.5.1 | 5.x | ❌ API 大幅变更 | 8-12 小时 |
| chart.js | 2.9.4 | 4.x | ❌ 配置方式变更 | - |

**变更内容:**
- 不再使用 `extends: Line` 方式
- 改用 Composition API
- Chart.js v4 配置结构变化

**影响文件**:
- `src/components/Charts/LineChart.js`
- `src/components/Charts/BarChart.js`
- `src/components/Charts/PieChart.js`
- `src/components/Charts/DoughnutChart.js`
- `src/components/Charts/config.js`
- `src/components/Charts/globalOptionsMixin.js`

#### 1.6 日历库升级

| 包名 | 当前版本 | 目标版本 | 兼容性 | 工作量 |
|------|---------|---------|--------|-------|
| @fullcalendar/vue | 5.11.3 | 6.x | ⚠️ 轻微变更 | 2-4 小时 |

**变更内容:**
- 包名变更: `@fullcalendar/vue` → `@fullcalendar/vue3`
- API 基本兼容

#### 1.7 其他依赖

| 包名 | 当前版本 | 目标版本 | 兼容性 | 工作量 |
|------|---------|---------|--------|-------|
| vue-flatpickr-component | 8.1.6 | 11.x | ⚠️ 需要测试 | 1-2 小时 |
| vue-clipboard2 | 0.3.3 | 替换为 vue-clipboard3 | ❌ 需要替换 | 1-2 小时 |

---

### 阶段 2: 核心代码重构 (复杂度: 🔴 高)

#### 2.1 应用入口重构

**文件**: `src/main.js`

**当前代码:**
```javascript
import Vue from 'vue';
import DashboardPlugin from './plugins/dashboard-plugin';
import App from './App.vue';
import router from './routes/router';

Vue.use(DashboardPlugin);

new Vue({
  el: '#app',
  render: h => h(App),
  router
});
```

**升级后:**
```javascript
import { createApp } from 'vue';
import DashboardPlugin from './plugins/dashboard-plugin';
import App from './App.vue';
import router from './routes/router';

const app = createApp(App);
app.use(DashboardPlugin);
app.use(router);
app.mount('#app');
```

**工作量**: 0.5 小时

#### 2.2 路由系统重构

**文件**: `src/routes/router.js`

**主要变更:**
- `new VueRouter()` → `createRouter()`
- `scrollBehavior` 返回格式变更: `{ selector: to.hash }` → `{ el: to.hash }`

**工作量**: 1-2 小时

#### 2.3 自定义插件重构 (🔴 高复杂度)

##### 2.3.1 通知插件

**文件**: `src/components/NotificationPlugin/index.js`

**问题:**
- 使用 `new Vue()` 创建实例 (L47-56)
- 使用 `Vue.prototype.$notify` 全局注入 (L57-58)

**重构方案:**
```javascript
// 旧方式
Vue.prototype.$notify = app.notify;

// 新方式 (使用 provide/inject 或 app.config.globalProperties)
app.config.globalProperties.$notify = notify;
// 或使用 Composition API: provide('notify', notify)
```

**工作量**: 3-5 小时

##### 2.3.2 侧边栏插件

**文件**: `src/components/SidebarPlugin/index.js`

**问题:** 同上
**工作量**: 3-5 小时

##### 2.3.3 全局组件注册

**文件**: `src/plugins/globalComponents.js`

**变更:**
```javascript
// 旧方式
Vue.component(Badge.name, Badge);

// 新方式
app.component(Badge.name, Badge);
```

**工作量**: 1 小时

##### 2.3.4 全局指令注册

**文件**: `src/plugins/globalDirectives.js`

**变更:**
```javascript
// 旧方式
Vue.directive('click-outside', clickOutside);

// 新方式
app.directive('click-outside', clickOutside);
```

**注意:** 自定义指令的钩子函数名也需要更新:
- `bind` → `beforeMount`
- `inserted` → `mounted`
- `update` → (移除)
- `componentUpdated` → `updated`
- `unbind` → `unmounted`

**工作量**: 2-3 小时

#### 2.4 组件代码重构

##### 2.4.1 插槽语法更新 (大规模)

**影响**: 161 处插槽使用

**旧语法:**
```vue
<template slot="header">
  <h5>Header</h5>
</template>

<template slot-scope="{ data }">
  {{ data }}
</template>
```

**新语法:**
```vue
<template #header>
  <h5>Header</h5>
</template>

<template v-slot="{ data }">
  {{ data }}
</template>
```

**工作量**: 8-12 小时 (可以使用正则批量替换,但需要人工审核)

##### 2.4.2 $listeners 移除

**影响文件**: 3 个
- `src/components/Inputs/BaseInput.vue`
- `src/components/Inputs/FileInput.vue`
- `src/components/WorldMap/AsyncWorldMap.vue`

**问题:**
```javascript
// 旧方式
computed: {
  listeners() {
    return {
      ...this.$listeners,
      input: this.updateValue
    };
  }
}
```

**新方式:**
```javascript
// Vue 3 中 $listeners 合并到 $attrs
// 直接使用 v-bind="$attrs"
```

**工作量**: 2-3 小时

##### 2.4.3 $attrs 行为变更

**影响**: 所有使用 `inheritAttrs: false` 的组件

**变更:**
- Vue 3 中 `$attrs` 包含了 `class` 和 `style`
- 不再包含事件监听器 (已合并)

**工作量**: 2-3 小时

##### 2.4.4 v-model 语法变更

**影响**: 87 处 v-model 使用

**变更:**
- 自定义组件的 v-model prop: `value` → `modelValue`
- 事件: `input` → `update:modelValue`
- `.sync` 修饰符移除,统一使用 `v-model:propName`

**工作量**: 6-10 小时

##### 2.4.5 过滤器移除

**需要检查**: 是否使用了过滤器 `|`

**解决方案**: 改用方法或计算属性

**工作量**: 1-2 小时 (如果有使用)

#### 2.5 Composition API 迁移 (可选)

**建议**: 不强制全部迁移,新功能使用 Composition API

**可以考虑迁移的场景:**
- 复杂的状态逻辑
- 需要复用的逻辑
- 需要更好 TypeScript 支持的代码

**工作量**: 20-60 小时 (如果全面迁移)

---

### 阶段 3: 构建配置调整 (复杂度: 🟡 中)

#### 3.1 Vue CLI 升级

**文件**: `package.json`, `vue.config.js`

**变更:**
- 升级到 Vue CLI 5.x
- Webpack 4 → Webpack 5
- 可能需要调整 Webpack 配置

**工作量**: 2-4 小时

#### 3.2 Babel 配置

**文件**: `babel.config.js`

**变更:**
- `@vue/app` 预设可能需要更新
- Element Plus 按需导入插件

**工作量**: 1-2 小时

#### 3.3 ESLint 配置

**文件**: `.eslintrc.js`

**变更:**
- `plugin:vue/essential` → `plugin:vue/vue3-essential`

**工作量**: 0.5 小时

---

### 阶段 4: 测试与调试 (复杂度: 🔴 高)

#### 4.1 功能测试

**需要测试的模块:**
- ✅ 路由导航 (所有页面)
- ✅ 表单提交与验证 (10+ 个表单页面)
- ✅ 图表渲染 (Dashboard, Charts 页面)
- ✅ 日历功能
- ✅ 地图功能
- ✅ 表格操作 (排序、分页、筛选)
- ✅ 通知系统
- ✅ 侧边栏交互
- ✅ 模态框
- ✅ 下拉菜单
- ✅ 所有 UI 组件

**工作量**: 20-40 小时

#### 4.2 浏览器兼容性测试

**测试浏览器:**
- Chrome
- Firefox
- Safari
- Edge

**工作量**: 4-8 小时

#### 4.3 性能优化

**检查项:**
- 首屏加载时间
- 包体积分析
- 代码分割优化
- 懒加载检查

**工作量**: 4-8 小时

---

## 三、风险评估

### 🔴 高风险项

1. **BootstrapVue 替换**
   - **风险**: BootstrapVue Next 不稳定,可能导致大量组件需要重写
   - **影响**: 可能导致项目延期 2-4 周
   - **缓解措施**: 提前做 POC,评估可行性

2. **vee-validate 重构**
   - **风险**: API 变化巨大,容易遗漏验证逻辑
   - **影响**: 表单功能可能出现漏洞
   - **缓解措施**: 完整的表单测试用例

3. **自定义插件系统**
   - **风险**: 状态管理可能出现问题
   - **影响**: 通知、侧边栏等核心功能失效
   - **缓解措施**: 分步迁移,充分测试

### 🟡 中风险项

1. **图表库升级**
   - **风险**: 图表配置复杂,可能出现渲染问题
   - **影响**: Dashboard 核心功能受影响
   - **缓解措施**: 详细对比文档,逐个图表迁移

2. **插槽语法批量修改**
   - **风险**: 批量替换可能出错
   - **影响**: 组件渲染异常
   - **缓解措施**: 分批修改,每次提交前测试

### 🟢 低风险项

1. 路由升级
2. 全局组件/指令注册
3. 构建配置调整

---

## 四、总工作量估算

### 保守估算 (小时)

| 阶段 | 最少工时 | 最多工时 | 平均工时 |
|------|---------|---------|---------|
| **阶段 1: 依赖包升级** | 80 | 160 | 120 |
| - BootstrapVue 替换 | 40 | 80 | 60 |
| - Element UI 升级 | 4 | 8 | 6 |
| - vee-validate 重构 | 20 | 40 | 30 |
| - 图表库升级 | 8 | 12 | 10 |
| - 其他依赖 | 8 | 20 | 14 |
| **阶段 2: 核心代码重构** | 48 | 103 | 75 |
| - 应用入口 | 0.5 | 0.5 | 0.5 |
| - 路由系统 | 1 | 2 | 1.5 |
| - 自定义插件 | 9 | 14 | 11.5 |
| - 组件重构 | 19 | 30 | 24.5 |
| - Composition API (可选) | 20 | 60 | 40 |
| **阶段 3: 构建配置** | 4 | 7 | 5.5 |
| **阶段 4: 测试调试** | 28 | 56 | 42 |
| **总计 (不含 Composition API)** | **140** | **266** | **202** |
| **总计 (含 Composition API)** | **160** | **326** | **242** |

### 时间估算 (工作日)

**假设每天有效开发时间 6 小时:**

| 场景 | 工时 | 天数 | 周数 |
|------|------|------|------|
| **最乐观** | 140 | 23 | 4.6 周 |
| **现实估算** | 202 | 34 | 6.8 周 |
| **最悲观** | 266 | 44 | 8.8 周 |
| **含全面 Composition API** | 242 | 40 | 8 周 |

**建议预留时间**: **2-3 个月** (考虑不可预见的问题和测试调整)

---

## 五、推荐迁移策略

### 策略 A: 完整迁移 (推荐用于新项目/长期维护)

**步骤:**
1. 创建新分支 `vue3-migration`
2. 按阶段逐步迁移
3. 每完成一个阶段进行测试
4. 最后合并到主分支

**优点:**
- 彻底解决技术债
- 利用 Vue 3 新特性
- 长期维护成本低

**缺点:**
- 时间成本高
- 风险集中

**适用场景:**
- 项目需要长期维护
- 团队有充足时间
- 需要利用 Vue 3 新特性

### 策略 B: 渐进式迁移

**使用 @vue/compat (Vue 3 兼容模式):**

```javascript
import { createApp } from 'vue/compat';
```

**步骤:**
1. 先升级核心依赖到 Vue 3
2. 开启兼容模式
3. 逐个模块/页面迁移
4. 最后关闭兼容模式

**优点:**
- 风险分散
- 可以边开发新功能边迁移
- 回滚成本低

**缺点:**
- 迁移周期更长
- 代码库会存在两种风格

**适用场景:**
- 项目需要持续开发
- 无法停止业务功能开发
- 团队成员对 Vue 3 不熟悉

### 策略 C: 保持 Vue 2 (不推荐)

**理由:**
- Vue 2 官方支持已结束 (2023 年底)
- 生态逐渐迁移到 Vue 3
- 安全更新可能停止

---

## 六、替代方案建议

如果迁移成本太高,可以考虑:

### 方案 1: 重构为微前端

将新功能用 Vue 3 开发,老功能保持 Vue 2,使用 qiankun / micro-app 整合

**优点:** 新老并存,逐步替换
**缺点:** 架构复杂度增加

### 方案 2: 重写

如果设计需要大幅调整,可以考虑用 Vue 3 重写

**优点:** 技术栈全新,可以优化架构
**缺点:** 成本极高

---

## 七、优先级建议

### 必须做 (P0)
1. ✅ Vue 核心升级
2. ✅ Vue Router 升级
3. ✅ 构建工具升级
4. ✅ 应用入口重构
5. ✅ 自定义插件重构

### 应该做 (P1)
1. ✅ BootstrapVue 替换 (如果选择方案 A)
2. ✅ Element UI 升级
3. ✅ vee-validate 重构
4. ✅ 插槽语法更新
5. ✅ $listeners / $attrs 迁移
6. ✅ 图表库升级

### 可以做 (P2)
1. ⚠️ Composition API 全面迁移
2. ⚠️ TypeScript 支持
3. ⚠️ Pinia 状态管理 (如果需要)

---

## 八、所需技能

团队成员需要掌握:
1. Vue 3 Composition API
2. Vue 3 新特性 (Teleport, Fragments, Suspense)
3. Vue Router 4
4. Element Plus
5. 新的表单验证库
6. Webpack 5 / Vite (如果切换)
7. 调试和问题排查能力

---

## 九、检查清单

### 迁移前
- [ ] 备份当前代码
- [ ] 创建迁移分支
- [ ] 制定回滚计划
- [ ] 确认团队技术储备
- [ ] 评估 UI 库替换方案
- [ ] 建立测试环境

### 迁移中
- [ ] 依赖包版本升级
- [ ] 核心代码重构
- [ ] 组件逐个迁移
- [ ] 单元测试编写
- [ ] 功能测试
- [ ] 性能测试
- [ ] 浏览器兼容性测试

### 迁移后
- [ ] 代码审查
- [ ] 文档更新
- [ ] 部署到测试环境
- [ ] UAT 测试
- [ ] 性能监控
- [ ] 灰度发布
- [ ] 全量发布

---

## 十、结论与建议

### 复杂度总结
- **整体复杂度**: 🔴 **高 (8/10)**
- **预计工时**: **200-250 小时**
- **预计周期**: **2-3 个月**

### 最大挑战
1. **BootstrapVue 替换** - 可能是最耗时的部分
2. **vee-validate 重构** - API 变化巨大
3. **大量插槽语法更新** - 需要细心处理

### 建议
1. **如果项目需要长期维护**: 推荐完整迁移,选择稳定的 Vue 3 UI 库
2. **如果时间有限**: 使用 Vue Compat 渐进式迁移
3. **UI 库选择**: 建议评估 BootstrapVue Next 稳定性,或考虑切换到 Element Plus + 自定义样式
4. **团队培训**: 迁移前组织 Vue 3 技术培训
5. **分阶段验收**: 每个阶段完成后进行测试验收,降低风险

### 是否值得迁移?
- ✅ **值得** - 如果项目需要维护 1 年以上
- ❌ **不值得** - 如果项目即将下线或重构

---

## 附录: 参考资源

- [Vue 3 迁移指南](https://v3-migration.vuejs.org/)
- [Vue Router 4 迁移指南](https://router.vuejs.org/guide/migration/)
- [BootstrapVue Next](https://github.com/bootstrap-vue/bootstrap-vue-next)
- [Element Plus 文档](https://element-plus.org/)
- [vee-validate 4 文档](https://vee-validate.logaretm.com/v4/)
- [vue-chartjs 5 文档](https://vue-chartjs.org/)
