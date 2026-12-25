---
layout: home

hero:
  name: OH-Arsenal
  text: ArkTS 高性能响应式状态管理与依赖注入框架
  tagline: 填补 OpenHarmony 生态空白 — 首个专为 ArkTS 设计的一体化应用基础库
  actions:
    - theme: brand
      text: 快速开始 →
      link: /guide/getting-started
    - theme: alt
      text: API 参考
      link: /api/inject
    - theme: alt
      text: GitHub
      link: https://github.com/dickeryang/oh-arsenal

features:
  - icon: 🔧
    title: oh-inject 依赖注入
    details: 编译期注解 + 运行期容器，零反射开销。支持 singleton/transient 作用域、循环依赖检测、类型安全解析。
  - icon: 📊
    title: oh-state 状态管理
    details: 响应式状态，精准更新。基于 Proxy 依赖追踪 + 批量更新优化，类 Redux/MobX 但更轻量。
  - icon: 📡
    title: oh-bridge 事件总线
    details: 类型安全、生命周期感知、模块隔离。@Subscribe 装饰器自动管理订阅生命周期，避免内存泄漏。
  - icon: 💾
    title: oh-persist 持久化
    details: 透明持久化，增量序列化，版本迁移。支持 preferences/relationalStore/file 多种适配器。
  - icon: ⚡
    title: 性能优先
    details: 关键路径优化，状态更新延迟 <1ms。批量更新合并、懒计算、对象池复用。
  - icon: 🛡️
    title: 类型安全
    details: 全链路 TypeScript 类型检查，编译期发现错误。泛型约束确保依赖解析正确性。
---

## 为什么选择 OH-Arsenal？

当前 OpenHarmony 生态缺少成熟的「状态管理 + 依赖注入」基础设施。OH-Arsenal 是**首个**专为 ArkTS 设计的一体化解决方案：

| 痛点 | OH-Arsenal 方案 |
|------|----------------|
| 跨组件状态共享困难（prop drilling） | 全局 Store + 响应式订阅，深层组件直接访问 |
| 依赖注入空白（大量单例模式） | 编译期注解 + 运行期容器，可测试、可维护 |
| 跨模块通信缺乏标准 | 类型安全事件总线 + 生命周期自动管理 |
| 状态持久化手动处理 | 透明持久化 + 版本迁移 + 增量序列化 |

## 快速体验

```typescript
import { defineStore, UseStore } from '@oh-arsenal/state';

// 定义 Store
const counterStore = defineStore('counter', {
  state: () => ({ count: 0 }),
  actions: {
    increment() { this.state.count++ }
  },
  getters: {
    doubleCount() { return this.state.count * 2 }
  }
});

// 在组件中使用
@Entry
@Component
struct CounterPage {
  @UseStore('counter')
  counterStore: Store<any>;
  
  build() {
    Column {
      Text(`${this.counterStore.state.count}`)
      Button('+').onClick(() => this.counterStore.callAction('increment'))
      Text(`Double: ${this.counterStore.getGetter('doubleCount')}`)
    }
  }
}
```

## 核心优势

- **填补空白**：首个 ArkTS 一体化基础库，对标 Android Hilt/Koin + iOS Swinject
- **性能优先**：Proxy 依赖追踪 + 批量更新，状态更新 <1ms
- **类型安全**：全链路 TypeScript 检查，编译期发现错误
- **渐进采用**：模块化设计，按需引入，无需一次性迁移
- **官方兼容**：与 OpenHarmony 系统 API 无缝对接

## 生态现状

基于对 AtomGit 上 OpenHarmony 频道（6983+ 仓库）的调研：

| 维度 | 覆盖情况 |
|------|---------|
| 系统内核/UI/多媒体 | ✅ 完备 |
| 跨平台框架（Flutter/Cordova） | ✅ 活跃 |
| **ArkTS 三方库** | ⚠️ **稀缺**（仅 ohrouter/dialoghub 等少量） |
| **状态管理 + DI** | ❌ **空白**（OH-Arsenal 填补） |

## 竞品能力矩阵

与主流平台方案对比，OH-Arsenal 是 ArkTS 生态唯一的一体化选择：

| 能力 | OH-Arsenal | Redux/MobX | Hilt/Koin | Swinject | 官方装饰器 |
|------|:-----------:|:-----------:|:---------:|:---------:|:----------:|
| 目标平台 | **OpenHarmony** | React/Vue | Android | iOS | OpenHarmony |
| 响应式状态管理 | ✅ | ✅ | ❌ | ❌ | ⚠️ 局部 |
| 依赖注入容器 | ✅ | ❌ | ✅ | ✅ | ❌ |
| 跨模块事件总线 | ✅ | ❌ | ❌ | ❌ | ❌ |
| 状态持久化 | ✅ | 插件 | ❌ | ❌ | ❌ |
| 循环依赖检测 | ✅ | — | ✅ | ✅ | — |
| 编译期零反射 | ✅ | — | ✅ | ❌ | — |
| 包体积 | **<15KB** | 中 | 大 | 小 | 0（内置） |

> 官方 `@State`/`@Link` 适合单组件局部状态，但中大型项目的跨组件共享、模块解耦、依赖可测试性均需额外基础设施——这正是 OH-Arsenal 的定位。

## 代码量对比：同一个计数器

::: details 官方装饰器方案（跨组件需逐层传递）
```typescript
// 父组件：手动创建并持有状态
@Entry
@Component
struct ParentPage {
  @State count: number = 0;  // 状态锁在父组件

  build() {
    Column {
      // 必须逐层 @Prop 下传，深层组件形成 prop drilling
      ChildLevel1({ count: this.count })
    }
  }
}

@Component
struct ChildLevel1 {
  @Prop count: number;        // 逐层接收
  build() {
    Column {
      // 再下一层还要继续 @Prop 传递…
      ChildLevel2({ count: this.count })
      Button('+').onClick(() => {
        this.count++;         // 修改需 @Prop 回传或回调链
      })
    }
  }
}
```
:::

::: details OH-Arsenal 方案（任意深度直接访问）
```typescript
// 定义一次，全局共享
const counterStore = defineStore('counter', {
  state: () => ({ count: 0 }),
  actions: {
    increment() { this.state.count++ }
  },
  getters: {
    doubleCount() { return this.state.count * 2 }
  }
});

// 任意深层组件直接注入，无 prop drilling
@Component
struct AnyDepthChild {
  @UseStore('counter')
  store: Store<any>;

  build() {
    Column {
      Text(`${this.store.state.count}`)
      Text(`Double: ${this.store.getGetter('doubleCount')}`)
      Button('+').onClick(() => this.store.callAction('increment'))
    }
  }
}
```
:::

## 模块能力矩阵

| 模块 | 核心 API | 关键特性 | 文档 |
|------|---------|---------|------|
| **oh-inject** | `Container` `@Provide` `@Inject` | singleton/transient 作用域、循环依赖检测、批量解析 | [API →](/api/inject) |
| **oh-state** | `defineStore` `@UseStore` | Proxy 依赖追踪、批量更新、getters 懒计算 | [API →](/api/state) |
| **oh-bridge** | `createEventBus` `@Subscribe` | Channel 模块隔离、优先级、once、过滤器 | [API →](/api/bridge) |
| **oh-persist** | `createPersistor` | 立即/延迟/增量策略、版本迁移、字段过滤、加密 | [API →](/api/persist) |

## 下一步

- [快速开始指南](/guide/getting-started) — 5 分钟上手
- [API 参考](/api/inject) — 完整 API 文档
- [实战示例](/samples/counter) — 计数器/待办清单/电商首页
- [开发路线图](/roadmap) — 版本规划与里程碑

---

**Apache License 2.0** | Made with ❤️ for OpenHarmony Community