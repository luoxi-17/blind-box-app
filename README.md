# 今日盲盒惊喜 H5 小应用

一个可直接部署的手机端盲盒网页应用，包含美食、游玩、SSS 隐藏款神秘礼物。

## 功能

- 手机端优先的奶油治愈风 UI
- 点击拆盲盒
- 按权重随机抽取
- 美食 / 游玩 / SSS 分类筛选
- 拆盒动效、粒子效果、震动反馈
- Web Audio API 即时音效，无需额外音频文件
- SSS 隐藏款专属金光特效
- 结果页生成分享海报 PNG
- 内置 AI 视觉参考图预览
- 无构建依赖，静态部署即可运行

## 项目结构

```txt
blind-box-app/
├── index.html
├── manifest.webmanifest
├── public/assets/
│   ├── home-reference.png
│   ├── food-reference.png
│   ├── play-reference.png
│   └── sss-reference.png
├── src/
│   ├── app.js
│   ├── blindBoxData.js
│   └── styles.css
└── docs/
    ├── AI_PROMPTS.md
    ├── AUDIO_PLAN.md
    ├── DEPLOY.md
    ├── SSS_EFFECTS.md
    └── UI_COPY.md
```

## 本地运行

建议在项目目录启动静态服务器：

```bash
python3 -m http.server 5173
```

然后打开：

```txt
http://localhost:5173
```

也可以直接上传到任意静态托管服务。

## 修改盲盒内容

编辑：

```txt
src/blindBoxData.js
```

`weight` 越高，抽中概率越高。
