/**
 * Matcha Whisking Image Sequence Generator
 * Generates 120 frames of a top-down matcha bowl whisking ceremony
 * using node-canvas for server-side rendering.
 */

const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

const TOTAL_FRAMES = 120;
const WIDTH = 800;
const HEIGHT = 800;
const OUTPUT_DIR = path.join(__dirname, 'public', 'matcha_img_seq');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Color palette
const COLORS = {
  darkGreen: '#0B1A12',
  bowlOuter: '#C4A882',       // Warm ceramic
  bowlInner: '#BFA276',       // Inner ceramic glaze
  bowlRim: '#D4BC96',         // Bowl rim highlight
  matchaPowder: '#4A7A2E',    // Dry matcha
  matchaLiquid: '#3D6B24',    // Wet matcha
  matchaFroth: '#7CB342',     // Frothy matcha
  matchaBright: '#8BC34A',    // Bright froth highlights
  whiskBamboo: '#C4A45A',     // Bamboo color
  whiskTines: '#B89A4A',      // Tine color
  shadow: 'rgba(0,0,0,0.3)',
  waterGlint: 'rgba(255,255,255,0.15)',
  frothBubble: 'rgba(140,200,70,0.6)',
};

/**
 * Ease functions for smooth animation
 */
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuad(t) {
  return 1 - (1 - t) * (1 - t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Draw the ceramic bowl
 */
function drawBowl(ctx, cx, cy, radius, frame, progress) {
  // Outer shadow
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx + 4, cy + 6, radius + 5, 0, Math.PI * 2);
  const shadowGrad = ctx.createRadialGradient(cx + 4, cy + 6, radius - 20, cx + 4, cy + 6, radius + 20);
  shadowGrad.addColorStop(0, 'rgba(0,0,0,0.25)');
  shadowGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shadowGrad;
  ctx.fill();
  ctx.restore();

  // Bowl outer rim
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  const rimGrad = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.3, 0, cx, cy, radius);
  rimGrad.addColorStop(0, '#DBC9A8');
  rimGrad.addColorStop(0.7, COLORS.bowlOuter);
  rimGrad.addColorStop(1, '#9A7E5A');
  ctx.fillStyle = rimGrad;
  ctx.fill();
  ctx.restore();

  // Bowl inner surface
  const innerRadius = radius * 0.88;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, innerRadius, 0, Math.PI * 2);
  const innerGrad = ctx.createRadialGradient(cx - innerRadius * 0.2, cy - innerRadius * 0.2, 0, cx, cy, innerRadius);
  innerGrad.addColorStop(0, '#D4BC96');
  innerGrad.addColorStop(0.5, COLORS.bowlInner);
  innerGrad.addColorStop(1, '#A08860');
  ctx.fillStyle = innerGrad;
  ctx.fill();
  ctx.restore();

  // Ceramic texture (subtle speckles)
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, innerRadius, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 60; i++) {
    const angle = (i / 60) * Math.PI * 2 + frame * 0.001;
    const dist = Math.random() * innerRadius * 0.9;
    const sx = cx + Math.cos(angle) * dist;
    const sy = cy + Math.sin(angle) * dist;
    ctx.beginPath();
    ctx.arc(sx, sy, 1 + Math.random() * 1.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(120, 100, 70, ${0.1 + Math.random() * 0.1})`;
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Draw the matcha content inside the bowl (powder → liquid → froth)
 */
function drawMatchaContent(ctx, cx, cy, radius, frame, progress) {
  const innerRadius = radius * 0.82;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, innerRadius, 0, Math.PI * 2);
  ctx.clip();

  // Phase 1: Dry powder (0-0.15)
  // Phase 2: Water added, mixing (0.15-0.5)
  // Phase 3: Whisking, getting frothy (0.5-0.85)
  // Phase 4: Perfect froth (0.85-1.0)

  if (progress < 0.15) {
    // Dry matcha powder
    const powderProgress = progress / 0.15;
    const powderGrad = ctx.createRadialGradient(
      cx + Math.cos(frame * 0.05) * 10,
      cy + Math.sin(frame * 0.05) * 10,
      0, cx, cy, innerRadius
    );
    powderGrad.addColorStop(0, '#5A8A38');
    powderGrad.addColorStop(0.6, COLORS.matchaPowder);
    powderGrad.addColorStop(1, '#3A5A1E');
    ctx.fillStyle = powderGrad;
    ctx.fill();

    // Powder mound texture
    for (let i = 0; i < 30; i++) {
      const px = cx + (Math.random() - 0.5) * innerRadius * 1.2;
      const py = cy + (Math.random() - 0.5) * innerRadius * 1.2;
      const dist = Math.sqrt((px - cx) ** 2 + (py - cy) ** 2);
      if (dist < innerRadius * 0.6) {
        ctx.beginPath();
        ctx.arc(px, py, 2 + Math.random() * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(90, 140, 50, ${0.3 + Math.random() * 0.3})`;
        ctx.fill();
      }
    }

  } else if (progress < 0.5) {
    // Water added, beginning to mix
    const mixProgress = (progress - 0.15) / 0.35;
    const baseColor = lerpColor('#4A7A2E', '#3D6B24', mixProgress);

    const liquidGrad = ctx.createRadialGradient(
      cx + Math.cos(frame * 0.08) * 15 * mixProgress,
      cy + Math.sin(frame * 0.08) * 15 * mixProgress,
      0, cx, cy, innerRadius
    );
    liquidGrad.addColorStop(0, lightenColor(baseColor, 20));
    liquidGrad.addColorStop(0.5, baseColor);
    liquidGrad.addColorStop(1, darkenColor(baseColor, 20));
    ctx.fillStyle = liquidGrad;
    ctx.fill();

    // Swirl lines
    const swirlCount = Math.floor(3 + mixProgress * 5);
    for (let i = 0; i < swirlCount; i++) {
      const angle = (i / swirlCount) * Math.PI * 2 + frame * 0.06;
      const swirlRadius = innerRadius * (0.3 + mixProgress * 0.4);
      ctx.beginPath();
      ctx.strokeStyle = `rgba(100, 160, 60, ${0.15 + mixProgress * 0.1})`;
      ctx.lineWidth = 2;
      for (let t = 0; t < Math.PI * 1.5; t += 0.1) {
        const r = swirlRadius * (t / (Math.PI * 1.5));
        const x = cx + Math.cos(angle + t) * r;
        const y = cy + Math.sin(angle + t) * r;
        if (t === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

  } else if (progress < 0.85) {
    // Active whisking — getting frothy
    const frothProgress = (progress - 0.5) / 0.35;
    const baseGreen = lerpColor('#3D6B24', '#5A9A35', frothProgress);

    const frothGrad = ctx.createRadialGradient(
      cx + Math.cos(frame * 0.1) * 8,
      cy + Math.sin(frame * 0.1) * 8,
      0, cx, cy, innerRadius
    );
    frothGrad.addColorStop(0, lightenColor(baseGreen, 30 * frothProgress));
    frothGrad.addColorStop(0.4, baseGreen);
    frothGrad.addColorStop(1, darkenColor(baseGreen, 15));
    ctx.fillStyle = frothGrad;
    ctx.fill();

    // Micro-bubbles forming
    const bubbleCount = Math.floor(20 + frothProgress * 80);
    for (let i = 0; i < bubbleCount; i++) {
      const bAngle = (i / bubbleCount) * Math.PI * 2 + frame * 0.02;
      const bDist = Math.random() * innerRadius * 0.85;
      const bx = cx + Math.cos(bAngle) * bDist;
      const by = cy + Math.sin(bAngle) * bDist;
      const bSize = 1 + Math.random() * (2 + frothProgress * 3);
      ctx.beginPath();
      ctx.arc(bx, by, bSize, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(130, 190, 65, ${0.15 + Math.random() * 0.2 * frothProgress})`;
      ctx.fill();
      // Bubble highlight
      ctx.beginPath();
      ctx.arc(bx - bSize * 0.3, by - bSize * 0.3, bSize * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${0.05 + Math.random() * 0.1 * frothProgress})`;
      ctx.fill();
    }

    // Whisk pattern (W-stroke marks)
    const whiskMarks = Math.floor(4 + frothProgress * 6);
    for (let i = 0; i < whiskMarks; i++) {
      const wmAngle = (i / whiskMarks) * Math.PI * 2 + frame * 0.04;
      const wmR = innerRadius * (0.2 + Math.random() * 0.5);
      ctx.beginPath();
      ctx.strokeStyle = `rgba(150, 210, 80, ${0.08 + frothProgress * 0.08})`;
      ctx.lineWidth = 1.5;
      const startX = cx + Math.cos(wmAngle) * wmR * 0.5;
      const startY = cy + Math.sin(wmAngle) * wmR * 0.5;
      const endX = cx + Math.cos(wmAngle) * wmR;
      const endY = cy + Math.sin(wmAngle) * wmR;
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    }

  } else {
    // Perfect frothy matcha — final state
    const finalProgress = (progress - 0.85) / 0.15;
    const perfectGreen = '#6AAB3D';

    const perfGrad = ctx.createRadialGradient(
      cx, cy, 0, cx, cy, innerRadius
    );
    perfGrad.addColorStop(0, '#8BC34A');
    perfGrad.addColorStop(0.3, '#7CB342');
    perfGrad.addColorStop(0.7, perfectGreen);
    perfGrad.addColorStop(1, '#5A9A35');
    ctx.fillStyle = perfGrad;
    ctx.fill();

    // Dense froth layer - many small bubbles
    const denseBubbles = 150;
    for (let i = 0; i < denseBubbles; i++) {
      const angle = (i / denseBubbles) * Math.PI * 2 * 3 + i * 0.7;
      const dist = (i / denseBubbles) * innerRadius * 0.9;
      const bx = cx + Math.cos(angle) * dist;
      const by = cy + Math.sin(angle) * dist;
      const bSize = 1.5 + Math.random() * 2.5;

      // Check if within bowl
      const d = Math.sqrt((bx - cx) ** 2 + (by - cy) ** 2);
      if (d < innerRadius * 0.92) {
        ctx.beginPath();
        ctx.arc(bx, by, bSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(140, 200, 70, ${0.2 + Math.random() * 0.15})`;
        ctx.fill();
        // highlight
        ctx.beginPath();
        ctx.arc(bx - bSize * 0.25, by - bSize * 0.25, bSize * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.08 + Math.random() * 0.08})`;
        ctx.fill();
      }
    }

    // Center crema swirl
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(160, 220, 90, 0.15)';
    ctx.lineWidth = 3;
    for (let t = 0; t < Math.PI * 4; t += 0.05) {
      const r = t * innerRadius * 0.04;
      const x = cx + Math.cos(t + frame * 0.01) * r;
      const y = cy + Math.sin(t + frame * 0.01) * r;
      if (t === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Light glint
    ctx.beginPath();
    const glintGrad = ctx.createRadialGradient(
      cx - innerRadius * 0.25, cy - innerRadius * 0.3,
      0,
      cx - innerRadius * 0.25, cy - innerRadius * 0.3,
      innerRadius * 0.4
    );
    glintGrad.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
    glintGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.arc(cx - innerRadius * 0.25, cy - innerRadius * 0.3, innerRadius * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = glintGrad;
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draw the bamboo whisk (chasen) - visible in early/mid frames
 */
function drawWhisk(ctx, cx, cy, bowlRadius, frame, progress) {
  if (progress > 0.9) return; // Whisk removed in final state

  const whiskOpacity = progress > 0.8 ? 1 - (progress - 0.8) / 0.1 : 1;

  ctx.save();
  ctx.globalAlpha = whiskOpacity;

  // Whisk angle based on progress — rotates during whisking
  const baseAngle = -Math.PI * 0.25;
  let whiskAngle = baseAngle;

  if (progress > 0.15 && progress < 0.85) {
    // Whisking motion — oscillating
    const whiskProgress = (progress - 0.15) / 0.7;
    const speed = 0.15 + whiskProgress * 0.2;
    whiskAngle = baseAngle + Math.sin(frame * speed) * 0.3;
  }

  // Whisk position (top-right of bowl, moving during whisking)
  let whiskCX = cx + bowlRadius * 0.15;
  let whiskCY = cy - bowlRadius * 0.1;

  if (progress > 0.15 && progress < 0.85) {
    const wp = (progress - 0.15) / 0.7;
    whiskCX += Math.cos(frame * 0.08) * 20 * wp;
    whiskCY += Math.sin(frame * 0.1) * 15 * wp;
  }

  // Whisk handle (bamboo cylinder, top-down view shows as circle)
  const handleRadius = 14;
  ctx.beginPath();
  ctx.arc(whiskCX, whiskCY, handleRadius, 0, Math.PI * 2);
  const handleGrad = ctx.createRadialGradient(
    whiskCX - 3, whiskCY - 3, 0,
    whiskCX, whiskCY, handleRadius
  );
  handleGrad.addColorStop(0, '#D4B86A');
  handleGrad.addColorStop(0.5, COLORS.whiskBamboo);
  handleGrad.addColorStop(1, '#9A7A3A');
  ctx.fillStyle = handleGrad;
  ctx.fill();

  // Black binding ring
  ctx.beginPath();
  ctx.arc(whiskCX, whiskCY, handleRadius + 3, 0, Math.PI * 2);
  ctx.strokeStyle = '#2A2A2A';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Whisk tines (radiating from handle)
  const tineCount = 24;
  const tineLength = bowlRadius * 0.35;
  for (let i = 0; i < tineCount; i++) {
    const tAngle = (i / tineCount) * Math.PI * 2 + whiskAngle;
    const startX = whiskCX + Math.cos(tAngle) * (handleRadius + 4);
    const startY = whiskCY + Math.sin(tAngle) * (handleRadius + 4);
    const endX = whiskCX + Math.cos(tAngle) * (handleRadius + tineLength);
    const endY = whiskCY + Math.sin(tAngle) * (handleRadius + tineLength);

    // Slight curve to tines
    const cpX = whiskCX + Math.cos(tAngle + 0.1) * (handleRadius + tineLength * 0.6);
    const cpY = whiskCY + Math.sin(tAngle + 0.1) * (handleRadius + tineLength * 0.6);

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(cpX, cpY, endX, endY);
    ctx.strokeStyle = `rgba(180, 154, 74, ${0.4 + (i % 3) * 0.15})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Inner tines (shorter)
  for (let i = 0; i < tineCount; i++) {
    const tAngle = (i / tineCount) * Math.PI * 2 + whiskAngle + Math.PI / tineCount;
    const startX = whiskCX + Math.cos(tAngle) * (handleRadius + 2);
    const startY = whiskCY + Math.sin(tAngle) * (handleRadius + 2);
    const endX = whiskCX + Math.cos(tAngle) * (handleRadius + tineLength * 0.5);
    const endY = whiskCY + Math.sin(tAngle) * (handleRadius + tineLength * 0.5);

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = `rgba(196, 164, 90, ${0.3 + (i % 2) * 0.1})`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Draw outer ambient glow
 */
function drawAmbientGlow(ctx, cx, cy, radius, progress) {
  // Subtle green glow that intensifies as matcha becomes frothy
  const glowIntensity = 0.03 + progress * 0.05;
  const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, radius * 1.6);
  glowGrad.addColorStop(0, `rgba(100, 180, 50, ${glowIntensity})`);
  glowGrad.addColorStop(1, 'rgba(100, 180, 50, 0)');
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 1.6, 0, Math.PI * 2);
  ctx.fillStyle = glowGrad;
  ctx.fill();
}

/**
 * Color utility functions
 */
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => {
    const hex = Math.max(0, Math.min(255, Math.round(x))).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
}

function lerpColor(c1, c2, t) {
  const a = hexToRgb(c1);
  const b = hexToRgb(c2);
  return rgbToHex(
    lerp(a.r, b.r, t),
    lerp(a.g, b.g, t),
    lerp(a.b, b.b, t)
  );
}

function lightenColor(hex, amount) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r + amount, g + amount, b + amount);
}

function darkenColor(hex, amount) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r - amount, g - amount, b - amount);
}

/**
 * Generate a single frame
 */
function generateFrame(frameIndex) {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');

  const progress = frameIndex / (TOTAL_FRAMES - 1);
  const cx = WIDTH / 2;
  const cy = HEIGHT / 2;
  const bowlRadius = WIDTH * 0.38;

  // Background — deep forest green
  ctx.fillStyle = COLORS.darkGreen;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Ambient glow
  drawAmbientGlow(ctx, cx, cy, bowlRadius, progress);

  // Bowl
  drawBowl(ctx, cx, cy, bowlRadius, frameIndex, progress);

  // Matcha content
  drawMatchaContent(ctx, cx, cy, bowlRadius, frameIndex, progress);

  // Whisk
  drawWhisk(ctx, cx, cy, bowlRadius, frameIndex, progress);

  // Bowl rim highlight (top layer)
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, bowlRadius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(220, 200, 170, 0.3)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  return canvas;
}

/**
 * Main generation loop
 */
async function main() {
  console.log(`🍵 Generating ${TOTAL_FRAMES} matcha whisking frames...`);
  console.log(`   Resolution: ${WIDTH}x${HEIGHT}`);
  console.log(`   Output: ${OUTPUT_DIR}\n`);

  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const canvas = generateFrame(i);
    const filename = `frame_${String(i).padStart(4, '0')}.png`;
    const filepath = path.join(OUTPUT_DIR, filename);

    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(filepath, buffer);

    if ((i + 1) % 10 === 0 || i === 0) {
      const progress = Math.round(((i + 1) / TOTAL_FRAMES) * 100);
      console.log(`   Frame ${i + 1}/${TOTAL_FRAMES} (${progress}%) — ${filename}`);
    }
  }

  console.log(`\n✅ All ${TOTAL_FRAMES} frames generated successfully!`);
  console.log(`   Location: ${OUTPUT_DIR}`);
}

main().catch(console.error);
