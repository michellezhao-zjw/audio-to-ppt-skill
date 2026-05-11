/**
 * Audio to PPT Generator - Academic Style Template
 * 
 * This script generates a professional PPT from summarized audio content.
 * Usage: node generate_ppt.js --title "Title" --points "Point1|Point2|Point3" --output "output.pptx"
 */

const PptxGenJS = require("pptxgenjs");

// Parse command line arguments
function parseArgs() {
  const args = process.argv.slice(2);
  const result = {
    title: '音频内容总结',
    subtitle: '从音频中提取的关键要点',
    points: [],
    style: 'academic',
    font: 'STXingkai',
    output: '/workspace/audio_summary.pptx'
  };
  
  args.forEach(arg => {
    const [key, ...values] = arg.split('=');
    const value = values.join('=');
    switch(key) {
      case '--title': result.title = value; break;
      case '--subtitle': result.subtitle = value; break;
      case '--points': result.points = value.split('|'); break;
      case '--style': result.style = value; break;
      case '--font': result.font = value; break;
      case '--output': result.output = value; break;
    }
  });
  
  return result;
}

// Color Palettes
const PALETTES = {
  academic: {
    primary: '1B3A5C',
    secondary: '2C5F7C',
    accent: 'C4973B',
    dark: '0F2439',
    light: 'EDE8D9',
    text: '2C3E50',
    subtext: '5D6D7E',
    bg: 'FAFAF5',
    cardBg: 'FFFFFF'
  },
  professional: {
    primary: '2C3E50',
    secondary: '34495E',
    accent: '3498DB',
    dark: '1A252F',
    light: 'ECF0F1',
    text: '2C3E50',
    subtext: '7F8C8D',
    bg: 'F5F6FA',
    cardBg: 'FFFFFF'
  },
  tech: {
    primary: '028090',
    secondary: '00A896',
    accent: '02C39A',
    dark: '1B4965',
    light: 'CAE9FF',
    text: '1B4965',
    subtext: '5D6D7E',
    bg: 'F8F9FA',
    cardBg: 'FFFFFF'
  }
};

// Chinese number mapping
const CHINESE_NUMS = ['壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖', '拾'];

function generatePPT(config) {
  const pres = new PptxGenJS();
  
  // Layout settings
  pres.layout = 'LAYOUT_16x9';
  const SLIDE_W = 10;
  const SLIDE_H = 5.625;
  const MARGIN = 0.5;
  const CONTENT_X = MARGIN;
  const CONTENT_W = SLIDE_W - (2 * MARGIN);
  
  // Get color palette
  const COLORS = PALETTES[config.style] || PALETTES.academic;
  const FONT = config.font;
  
  // Slide 1: Cover
  let slide1 = pres.addSlide();
  slide1.background = { color: COLORS.dark };
  slide1.addShape(pres.shapes.RECTANGLE, { x: 2, y: 1.0, w: 6, h: 0.04, fill: { color: COLORS.accent } });
  slide1.addText(config.title, {
    x: CONTENT_X, y: 1.3, w: CONTENT_W, h: 1.2,
    fontSize: 38, bold: true, color: COLORS.white, align: 'center',
    fontFace: FONT, charSpacing: 3
  });
  slide1.addShape(pres.shapes.RECTANGLE, { x: 2, y: 2.7, w: 6, h: 0.04, fill: { color: COLORS.accent } });
  slide1.addText(config.subtitle, {
    x: CONTENT_X, y: 3.0, w: CONTENT_W, h: 0.6,
    fontSize: 18, color: COLORS.light, align: 'center', fontFace: FONT
  });
  
  // Slide 2: Table of Contents
  let slide2 = pres.addSlide();
  slide2.background = { color: COLORS.bg };
  slide2.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: SLIDE_W, h: 0.06, fill: { color: COLORS.accent } });
  slide2.addText("目  录", {
    x: CONTENT_X, y: 0.4, w: CONTENT_W, h: 0.8,
    fontSize: 30, bold: true, color: COLORS.primary, align: 'center',
    fontFace: FONT, charSpacing: 6
  });
  slide2.addShape(pres.shapes.RECTANGLE, { x: 3.5, y: 1.2, w: 3, h: 0.03, fill: { color: COLORS.accent } });
  
  let tocY = 1.5;
  config.points.forEach((point, index) => {
    slide2.addShape(pres.shapes.OVAL, {
      x: CONTENT_X + 0.3, y: tocY, w: 0.55, h: 0.55,
      fill: { color: COLORS.primary }, line: { color: COLORS.accent, width: 1.5 }
    });
    slide2.addText(CHINESE_NUMS[index] || (index + 1).toString(), {
      x: CONTENT_X + 0.3, y: tocY, w: 0.55, h: 0.55,
      fontSize: 16, bold: true, color: COLORS.white, align: 'center', fontFace: FONT
    });
    slide2.addText(point.title || point, {
      x: CONTENT_X + 1.1, y: tocY + 0.1, w: 7.5, h: 0.4,
      fontSize: 16, color: COLORS.text, fontFace: FONT
    });
    tocY += 0.7;
  });
  
  // Content Slides
  const colors = [COLORS.primary, COLORS.secondary, '3A6B8C', '4A7C6F', '8B5E3C'];
  config.points.forEach((point, index) => {
    let slide = pres.addSlide();
    slide.background = { color: COLORS.bg };
    
    const color = colors[index % colors.length];
    slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: SLIDE_W, h: 1.0, fill: { color: color } });
    slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 1.0, w: SLIDE_W, h: 0.04, fill: { color: COLORS.accent } });
    slide.addText(`${CHINESE_NUMS[index] || (index + 1)} · ${point.title || `要点${index + 1}`}`, {
      x: CONTENT_X, y: 0.2, w: CONTENT_W, h: 0.7,
      fontSize: 26, bold: true, color: COLORS.white, fontFace: FONT, charSpacing: 2
    });
    
    // Content card
    let card = slide.addShape(pres.shapes.RECTANGLE, {
      x: CONTENT_X, y: 1.3, w: CONTENT_W, h: 3.6,
      fill: { color: COLORS.cardBg }, line: { color: color, width: 1.5 }, rectRadius: 0.05
    });
    card.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: CONTENT_W, h: 0.5, fill: { color: color } });
    card.addText("核心内容", {
      x: 0.3, y: 0.05, w: 3.5, h: 0.4,
      fontSize: 18, bold: true, color: COLORS.white, fontFace: FONT
    });
    card.addText(point.content || point.details || point, {
      x: 0.3, y: 0.7, w: CONTENT_W - 0.6, h: 2.5,
      fontSize: 14, color: COLORS.text, fontFace: FONT, lineSpacingMultiple: 1.8
    });
  });
  
  // Summary Slide
  let summarySlide = pres.addSlide();
  summarySlide.background = { color: COLORS.dark };
  summarySlide.addShape(pres.shapes.RECTANGLE, { x: 2, y: 0.3, w: 6, h: 0.03, fill: { color: COLORS.accent } });
  summarySlide.addText("内容总结", {
    x: CONTENT_X, y: 0.5, w: CONTENT_W, h: 0.7,
    fontSize: 28, bold: true, color: COLORS.white, align: 'center', fontFace: FONT, charSpacing: 4
  });
  
  let layerY = 1.3;
  config.points.forEach((point, index) => {
    const color = colors[index % colors.length];
    summarySlide.addShape(pres.shapes.RECTANGLE, {
      x: CONTENT_X + 0.5, y: layerY, w: 8, h: 0.6,
      fill: { color: color }, rectRadius: 0.03
    });
    summarySlide.addText(`${CHINESE_NUMS[index] || (index + 1)}  ${point.title || `要点${index + 1}`}`, {
      x: CONTENT_X + 0.7, y: layerY + 0.12, w: 7.5, h: 0.4,
      fontSize: 16, bold: true, color: COLORS.white, fontFace: FONT
    });
    layerY += 0.75;
  });
  
  // Closing Slide
  let closingSlide = pres.addSlide();
  closingSlide.background = { color: COLORS.dark };
  closingSlide.addShape(pres.shapes.RECTANGLE, { x: 2.5, y: 1.6, w: 5, h: 0.03, fill: { color: COLORS.accent } });
  closingSlide.addText("感谢聆听", {
    x: CONTENT_X, y: 1.8, w: CONTENT_W, h: 1,
    fontSize: 42, bold: true, color: COLORS.white, align: 'center', fontFace: FONT, charSpacing: 6
  });
  closingSlide.addShape(pres.shapes.RECTANGLE, { x: 2.5, y: 3.0, w: 5, h: 0.03, fill: { color: COLORS.accent } });
  closingSlide.addText("欢迎交流与讨论", {
    x: CONTENT_X, y: 3.3, w: CONTENT_W, h: 0.5,
    fontSize: 16, color: COLORS.light, align: 'center', fontFace: FONT
  });
  
  // Save
  pres.writeFile({ fileName: config.output })
    .then(() => console.log(`PPT saved to: ${config.output}`))
    .catch(err => console.error('Error:', err));
}

// Main
const config = parseArgs();
if (config.points.length === 0) {
  console.log('Usage: node generate_ppt.js --title="Title" --points="Point1|Point2|Point3" --output="output.pptx"');
  console.log('       node generate_ppt.js --style="academic|professional|tech" --font="STXingkai"');
} else {
  generatePPT(config);
}
