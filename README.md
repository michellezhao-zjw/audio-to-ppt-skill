# Audio to PPT Skill

将音频文件自动转换为专业PPT演示文稿的技能。

## 功能

- 🎙️ **音频转录**：使用 OpenAI Whisper 自动转录音频内容
- 📝 **要点提取**：智能识别和总结关键要点
- 📊 **PPT生成**：生成结构化、专业的演示文稿
- 🎨 **多种风格**：支持学术、商务、科技等多种风格

## 安装依赖

```bash
# 安装 Whisper（音频转录）
pip install openai-whisper --break-system-packages

# 安装 pptxgenjs（PPT生成）
npm install pptxgenjs
```

## 使用方法

### 方法一：完整流程

1. **上传音频文件** 到 SOLO
2. **请求转换**：告诉 SOLO "请把这个音频转成PPT"
3. **等待处理**：SOLO 会自动转录、总结并生成PPT

### 方法二：命令行使用

```bash
# 1. 转录音频
cd /workspace/skills/audio-to-ppt
./transcribe.sh /path/to/audio.wav Chinese /data/user/work

# 2. 生成PPT
node generate_ppt.js \
  --title="生成式AI架构的五层解读" \
  --subtitle="从基础架构到应用层的完整技术体系" \
  --points="基础架构层|模型层|平台层|代理层|应用层" \
  --style="academic" \
  --font="STXingkai" \
  --output="/workspace/output.pptx"
```

## 参数说明

| 参数 | 说明 | 默认值 |
|------|------|--------|
| `--title` | PPT标题 | 音频内容总结 |
| `--subtitle` | PPT副标题 | 从音频中提取的关键要点 |
| `--points` | 要点列表（用\|分隔） | - |
| `--style` | 风格：academic/professional/tech | academic |
| `--font` | 字体 | STXingkai |
| `--output` | 输出路径 | /workspace/audio_summary.pptx |

## 支持的音频格式

- WAV
- MP3
- M4A
- FLAC
- OGG

## 风格选项

### academic（学术风格）
- 深海蓝 + 金色点缀
- 适合学术报告、技术分享
- 使用中文数字编号（壹、贰、叁...）

### professional（商务风格）
- 深灰 + 蓝色点缀
- 适合商务汇报、项目展示

### tech（科技风格）
- 青绿色调
- 适合技术演示、产品介绍

## 输出结构

生成的PPT包含以下幻灯片：

1. **封面页**：标题和副标题
2. **目录页**：要点概览
3. **内容页**：每个要点的详细说明
4. **总结页**：所有要点一览
5. **结束页**：感谢语

## 示例

```
用户：请把这段播客音频转成PPT，主题是"AI架构的五层解读"

SOLO执行：
1. 使用Whisper转录音频
2. 分析内容，提取5个关键要点
3. 生成学术风格的PPT
4. 保存到 /workspace/生成式AI架构五层解读.pptx
```

## 文件结构

```
/workspace/skills/audio-to-ppt/
├── SKILL.md          # 技能说明文档
├── README.md         # 使用指南
├── generate_ppt.js   # PPT生成脚本
└── transcribe.sh     # 音频转录脚本
```

## 注意事项

- 大于10MB的音频文件需要较长时间处理
- 中文音频建议指定 `--language Chinese`
- 生成的PPT可以在PowerPoint中进一步编辑
- 字体可能需要根据系统环境调整
