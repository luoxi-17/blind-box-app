# SSS 特效方案

当前已实现：

1. 金色粒子爆发
2. SSS 结果页金光背景
3. SSS 稀有度徽章金色渐变
4. SSS 开盒音阶
5. 更强震动反馈
6. 分享海报金色主题

## 代码位置

- 粒子：`src/app.js` → `createParticles(mode)`
- 音效：`src/app.js` → `playTone(kind)`
- 震动：`src/app.js` → `vibrate(pattern)`
- 金光样式：`src/styles.css` → `.sss-mode`
- 海报主题：`src/app.js` → `drawPoster(item)`

## 可继续增强

- SSS 专属“金光锁定”过渡
- SSS 专属倒计时
- 徽章旋转与礼盒爆光
- 背景局部放射光束
