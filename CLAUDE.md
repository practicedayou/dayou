# CLAUDE.md

## 项目定位

单机扑克牌数值游戏 V1.0.0，零依赖纯前端实现。核心目标是跑通「选牌 → 识别牌型 → 计分 → 胜负判定」完整引擎。

## 目录说明

```
index.html   游戏主体，单文件包含全部逻辑
PRD.html     需求文档，V1.0.0 范围定义和验收标准
DESIGN.html  设计规范，色板 / 卡牌组件 / 布局 CSS 参考实现
```

## 技术栈

- 纯 HTML + CSS + Vanilla JS，无构建工具，无外部依赖
- 字体：JetBrains Mono（数字）+ Noto Sans SC（正文），Google Fonts CDN 加载

## 核心模块（均在 index.html 内）

| 函数 | 职责 |
|------|------|
| `buildDeck()` | 生成标准 52 张牌 |
| `shuffle()` | Fisher-Yates 洗牌 |
| `detectHand(cards)` | 识别 10 种牌型，返回牌型对象 |
| `calcScore(ht, cards)` | 计算本次得分 |
| `playHand()` | 出牌：计分、补牌、判断胜负 |
| `discardHand()` | 弃牌：换牌不计分 |
| `render()` | 全量重绘 DOM（HUD、手牌、出牌区、弹窗） |

## 游戏常量

```js
TARGET     = 300   // 目标分
MAX_HANDS  = 4     // 出牌次数上限
MAX_DISC   = 3     // 弃牌次数上限
HAND_SIZE  = 8     // 手牌张数
MAX_SEL    = 5     // 单次最多选牌数
```

## 开发规范

- 不引入构建工具和框架，保持单文件可直接打开
- 修改计分规则只需改 `HAND_TYPES` 数组
- 新增牌型需同步更新 `detectHand` 优先级判断顺序
- CSS 变量统一在 `:root` 定义，颜色/圆角禁止硬编码散落

## 下一步规划

- v1.1.0：暗色风格打磨 / HUD 动效 / Toast / 进度条
- v1.2.0：小丑牌系统（8 张 Joker / 槽位 / 稀有度）
