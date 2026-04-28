# 音效方案

当前项目采用 Web Audio API 实时合成音效，不依赖外部音频文件。

## 普通开盒音效

- 波形：sine + triangle
- 音阶：A4 → C#5 → E5
- 时长：约 0.55s
- 感受：轻快、清脆、像“叮咚”

## SSS 隐藏款音效

- 波形：sine + triangle
- 音阶：C5 → E5 → G5 → C6
- 时长：约 0.75s
- 感受：升级、金光、稀有掉落

## 触觉反馈

- 普通结果：`[25, 40, 25]`
- SSS 结果：`[60, 40, 80, 40, 140]`

## 可替换音效文件

可后续加入：

```txt
public/audio/open-normal.mp3
public/audio/open-sss.mp3
public/audio/click-soft.mp3
```
