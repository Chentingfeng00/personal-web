# 首页右侧复古装饰（牛皮纸档案风）实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 按参考图把首页右侧案例卡片区改造成「牛皮纸撕边垫底 + 复古档案卡（回形针/纸胶带/图钉）」质感，并在精选案例区做轻量呼应。

**Architecture:** 纯静态站（HTML/CSS/JS，无构建步骤）。只改 `index.html` 的 hero-stack 标记和 `css/style.css` 的样式；复用现有 `.reveal`/IntersectionObserver 入场机制（`js/main.js` 无需改动）。所有装饰为 CSS/SVG 绘制，零图片资源。

**Tech Stack:** 原生 HTML/CSS（clip-path、CSS 渐变、SVG data-URI 噪点）、headless Edge 截图验收。

**Spec:** `docs/superpowers/specs/2026-08-28-hero-retro-decoration-design.md`

**验收工具：** headless Edge 截图（无测试框架，视觉改动以截图 + 人工验收为准）：

```bash
"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --disable-gpu --screenshot="E:\work\作品集\personal web\build\shot_retro.png" --window-size=1440,900 "file:///E:/work/作品集/personal web/index.html"
```

若该路径不存在，用 `where msedge` 或检查 `C:\Program Files\Microsoft\Edge\Application\msedge.exe`。

---

## 背景坐标速查（供执行者定位现有代码）

- `index.html:48-78` — `.hero-art` / `.hero-stack` 区块，内含 `.stack-hatch`、`.stack-killline`（本计划删除）和三张 `.stack-card`（sc-3/sc-2/sc-1）
- `css/style.css:106-187` — hero 层叠卡片全部样式（killline、hatch、卡片、条纹 `::before`、定位 `.sc-1/2/3`）
- `css/style.css:255-289` — 精选案例区 `.case` / `.case-cover` / `.case-cover-num`
- `css/style.css:404-452` — 两档响应式断点（1024px / 640px），内含 `.stack-*` 覆盖
- `css/style.css:454-457` — `prefers-reduced-motion` 块
- `.hero-art` 已带 `reveal` 类，JS 会在进入视口时加 `is-in`（`js/main.js:61-69`），动效直接搭这个便车

---

### Task 1: 重构 hero-stack 的 HTML（垫底纸 + 道具 + 档案编号）

**Files:**
- Modify: `personal web/index.html:48-78`

- [ ] **Step 1: 替换 `.hero-stack` 内部标记**

将 `index.html` 中 `<div class="hero-stack">` 到对应关闭 `</div>` 之间（含 `.stack-hatch`、`.stack-killline` 两个 span）整体替换为：

```html
    <div class="hero-stack">
      <span class="stack-mat" aria-hidden="true"></span>
      <a class="stack-card sc-3" href="#viewer" data-page="17">
        <span class="prop prop-clip" aria-hidden="true">
          <svg viewBox="0 0 24 44" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 12v20a4.5 4.5 0 0 0 9 0V9a7.5 7.5 0 0 0-15 0v24a10.5 10.5 0 0 0 21 0V14"
              fill="none" stroke="#9A9186" stroke-width="2.4" stroke-linecap="round"/>
          </svg>
        </span>
        <img src="assets/case-cover-3.webp" alt="设计优化实践合集封面" loading="lazy" width="1254" height="1254">
        <div class="stack-card-body">
          <em>CASE 03</em>
          <h4>设计优化实践合集</h4>
          <span>信息层级 · 流程梳理 · 局内体验</span>
        </div>
        <i class="stack-no" aria-hidden="true">No.03</i>
      </a>
      <a class="stack-card sc-2" href="#viewer" data-page="10">
        <span class="prop prop-tape" aria-hidden="true"></span>
        <img src="assets/case-cover-2.webp" alt="省电模式体验优化封面" loading="lazy" width="1254" height="1254">
        <div class="stack-card-body">
          <em>CASE 02</em>
          <h4>省电模式体验优化</h4>
          <span>通知优先级 · 场景平衡 · 轻量化</span>
        </div>
        <i class="stack-no" aria-hidden="true">No.02</i>
      </a>
      <a class="stack-card sc-1" href="#viewer" data-page="3">
        <span class="prop prop-pin" aria-hidden="true"></span>
        <img src="assets/case-cover-1.webp" alt="斩杀线预警系统设计封面" loading="lazy" width="1254" height="1254">
        <div class="stack-card-body">
          <em>CASE 01</em>
          <h4>斩杀线预警系统设计</h4>
          <span>信息预警 · 决策辅助 · 风险感知</span>
        </div>
        <i class="stack-no" aria-hidden="true">No.01</i>
      </a>
    </div>
```

要点：删除了 `stack-hatch` 和 `stack-killline`；三张卡的 `href`/`data-page`/图片/文案与原版一致，不可改动。

- [ ] **Step 2: 浏览器打开确认无 JS 报错**

用 headless Edge 截图（命令见验收工具）。此时样式还没写，页面会「裸」：垫底纸是一块色块、道具未定位。预期：无布局崩溃即可，继续 Task 2。

- [ ] **Step 3: Commit**

```bash
cd "E:\work\作品集\personal web" && git add index.html && git commit -m "feat(hero): hero-stack 改为档案卡结构（垫底纸+道具+编号），移除斩杀线与斜纹贴片"
```

---

### Task 2: 牛皮纸垫底 + 卡片纸面质感 + 标签牌 + 编号签（CSS）

**Files:**
- Modify: `personal web/css/style.css:106-187`

- [ ] **Step 1: 用以下内容替换「`/* ---------- HERO · 案例预览层叠卡片 ---------- */`」到 `.sc-1 { ... }` 为止的整段样式**

（即删除 `.stack-killline`、`.stack-hatch`、旧 `.stack-card`、条纹 `::before`、旧 `.sc-1/2/3` 定位的全部规则，换成下面这组。注意保留其后 `/* ---------- SECTION 公共 ---------- */` 起的内容不动。）

```css
/* ---------- HERO · 复古档案卡 ---------- */
.hero-stack { position: absolute; inset: 0; }

/* 牛皮纸撕边垫底 */
.stack-mat {
  position: absolute; inset: 3% -4% 7% -5%;
  background: linear-gradient(155deg, #C9A97E, #B8946A);
  clip-path: polygon(2% 6%, 12% 1%, 28% 4%, 45% 0%, 63% 3%, 80% 1%, 94% 5%,
    99% 14%, 97% 28%, 100% 44%, 98% 60%, 100% 76%, 97% 90%, 88% 98%,
    72% 95%, 55% 99%, 38% 96%, 20% 100%, 6% 96%, 1% 86%, 3% 70%, 0% 54%, 2% 38%, 0% 22%);
  transform: rotate(-2deg);
  filter: drop-shadow(0 24px 26px rgba(56, 44, 34, .38));
}
/* 纸纹噪点（垫底与卡片共用） */
.stack-mat::after,
.stack-card::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");
  pointer-events: none;
}
.stack-mat::after { border-radius: 0; opacity: .07; }

.stack-card {
  position: absolute; width: 430px;
  display: flex; align-items: center; gap: 22px;
  padding: 20px 26px 20px 24px;
  background: #F7F0E2;
  border: 1px solid rgba(80, 60, 40, .18);
  border-radius: var(--radius);
  box-shadow: 0 18px 40px -18px rgba(56, 44, 34, .35),
    inset 0 0 0 1px rgba(255, 255, 255, .5),
    inset 0 -14px 24px -18px rgba(80, 60, 40, .28);
  transition: transform .48s cubic-bezier(.34, 1.56, .64, 1), box-shadow .5s, opacity .48s ease;
}
.stack-card::before { opacity: .05; }
.stack-card:hover {
  transform: rotate(0deg) translate(-12px, -10px) scale(1.055) !important;
  box-shadow: 0 34px 64px -22px rgba(56, 44, 34, .5);
  opacity: 1 !important;
  z-index: 9;
}
.stack-card img {
  width: 118px; height: 118px; flex: none;
  border-radius: 12px; object-fit: cover;
  border: 1px solid rgba(80, 60, 40, .12);
}
.stack-card-body { min-width: 0; position: relative; z-index: 1; }
/* CASE 标签牌 chip */
.stack-card em {
  display: inline-block; padding: 3px 10px 2px; border-radius: 4px;
  font-style: normal; font-size: 10.5px; font-weight: 800;
  letter-spacing: .18em; color: #F7F0E2; background: var(--red);
}
.sc-2 em { background: var(--teal); }
.sc-3 em { background: var(--ink); }
.stack-card h4 { font-size: 19px; font-weight: 800; margin-top: 8px; letter-spacing: .02em; }
.stack-card span {
  display: block; margin-top: 8px;
  font-size: 12.5px; color: var(--ink-soft); letter-spacing: .04em;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
/* 档案编号小签 */
.stack-no {
  position: absolute; right: 14px; bottom: 10px; z-index: 1;
  font-style: normal; font-family: var(--serif);
  font-size: 11px; letter-spacing: .12em; color: var(--ink-soft); opacity: .75;
  border: 1px solid rgba(90, 80, 73, .4); border-radius: 3px;
  padding: 1px 8px; background: rgba(255, 255, 255, .4);
}
/* 层叠定位（位置不变；transform/opacity 移入 Task 4 的动效规则） */
.sc-3 { top: 10%; right: 9%;  z-index: 1; }
.sc-2 { top: 36%; right: 19%; z-index: 2; }
.sc-1 { top: 60%; right: 3%;  z-index: 3; }
```

- [ ] **Step 2: headless Edge 截图检查**

Run: 截图命令（见验收工具），打开 `build\shot_retro.png` 检查：
Expected: 牛皮纸垫底出现在三张卡后面、带撕边和投影；卡片为米白纸面；CASE 标签为色块 chip；每张卡右下有 No.0x 编号；无斩杀线/斜纹残留。卡片全部无旋转（动效在 Task 4）。

- [ ] **Step 3: Commit**

```bash
cd "E:\work\作品集\personal web" && git add css/style.css && git commit -m "feat(hero): 牛皮纸撕边垫底+档案卡纸面质感+CASE标签牌+档案编号"
```

---

### Task 3: 固定道具（回形针 / 纸胶带 / 图钉）CSS

**Files:**
- Modify: `personal web/css/style.css`（追加在 Task 2 的 `.sc-1 { ... }` 定位规则之后、`/* ---------- SECTION 公共 ---------- */` 之前）

- [ ] **Step 1: 追加道具样式**

```css
/* ---------- 固定道具（回形针/纸胶带/图钉，纯装饰） ---------- */
.prop { position: absolute; pointer-events: none; z-index: 3; }

/* 回形针 · 卡3 顶部偏左，跨出卡缘 */
.prop-clip { top: -17px; left: 36px; transform: rotate(-6deg); filter: drop-shadow(1px 3px 2px rgba(56, 44, 34, .35)); }
.prop-clip svg { width: 22px; height: 42px; display: block; }

/* 纸胶带 · 卡2 右上角斜贴 */
.prop-tape {
  top: -12px; right: -26px; width: 92px; height: 26px;
  background: linear-gradient(180deg, rgba(216, 190, 144, .55), rgba(201, 172, 124, .45));
  clip-path: polygon(3% 0, 97% 4%, 100% 92%, 96% 100%, 4% 96%, 0 88%);
  transform: rotate(38deg);
  box-shadow: 0 2px 5px rgba(56, 44, 34, .14);
}

/* 图钉 · 卡1 左上角 */
.prop-pin { top: -8px; left: 24px; }
.prop-pin::before {
  content: ""; display: block; width: 18px; height: 18px; border-radius: 50%;
  background: radial-gradient(circle at 32% 30%, #D4534F, #8E1013 62%, #5E0A0C);
  box-shadow: 0 4px 6px rgba(56, 44, 34, .4);
}
.prop-pin::after {
  content: ""; position: absolute; left: 8px; top: 15px; width: 2px; height: 7px;
  background: rgba(34, 28, 22, .35); transform: rotate(12deg);
}
```

- [ ] **Step 2: 截图检查**

Run: 截图命令。
Expected: 卡3 顶部有金属灰回形针、卡2 右上斜贴一条半透明胶带、卡1 左上一枚红色立体图钉；道具不遮挡文字。

- [ ] **Step 3: Commit**

```bash
cd "E:\work\作品集\personal web" && git add css/style.css && git commit -m "feat(hero): 回形针/纸胶带/图钉三款固定道具（纯CSS/SVG）"
```

---

### Task 4: 盖章式入场动效 + reduced-motion 降级

**Files:**
- Modify: `personal web/css/style.css`（在 Task 3 道具样式之后追加；并修改 `prefers-reduced-motion` 块）

- [ ] **Step 1: 追加动效规则（搭 `.hero-art.is-in` 便车）**

```css
/* ---------- 盖章式入场（搭 .reveal/.is-in 便车） ---------- */
.hero-art .stack-mat {
  opacity: 0; transform: rotate(-2deg) scale(1.05);
  transition: opacity .5s ease, transform .6s cubic-bezier(.34, 1.56, .64, 1);
}
.hero-art .stack-card { opacity: 0; }
.hero-art .sc-1 { transform: rotate(3.5deg) translateY(16px) scale(1.06); transition-delay: 0ms; }
.hero-art .sc-2 { transform: rotate(-5deg) translateY(16px) scale(1.06); transition-delay: 120ms; }
.hero-art .sc-3 { transform: rotate(8deg) translateY(16px) scale(1.06); transition-delay: 240ms; }
.hero-art.is-in .stack-mat { opacity: 1; transform: rotate(-2deg) scale(1); }
.hero-art.is-in .sc-1 { transform: rotate(1.5deg); opacity: 1; }
.hero-art.is-in .sc-2 { transform: rotate(-3deg); opacity: .93; }
.hero-art.is-in .sc-3 { transform: rotate(6deg); opacity: .86; }
```

- [ ] **Step 2: 修改 `prefers-reduced-motion` 块（`css/style.css:454-457`）**

在该块内（`.reveal { ... }` 规则之后）追加：

```css
  .hero-art .stack-mat,
  .hero-art .stack-card { transition: none; }
  .hero-art:not(.is-in) .stack-mat { opacity: 1; transform: rotate(-2deg); }
  .hero-art:not(.is-in) .stack-card { opacity: 1; transform: none; }
  .hero-art:not(.is-in) .sc-3 { transform: rotate(6deg); opacity: .86; }
  .hero-art:not(.is-in) .sc-2 { transform: rotate(-3deg); opacity: .93; }
  .hero-art:not(.is-in) .sc-1 { transform: rotate(1.5deg); opacity: 1; }
```

（`.hero-art:not(.is-in)` 三行保证 JS 失效/未触发时卡片仍以最终姿态可见，与现有 `.reveal` 降级同思路。）

- [ ] **Step 3: 截图检查（截图时页面在视口顶部，`is-in` 应立即触发）**

Run: 截图命令。
Expected: 三张卡带最终旋转角（6° / -3° / 1.5°）与层叠透明度，与参考图气质一致；无闪烁错位。

- [ ] **Step 4: Commit**

```bash
cd "E:\work\作品集\personal web" && git add css/style.css && git commit -m "feat(hero): 卡片盖章式入场动效（错峰120ms）+ reduced-motion降级"
```

---

### Task 5: 精选案例区轻量呼应（胶带贴装 + CASE 标签牌）

**Files:**
- Modify: `personal web/css/style.css:255-289`（CASES 段）

- [ ] **Step 1: `.case-cover-num` 改为标签牌 chip**

将现有 `.case-cover-num { ... }` 规则（`css/style.css:263-268`）替换为：

```css
.case-cover-num {
  position: absolute; left: 18px; top: 18px; z-index: 2;
  padding: 5px 12px; border-radius: 4px;
  font-size: 11.5px; font-weight: 800; letter-spacing: .18em;
  background: var(--ink); color: var(--paper);
  box-shadow: 0 3px 8px -3px rgba(56, 44, 34, .4);
}
```

- [ ] **Step 2: 追加封面胶带贴装样式**

在 `.case-cover-num` 规则之后追加：

```css
/* 封面胶带贴装（呼应 hero 档案卡） */
.case-cover::before,
.case-cover::after {
  content: ""; position: absolute; z-index: 2;
  width: 84px; height: 22px;
  background: linear-gradient(180deg, rgba(216, 190, 144, .55), rgba(201, 172, 124, .45));
  clip-path: polygon(3% 0, 97% 4%, 100% 92%, 96% 100%, 4% 96%, 0 88%);
  box-shadow: 0 2px 5px rgba(56, 44, 34, .14);
}
.case-cover::before { left: -20px; top: 16px; transform: rotate(-35deg); }
.case-cover::after { right: -20px; top: 16px; transform: rotate(35deg); }
```

（`.case` 自身 `overflow: hidden`，胶带超出部分会被圆角容器裁掉，只留「压在照片上的斜胶带」效果，符合贴装感。）

- [ ] **Step 3: 截图检查（滚动到案例区需用带滚动的截图：临时把窗口高度加大）**

Run:

```bash
"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --disable-gpu --screenshot="E:\work\作品集\personal web\build\shot_retro_cases.png" --window-size=1440,3400 "file:///E:/work/作品集/personal web/index.html"
```

Expected: 三个案例封面左右上角各有一条斜胶带；`CASE 01/02/03` 变成墨色标签牌；页面其余区块无变化。

- [ ] **Step 4: Commit**

```bash
cd "E:\work\作品集\personal web" && git add css/style.css && git commit -m "feat(cases): 封面胶带贴装+CASE标签牌chip（全站轻量呼应）"
```

---

### Task 6: 响应式调整

**Files:**
- Modify: `personal web/css/style.css:404-452`（两档断点内的 `.stack-*` 规则）

- [ ] **Step 1: 1024px 断点**

现有 1024px 断点里 `.stack-hatch { right: 0; ... }` 一行删除（元素已不存在），其余 `.stack-card` 宽度与 `.sc-*` 位置规则保留不动。在断点内追加：

```css
  .prop-tape { width: 74px; height: 22px; right: -20px; }
```

- [ ] **Step 2: 640px 断点**

现有 640px 断点里删除 `.stack-killline em { display: none; }` 和 `.stack-hatch { ... }` 两行（元素已不存在），其余保留。在断点内追加：

```css
  .prop-clip { top: -14px; left: 26px; transform: rotate(-6deg) scale(.78); }
  .prop-tape { width: 64px; height: 18px; right: -16px; top: -10px; }
  .prop-pin { top: -6px; left: 18px; transform: scale(.78); }
  .stack-no { font-size: 10px; padding: 1px 6px; right: 10px; bottom: 8px; }
```

- [ ] **Step 3: 两个断点各截一张图**

Run:

```bash
"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --disable-gpu --screenshot="E:\work\作品集\personal web\build\shot_retro_1024.png" --window-size=1000,900 "file:///E:/work/作品集/personal web/index.html"
"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --disable-gpu --screenshot="E:\work\作品集\personal web\build\shot_retro_640.png" --window-size=600,900 "file:///E:/work/作品集/personal web/index.html"
```

Expected: 垫底纸随容器缩放无破版；道具缩小、不遮挡标题文字；卡片层叠正常。

- [ ] **Step 4: Commit**

```bash
cd "E:\work\作品集\personal web" && git add css/style.css && git commit -m "fix(responsive): 复古装饰在1024/640断点的道具尺寸适配"
```

---

### Task 7: 整体验收 + 收尾

**Files:**
- 无新改动（如发现问题，修复后按所属 Task 补提交）

- [ ] **Step 1: 全套截图**

分别用 1440×900（首屏）、1440×3400（全页）、1000×900、600×900 截图，逐一核对 spec「测试与验收」五条：

1. 右侧 = 牛皮纸垫底 + 三档案卡 + 三道具 + No.0x 编号，无斩杀线/斜纹残留
2. 入场动效按 sc-1→sc-2→sc-3 错峰（人工滚动验证；截图验证终态）
3. 1024 / 640 断点无破版
4. 案例区胶带 + chip 生效；About / Viewer / Contact 无变化
5. `git status` 干净，所有提交已入库

- [ ] **Step 2: 清理**

确认 `build/shot_retro*.png` 验收截图无保留价值后可删除（`build/` 历史截图已入库，删除会体现在 git status；保留亦可）。

- [ ] **Step 3: 请用户在真实浏览器验收**

请用户打开 `index.html` 检查：滚动入场动效手感、悬停行为、微信移动端实际效果。有不满回到对应 Task 修正。
