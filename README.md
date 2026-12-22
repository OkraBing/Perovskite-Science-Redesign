# 曜灵 · 钙钛矿科学发现平台（界面重做版）

基于 [zzzel/Perovskite-Science](https://github.com/zzzel/Perovskite-Science) 的 `cd12586`（2026-12-17）重做了产品界面。它是纯静态的交互演示，没有后端，也没有接入真实的模型服务和实验设备。

设计稿：[曜灵 Design System（Figma）](https://www.figma.com/design/DFCKpxbBVnPEduUg8yRISF)

在线查看：[科研平台](https://okrabing.github.io/Perovskite-Science-Redesign/) · [实验平台 2](https://okrabing.github.io/Perovskite-Science-Redesign/experiments-v2.html#workbench) · [实验平台 1](https://okrabing.github.io/Perovskite-Science-Redesign/experiments.html#workbench)

## 本地打开

```sh
python3 -m http.server 8843
```

| 页面 | 地址 | 状态 |
| --- | --- | --- |
| 科研平台 | `index.html` | 已重做 |
| 实验平台 2 | `experiments-v2.html#workbench` | 已重做 |
| 实验平台 1 | `experiments.html#workbench` | 已重做 |
| 完整 CAD 预览 | `step-preview.html` | 已换成新样式 |
| 产品官网 V1 到 V4 | `landing.html`、`landing-v2.html`、`landing-v3/`、`landing-v4/` | 保持原样 |

需要通过 HTTP 访问，直接双击 HTML 会导致三维模型加载失败。

## 设计系统在哪里

| 文件 | 作用 |
| --- | --- |
| `assets/darkroom/tokens.json` | 颜色、字号、间距、圆角的唯一来源，Figma 变量与它同名同值 |
| `assets/darkroom/tokens.css` | 由上面的文件生成，不要手改 |
| `assets/darkroom/theme.css` | 把旧变量接到新角色，加上组件细节 |
| `assets/darkroom/darkroom.js` | 确认弹窗、字段下的错误提示、模型加载进度线 |
| `design/DESIGN.md` | 设计原则和使用规则 |
| `design/REVIEW.md` | 15 轮评审记录 |
| `design/before`、`design/after` | 改版前后截图 |

改数值时，先改 `tokens.json`，再运行：

```sh
node assets/darkroom/build-tokens.cjs
```

## 和原仓库的差别

- 去掉了构建与测试脚本、npm 配置和三份对接文档，原说明保存在 `design/原项目说明.md`。其中提到的 `scripts/` 和 `npm test` 在这里不可用。
- `assets/vendor/experiment-scene.js` 和 `lab-scene.js` 是打包产物，这里直接改了背景色，前者还改了灯光。如果从原仓库重新构建，需要重新应用这些改动。
