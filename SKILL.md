---
name: audio-to-ppt
description: "Convert audio files to presentation slides. Automatically transcribes audio content using Whisper, summarizes key points, and generates professional PPT presentations. Ideal for podcasts, lectures, interviews, and any spoken content that needs to be transformed into visual presentations."
---

# Audio to PPT Skill

## Overview

This skill converts audio files into professional PowerPoint presentations by:
1. Transcribing audio content using OpenAI Whisper
2. Extracting and summarizing key points
3. Generating a structured PPT with customizable styles

## Quick Reference

| Task | Command |
|------|---------|
| Transcribe audio | `whisper <audio_file> --model base --language Chinese --output_format txt --output_dir <dir>` |
| Generate PPT | Use pptxgenjs with the provided templates |

## Prerequisites

```bash
# Install Whisper for audio transcription
pip install openai-whisper --break-system-packages

# Install pptxgenjs for PPT generation
npm install pptxgenjs
```

## Workflow

### Step 1: Transcribe Audio

```bash
whisper <audio_file> --model base --language <language> --output_format txt --output_dir <output_dir>
```

**Parameters:**
- `--model`: Choose from `tiny`, `base`, `small`, `medium`, `large` (larger = more accurate but slower)
- `--language`: Specify language code (e.g., `Chinese`, `English`, `Japanese`)
- `--output_format`: `txt`, `json`, `srt`, `vtt`, etc.

### Step 2: Summarize Key Points

After transcription, analyze the content and extract:
- Main topic/theme
- 3-5 key points with supporting details
- Practical examples or applications
- Conclusions or takeaways

### Step 3: Generate PPT

Use the PPT generation script with the following customizable options:

**Style Options:**
- `academic`: Academic presentation style with elegant colors (deep blue + gold accents)
- `professional`: Modern business style with clean layouts
- `tech`: Technology-focused with vibrant colors

**Font Options:**
- `STXingkai`: 行楷 (Chinese calligraphy style)
- `SimHei`: 黑体 (Bold sans-serif)
- `Microsoft YaHei`: 微软雅黑
- `Georgia`: Serif font for English

## PPT Structure

The generated PPT follows this structure:

1. **Cover Slide**: Title and subtitle
2. **Table of Contents**: Overview of key points
3. **Content Slides**: One slide per key point with details
4. **Summary Slide**: Overview of all points
5. **Closing Slide**: Thank you message

## Customization

### Color Palette (Academic Style)

```javascript
const COLORS = {
  primary: '1B3A5C',      // Deep blue
  secondary: '2C5F7C',    // Medium blue
  accent: 'C4973B',       // Gold accent
  dark: '0F2439',         // Dark navy
  light: 'EDE8D9',        // Cream/parchment
  text: '2C3E50',         // Dark gray text
  bg: 'FAFAF5'            // Warm white background
};
```

### Layout Options

- **Two-column**: Left column for key points, right column for summary
- **Single-column**: Full-width content with header
- **Card-based**: Content organized in visual cards

## Example Usage

```
User: "Convert this podcast audio to a PPT about AI architecture"

1. Transcribe the audio file
2. Identify 5 key points about AI architecture layers
3. Generate PPT with academic style and STXingkai font
4. Output: Professional presentation ready for sharing
```

## Output

- PPT file saved to `/workspace/` directory
- File naming: `<topic_summary>.pptx`
- All text is editable in PowerPoint for further customization

## Notes

- Audio files larger than 10MB require command-line processing
- Whisper works best with clear audio recordings
- For Chinese content, use `--language Chinese` for better accuracy
- The PPT uses standard fonts that may need substitution on systems without the specified fonts
