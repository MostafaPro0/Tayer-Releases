(() => {
  const BIRD_SRC = "t_bird_fg.png";
  const ORBIT_DURATION_MS = 1800;
  const LAUNCH_DURATION_MS = 720;
  const FLYBY_DURATION_MS = 3200;

  const birdImg = new Image();
  birdImg.decoding = "async";

  let riggedParts = null;

  function slicePolygonLayer(img, pointsNorm) {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    if (!g) return null;
    g.beginPath();
    pointsNorm.forEach(([nx, ny], idx) => {
      if (idx === 0) g.moveTo(nx * w, ny * h);
      else g.lineTo(nx * w, ny * h);
    });
    g.closePath();
    g.clip();
    g.drawImage(img, 0, 0, w, h);
    return c;
  }

  function makeDarkenedClone(sourceCanvas) {
    const c = document.createElement("canvas");
    c.width = sourceCanvas.width;
    c.height = sourceCanvas.height;
    const g = c.getContext("2d");
    if (!g) return null;
    g.drawImage(sourceCanvas, 0, 0);
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = "rgba(4, 14, 18, 0.34)";
    g.fillRect(0, 0, c.width, c.height);
    return c;
  }

  function buildRiggedParts() {
    if (riggedParts || !birdImg.complete || birdImg.naturalWidth === 0) return;
    const leftPts = [
      [0.000, 0.000],
      [0.442, 0.000],
      [0.442, 0.274],
      [0.486, 0.305],
      [0.472, 0.398],
      [0.432, 0.436],
      [0.000, 0.455],
    ];
    const rightPts = leftPts.map(([x, y]) => [1 - x, y]);
    const bodyPts = [
      [0.440, 0.180],
      [0.560, 0.180],
      [0.558, 0.276],
      [0.568, 0.335],
      [0.558, 0.436],
      [0.620, 1.000],
      [0.380, 1.000],
      [0.442, 0.436],
      [0.432, 0.335],
      [0.442, 0.276],
    ];
    const left = slicePolygonLayer(birdImg, leftPts);
    const right = slicePolygonLayer(birdImg, rightPts);
    const body = slicePolygonLayer(birdImg, bodyPts);
    if (left && right && body) {
      riggedParts = {
        left,
        right,
        body,
        leftShade: makeDarkenedClone(left),
        rightShade: makeDarkenedClone(right),
      };
    }
  }

  birdImg.addEventListener("load", buildRiggedParts);
  birdImg.src = BIRD_SRC;

  function computeFlapWave(phase) {
    const p = phase - Math.floor(phase);
    if (p < 0.38) {
      return Math.cos(Math.PI * (p / 0.38));
    }
    return -Math.cos(Math.PI * ((p - 0.38) / 0.62));
  }

  function isDarkTheme() {
    return document.documentElement.dataset.theme === "dark";
  }

  function primaryHex() {
    return isDarkTheme() ? "#14b8a6" : "#0f766e";
  }

  function primaryRgb() {
    return isDarkTheme() ? [20, 184, 166] : [15, 118, 110];
  }

  function rgba(rgb, alpha) {
    const a = Math.max(0, Math.min(1, alpha));
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function easeOutCubic(t) {
    const c = clamp(t, 0, 1);
    return 1 - Math.pow(1 - c, 3);
  }

  function easeInCubic(t) {
    const c = clamp(t, 0, 1);
    return c * c * c;
  }

  function easeOutQuart(t) {
    const c = clamp(t, 0, 1);
    return 1 - Math.pow(1 - c, 4);
  }

  function easeInOutSine(t) {
    const c = clamp(t, 0, 1);
    return -(Math.cos(Math.PI * c) - 1) / 2;
  }

  function easeOutBack(t) {
    const c = clamp(t, 0, 1);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
  }

  function resizeCanvas(canvas, ctx) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function drawBirdWithAfterburner(ctx, x, y, birdSize, headingRad, scale, opacity, timeSec, boost, pRgb) {
    if (opacity <= 0.01 || scale <= 0.02) return;

    ctx.save();
    ctx.globalAlpha = clamp(opacity, 0, 1);
    ctx.translate(x, y);
    ctx.rotate(headingRad);
    ctx.scale(scale, scale);

    const flicker = 0.88 + 0.16 * Math.sin(timeSec * 38);
    const flicker2 = 0.86 + 0.18 * Math.cos(timeSec * 49);
    const tailY = birdSize * 0.36;
    const flameLen = birdSize * (0.48 + 0.34 * boost) * flicker;
    const halfW = birdSize * (0.095 + 0.025 * boost);

    const headY = -birdSize * 0.34;
    const coneSpan = birdSize * 0.28;
    const coneGrad = ctx.createLinearGradient(-coneSpan, headY, coneSpan, headY);
    coneGrad.addColorStop(0, rgba(pRgb, 0));
    coneGrad.addColorStop(0.5, rgba(pRgb, 0.45 + 0.35 * boost));
    coneGrad.addColorStop(1, rgba(pRgb, 0));
    ctx.beginPath();
    ctx.moveTo(-coneSpan, headY + birdSize * 0.12);
    ctx.quadraticCurveTo(0, headY - birdSize * 0.06, coneSpan, headY + birdSize * 0.12);
    ctx.strokeStyle = coneGrad;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.stroke();

    if (boost > 0.05) {
      const wingY = -birdSize * 0.28;
      const trailLen = birdSize * (0.28 + 0.38 * boost);
      [-birdSize * 0.45, birdSize * 0.45].forEach((wx) => {
        const wg = ctx.createLinearGradient(wx, wingY, wx, wingY + trailLen);
        wg.addColorStop(0, rgba(pRgb, 0.55 * boost));
        wg.addColorStop(1, rgba(pRgb, 0));
        ctx.beginPath();
        ctx.moveTo(wx, wingY);
        ctx.lineTo(wx, wingY + trailLen);
        ctx.strokeStyle = wg;
        ctx.lineWidth = 2.1;
        ctx.stroke();
      });
    }

    const ambR = flameLen * 0.72;
    const ambY = tailY + flameLen * 0.32;
    const amb = ctx.createRadialGradient(0, ambY, 0, 0, ambY, ambR);
    amb.addColorStop(0, "rgba(249, 115, 22, 0.34)");
    amb.addColorStop(0.55, "rgba(234, 88, 12, 0.10)");
    amb.addColorStop(1, "rgba(234, 88, 12, 0)");
    ctx.fillStyle = amb;
    ctx.beginPath();
    ctx.arc(0, ambY, ambR, 0, Math.PI * 2);
    ctx.fill();

    const outerGrad = ctx.createLinearGradient(0, tailY - 5, 0, tailY + flameLen);
    outerGrad.addColorStop(0, "#f59e0b");
    outerGrad.addColorStop(0.4, "#ea580c");
    outerGrad.addColorStop(0.78, "rgba(220, 38, 38, 0.84)");
    outerGrad.addColorStop(1, "rgba(220, 38, 38, 0)");
    ctx.beginPath();
    ctx.moveTo(-halfW * 0.6, tailY - 5);
    ctx.quadraticCurveTo(-halfW * 1.42, tailY + flameLen * 0.34, 0, tailY + flameLen);
    ctx.quadraticCurveTo(halfW * 1.42, tailY + flameLen * 0.34, halfW * 0.6, tailY - 5);
    ctx.closePath();
    ctx.fillStyle = outerGrad;
    ctx.fill();

    const midLen = flameLen * 0.72 * flicker2;
    const midW = halfW * 0.65;
    const midGrad = ctx.createLinearGradient(0, tailY - 3, 0, tailY + midLen);
    midGrad.addColorStop(0, "#fef08a");
    midGrad.addColorStop(0.55, "#fbbf24");
    midGrad.addColorStop(1, "rgba(249, 115, 22, 0)");
    ctx.beginPath();
    ctx.moveTo(-midW * 0.5, tailY - 3);
    ctx.quadraticCurveTo(-midW * 1.15, tailY + midLen * 0.3, 0, tailY + midLen);
    ctx.quadraticCurveTo(midW * 1.15, tailY + midLen * 0.3, midW * 0.5, tailY - 3);
    ctx.closePath();
    ctx.fillStyle = midGrad;
    ctx.fill();

    const coreLen = flameLen * 0.44;
    const coreW = halfW * 0.38;
    const coreGrad = ctx.createLinearGradient(0, tailY - 2, 0, tailY + coreLen);
    coreGrad.addColorStop(0, "#ffffff");
    coreGrad.addColorStop(0.65, "#fef9c3");
    coreGrad.addColorStop(1, "rgba(253, 224, 71, 0)");
    ctx.beginPath();
    ctx.moveTo(-coreW * 0.5, tailY - 2);
    ctx.quadraticCurveTo(-coreW, tailY + coreLen * 0.28, 0, tailY + coreLen);
    ctx.quadraticCurveTo(coreW, tailY + coreLen * 0.28, coreW * 0.5, tailY - 2);
    ctx.closePath();
    ctx.fillStyle = coreGrad;
    ctx.fill();

    for (let i = 0; i < 3; i++) {
      const frac = 0.14 + i * 0.18;
      const dy = tailY + flameLen * frac;
      const sc = 1 - i * 0.25;
      const dw = halfW * 0.32 * sc;
      const dh = flameLen * 0.062 * sc;
      ctx.beginPath();
      ctx.moveTo(0, dy - dh);
      ctx.lineTo(dw, dy);
      ctx.lineTo(0, dy + dh);
      ctx.lineTo(-dw, dy);
      ctx.closePath();
      ctx.fillStyle = "rgba(255, 255, 255, 0.76)";
      ctx.fill();
    }

    if (birdImg.complete && birdImg.naturalWidth > 0) {
      buildRiggedParts();
      if (riggedParts) {
        const tuck = clamp(boost > 0.78 ? (boost - 0.78) / 0.22 : 0, 0, 1);
        const flap = lerp(computeFlapWave(timeSec * 3.6), -0.92, tuck);
        const sweepDeg = flap >= 0 ? flap * 19 : flap * 25;
        const sweepRad = (sweepDeg * Math.PI) / 180;
        const wingScaleX = 0.56 + 0.5 * ((flap + 1) * 0.5);
        const downstrokeShade = clamp((1 - flap) * 0.42, 0, 0.85);
        const surgeY = -birdSize * 0.024 * ((1 - flap) * 0.5) * (1 - tuck);

        ctx.save();
        ctx.translate(0, surgeY);

        const drawWing = (wingCanvas, shadeCanvas, pivotNormX, angleRad) => {
          const px = (pivotNormX - 0.5) * birdSize;
          const py = (0.335 - 0.5) * birdSize;
          ctx.save();
          ctx.translate(px, py);
          ctx.scale(wingScaleX, 1);
          ctx.rotate(angleRad);
          ctx.translate(-px, -py);
          ctx.drawImage(wingCanvas, -birdSize / 2, -birdSize / 2, birdSize, birdSize);
          if (shadeCanvas && downstrokeShade > 0.02) {
            ctx.globalAlpha = opacity * downstrokeShade;
            ctx.drawImage(shadeCanvas, -birdSize / 2, -birdSize / 2, birdSize, birdSize);
          }
          ctx.restore();
        };

        drawWing(riggedParts.left, riggedParts.leftShade, 0.442, sweepRad);
        drawWing(riggedParts.right, riggedParts.rightShade, 0.558, -sweepRad);
        ctx.drawImage(riggedParts.body, -birdSize / 2, -birdSize / 2, birdSize, birdSize);
        ctx.restore();
      } else {
        ctx.drawImage(birdImg, -birdSize / 2, -birdSize / 2, birdSize, birdSize);
      }
    }

    ctx.restore();
  }

  function runOpeningLoader() {
    const loader = document.getElementById("tbird-loader");
    const canvas = document.getElementById("tbird-loader-canvas");
    if (!loader || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      loader.hidden = true;
      return;
    }

    document.documentElement.classList.add("is-loading");

    const startTime = performance.now();
    let launchStartTime = null;
    let rafId = 0;

    function triggerLaunchNow() {
      if (launchStartTime === null) {
        launchStartTime = performance.now();
      }
    }

    loader.addEventListener("click", triggerLaunchNow);
    const onKeyDown = (e) => {
      if (e.key === "Escape") triggerLaunchNow();
    };
    window.addEventListener("keydown", onKeyDown);

    const streaks = [
      [0.14, 2.2, 74, 0.05],
      [0.26, 2.8, 98, 0.42],
      [0.37, 2.0, 58, 0.73],
      [0.63, 2.5, 88, 0.19],
      [0.75, 3.0, 102, 0.61],
      [0.86, 2.3, 68, 0.88],
    ];

    function finishLoader() {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("is-loading");
      loader.hidden = true;
    }

    function frame(now) {
      const { w, h } = resizeCanvas(canvas, ctx);
      ctx.clearRect(0, 0, w, h);

      const elapsed = now - startTime;
      const timeSec = elapsed / 1000;
      if (launchStartTime === null && elapsed >= ORBIT_DURATION_MS) {
        launchStartTime = now;
      }

      const launchT = launchStartTime !== null
        ? clamp((now - launchStartTime) / LAUNCH_DURATION_MS, 0, 1)
        : 0;

      if (launchT >= 1) {
        finishLoader();
        return;
      }

      const pRgb = primaryRgb();
      const outlineRgb = isDarkTheme() ? [46, 63, 73] : [182, 198, 203];
      const compact = Math.min(w, h) < 500;
      const radarCenterY = h * 0.45;
      const cx = w * 0.5;
      const orbitRadius = compact ? 68 : 84;
      const maxRadarR = orbitRadius * 1.48;
      const birdSize = compact ? 68 : 84;

      const launchEase = easeInCubic(launchT);
      const transitionBlend = clamp(launchT / 0.34, 0, 1);
      const transitionSmooth = easeOutCubic(transitionBlend);
      const radarAlpha = clamp(1 - launchT * 1.7, 0, 1);

      const loaderOpacity = clamp(1 - easeInCubic(clamp((launchT - 0.38) / 0.62, 0, 1)), 0, 1);
      loader.style.opacity = String(loaderOpacity);

      const caption = document.getElementById("loader-caption");
      if (caption) {
        caption.style.opacity = String(radarAlpha);
      }

      const orbitCycles = elapsed / ORBIT_DURATION_MS;
      const birdAngle = orbitCycles * Math.PI * 2 - Math.PI * 0.5;
      const radiusAt = (ang) => orbitRadius + 3.5 * Math.sin(ang * 2);

      if (radarAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = radarAlpha;

        [orbitRadius * 0.52, orbitRadius, maxRadarR].forEach((r) => {
          ctx.beginPath();
          ctx.arc(cx, radarCenterY, r, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(outlineRgb, 0.55);
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6;
          const inner = maxRadarR - (i % 3 === 0 ? 8 : 4.5);
          ctx.beginPath();
          ctx.moveTo(cx + inner * Math.cos(a), radarCenterY + inner * Math.sin(a));
          ctx.lineTo(cx + maxRadarR * Math.cos(a), radarCenterY + maxRadarR * Math.sin(a));
          ctx.strokeStyle = rgba(pRgb, 0.32);
          ctx.lineWidth = 1.5;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        const pulseBase = (orbitCycles * 2) % 1;
        for (let ring = 0; ring < 3; ring++) {
          const ph = (pulseBase + ring / 3) % 1;
          const rr = 14 + (maxRadarR - 14) * ph;
          ctx.beginPath();
          ctx.arc(cx, radarCenterY, rr, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(pRgb, 0.26 * (1 - ph));
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        const breathe = 0.5 + 0.5 * Math.sin(timeSec * 8);
        ctx.beginPath();
        ctx.arc(cx, radarCenterY, 15 + 3 * breathe, 0, Math.PI * 2);
        ctx.fillStyle = rgba(pRgb, 0.14);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, radarCenterY, 5, 0, Math.PI * 2);
        ctx.fillStyle = primaryHex();
        ctx.fill();

        const nozzleOffset = birdSize * 0.37;
        const nozzleAt = (ang) => {
          const r = radiusAt(ang);
          const bx = cx + r * Math.cos(ang);
          const by = radarCenterY + r * Math.sin(ang);
          return {
            x: bx + Math.sin(ang) * nozzleOffset,
            y: by - Math.cos(ang) * nozzleOffset,
          };
        };

        const wakeSegs = 28;
        const wakeArc = 1.65;
        let prev = nozzleAt(birdAngle);
        for (let i = 1; i <= wakeSegs; i++) {
          const t = i / wakeSegs;
          const curr = nozzleAt(birdAngle - t * wakeArc);
          const life = 1 - t;
          let strokeColor;
          if (t < 0.25) {
            strokeColor = `rgba(253, 224, 71, ${life * life * 0.88})`;
          } else if (t < 0.62) {
            strokeColor = `rgba(249, 115, 22, ${life * life * 0.84})`;
          } else {
            strokeColor = rgba(pRgb, life * life * 0.75);
          }
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = strokeColor;
          ctx.lineWidth = 1.2 + 9.5 * Math.pow(life, 1.65);
          ctx.lineCap = "round";
          ctx.stroke();
          prev = curr;
        }

        for (let i = 0; i < 9; i++) {
          const spT = (orbitCycles * 4.5 + i * 0.11) % 1;
          const spAng = birdAngle - spT * 0.85;
          const base = nozzleAt(spAng);
          const drift = ((i % 2 === 0 ? 1 : -1) * (3 + (i % 3) * 3.5)) * spT;
          const sx = base.x + Math.cos(spAng) * drift;
          const sy = base.y + Math.sin(spAng) * drift;
          const life = clamp(1 - spT, 0, 1);
          ctx.beginPath();
          ctx.arc(sx, sy, 2.5 * life + 0.5, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0
            ? `rgba(253, 224, 71, ${life * 0.85})`
            : `rgba(249, 115, 22, ${life * 0.85})`;
          ctx.fill();
        }

        ctx.restore();
      }

      if (launchT > 0.02) {
        streaks.forEach(([xf, speed, len, phase], idx) => {
          const st = (timeSec * speed + phase) % 1;
          const sx = w * xf;
          const sy = -len + st * (h + len * 2);
          const alpha = Math.sin(st * Math.PI) * 0.32 * clamp(launchT * 2, 0, 1);
          const sg = ctx.createLinearGradient(sx, sy, sx, sy + len);
          const col = idx % 2 === 0 ? pRgb : [245, 158, 11];
          sg.addColorStop(0, rgba(col, 0));
          sg.addColorStop(0.6, rgba(col, alpha));
          sg.addColorStop(1, rgba(col, 0));
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx, sy + len);
          ctx.strokeStyle = sg;
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.stroke();
        });
      }

      const curR = radiusAt(birdAngle);
      const orbitX = cx + curR * Math.cos(birdAngle);
      const orbitY = radarCenterY + curR * Math.sin(birdAngle);
      const orbitHeading = birdAngle + Math.PI;

      const normHeading = ((orbitHeading % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const shortestUp = normHeading > Math.PI ? normHeading - Math.PI * 2 : normHeading;

      const launchLiftY = radarCenterY - launchEase * (h * 0.72 + 140);
      const bx = lerp(orbitX, cx, transitionSmooth);
      const by = lerp(orbitY, launchLiftY, transitionSmooth);
      const heading = lerp(shortestUp, 0, transitionSmooth);
      const scale = 1 + transitionSmooth * 0.42 + launchEase * 0.18;

      drawBirdWithAfterburner(
        ctx,
        bx,
        by,
        birdSize,
        heading,
        scale,
        1,
        timeSec,
        transitionSmooth,
        pRgb
      );

      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);
  }

  function sampleHermiteFlight(u, origin, targetOrigin, w, h) {
    const clamped = clamp(u, 0, 1);
    const fromLeft = origin.x <= w * 0.5;
    const fromTop = origin.y <= h * 0.55;
    const dir = fromLeft ? 1 : -1;

    const padX = Math.min(w * 0.42, Math.max(42, w * 0.13));
    const farX = fromLeft ? w - padX : padX;
    const nearX = clamp(
      fromLeft ? padX + w * 0.06 : w - padX - w * 0.06,
      padX,
      w - padX
    );
    const midSwingX = clamp(w * 0.5 + dir * w * 0.1, padX, w - padX);

    let p1, p2, p3, m0, m4;
    if (fromTop) {
      const maxLowY = Math.max(180, h - 96);
      const upperTurnY = clamp(
        Math.max(origin.y + h * 0.16, h * 0.32),
        72,
        Math.max(72, Math.min(h * 0.5, maxLowY - 48))
      );
      const lowY = clamp(h * 0.76, upperTurnY + 40, maxLowY);
      const returnMidY = clamp(
        targetOrigin.y + (lowY - targetOrigin.y) * 0.52,
        Math.min(targetOrigin.y + 40, lowY),
        lowY
      );
      p1 = { x: farX, y: upperTurnY };
      p2 = { x: midSwingX, y: lowY };
      p3 = { x: nearX, y: returnMidY };
      m0 = { x: dir * w * 0.72, y: h * 0.18 };
      m4 = { x: -dir * w * 0.16, y: -h * 0.52 };
    } else {
      const highY = clamp(h * 0.2, 64, Math.max(80, origin.y - 120));
      const midY = clamp(h * 0.52, highY + 40, Math.max(120, h - 90));
      p1 = { x: farX, y: midY };
      p2 = { x: midSwingX, y: highY };
      p3 = { x: nearX, y: midY };
      m0 = { x: dir * w * 0.7, y: -h * 0.25 };
      m4 = { x: -dir * w * 0.16, y: h * 0.48 };
    }

    const p0 = origin;
    const p4 = targetOrigin;
    const m1 = { x: (p2.x - p0.x) * 0.52, y: (p2.y - p0.y) * 0.52 };
    const m2 = { x: (p3.x - p1.x) * 0.52, y: (p3.y - p1.y) * 0.52 };
    const m3 = { x: (p4.x - p2.x) * 0.56, y: (p4.y - p2.y) * 0.56 };

    const pts = [p0, p1, p2, p3, p4];
    const tans = [m0, m1, m2, m3, m4];

    const scaled = clamped * 4;
    const seg = Math.min(3, Math.max(0, Math.floor(scaled)));
    const s = clamp(scaled - seg, 0, 1);
    const s2 = s * s;
    const s3 = s2 * s;

    const a = pts[seg];
    const b = pts[seg + 1];
    const ta = tans[seg];
    const tb = tans[seg + 1];

    const h00 = 2 * s3 - 3 * s2 + 1;
    const h10 = s3 - 2 * s2 + s;
    const h01 = -2 * s3 + 3 * s2;
    const h11 = s3 - s2;

    const dh00 = 6 * s2 - 6 * s;
    const dh10 = 3 * s2 - 4 * s + 1;
    const dh01 = -6 * s2 + 6 * s;
    const dh11 = 3 * s2 - 2 * s;

    return {
      x: a.x * h00 + ta.x * h10 + b.x * h01 + tb.x * h11,
      y: a.y * h00 + ta.y * h10 + b.y * h01 + tb.y * h11,
      vx: a.x * dh00 + ta.x * dh10 + b.x * dh01 + tb.x * dh11,
      vy: a.y * dh00 + ta.y * dh10 + b.y * dh01 + tb.y * dh11,
    };
  }

  let activeFlybyRaf = 0;

  function launchTBirdFlyby(anchorElement) {
    const canvas = document.getElementById("tbird-flyby-canvas");
    if (!canvas || !anchorElement) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (activeFlybyRaf) {
      cancelAnimationFrame(activeFlybyRaf);
      activeFlybyRaf = 0;
    }

    function centerOf(el) {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
    }

    const initialOrigin = centerOf(anchorElement);
    const start = performance.now();
    canvas.hidden = false;

    function tick(now) {
      const raw = clamp((now - start) / FLYBY_DURATION_MS, 0, 1);
      const { w, h } = resizeCanvas(canvas, ctx);
      ctx.clearRect(0, 0, w, h);

      if (raw >= 1) {
        canvas.hidden = true;
        activeFlybyRaf = 0;
        return;
      }

      const liveTarget = centerOf(anchorElement);
      const pRgb = primaryRgb();
      const u = 0.62 * raw + 0.38 * easeInOutSine(raw);
      const cur = sampleHermiteFlight(u, initialOrigin, liveTarget, w, h);
      const heading = (cur.vx * cur.vx + cur.vy * cur.vy) > 0.001
        ? Math.atan2(cur.vy, cur.vx) + Math.PI / 2
        : Math.PI;

      if (raw < 0.22) {
        const rt = raw / 0.22;
        const rad = 14 + 48 * easeOutCubic(rt);
        ctx.beginPath();
        ctx.arc(initialOrigin.x, initialOrigin.y, rad, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(pRgb, (1 - rt) * 0.58);
        ctx.lineWidth = 3 * (1 - rt * 0.6);
        ctx.stroke();
      }

      if (raw > 0.82) {
        const et = (raw - 0.82) / 0.18;
        const rad = 8 + 44 * easeOutQuart(et);
        const alpha = Math.sin(et * Math.PI) * 0.68;
        ctx.beginPath();
        ctx.arc(liveTarget.x, liveTarget.y, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(249, 115, 22, ${alpha})`;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        const glowGrad = ctx.createRadialGradient(
          liveTarget.x, liveTarget.y, 0,
          liveTarget.x, liveTarget.y, Math.max(4, 26 * (1 - et))
        );
        glowGrad.addColorStop(0, rgba(pRgb, alpha * 0.42));
        glowGrad.addColorStop(1, rgba(pRgb, 0));
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(liveTarget.x, liveTarget.y, Math.max(4, 26 * (1 - et)), 0, Math.PI * 2);
        ctx.fill();
      }

      const fadeEnv = clamp(
        raw < 0.06 ? raw / 0.06 : (raw > 0.9 ? (1 - raw) / 0.1 : 1),
        0,
        1
      );

      const trailSteps = 28;
      const maxSpan = 0.18;
      const trail = [];
      for (let i = 0; i <= trailSteps; i++) {
        const sampleU = clamp(u - (i / trailSteps) * maxSpan, 0, 1);
        const pt = sampleHermiteFlight(sampleU, initialOrigin, liveTarget, w, h);
        trail.push(pt);
        if (sampleU <= 0 && i > 0) break;
      }

      if (trail.length >= 2 && fadeEnv > 0.01) {
        for (let i = 0; i < trail.length - 1; i++) {
          const p0 = trail[i];
          const p1 = trail[i + 1];
          const tf = 1 - i / (trail.length - 1);
          const glowA = clamp(tf * tf * 0.36 * fadeEnv, 0, 1);
          const coreA = clamp(tf * tf * 0.82 * fadeEnv, 0, 1);

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(249, 115, 22, ${glowA})`;
          ctx.lineWidth = 12 * tf + 2;
          ctx.lineCap = "round";
          ctx.stroke();

          const cr = Math.round(lerp(pRgb[0], 253, tf));
          const cg = Math.round(lerp(pRgb[1], 224, tf));
          const cb = Math.round(lerp(pRgb[2], 71, tf));
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${coreA})`;
          ctx.lineWidth = 4 * tf + 0.8;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        for (let i = 2; i < trail.length; i += 3) {
          const b = trail[i];
          const tf = 1 - i / trail.length;
          const jx = Math.sin(raw * 65 + i * 2.1) * 6.5;
          const jy = Math.cos(raw * 58 + i * 1.7) * 6.5;
          ctx.beginPath();
          ctx.arc(b.x + jx, b.y + jy, Math.max(0.6, 2.5 * tf * fadeEnv), 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0
            ? `rgba(253, 224, 71, ${0.85 * tf * fadeEnv})`
            : `rgba(249, 115, 22, ${0.85 * tf * fadeEnv})`;
          ctx.fill();
        }
      }

      const compact = Math.min(w, h) < 520;
      const baseBirdSize = compact ? 78 : 108;
      const entryScale = easeOutBack(clamp(raw / 0.14, 0, 1));
      const exitScale = 1 - easeInCubic(clamp((raw - 0.85) / 0.15, 0, 1));
      const scale = clamp(0.3 + 0.7 * entryScale * exitScale, 0, 1.15);
      const birdOpacity = clamp(
        raw < 0.04 ? raw / 0.04 : (raw > 0.94 ? (1 - raw) / 0.06 : 1),
        0,
        1
      );

      drawBirdWithAfterburner(
        ctx,
        cur.x,
        cur.y,
        baseBirdSize,
        heading,
        scale,
        birdOpacity,
        (now - start) / 1000,
        0.55,
        pRgb
      );

      activeFlybyRaf = requestAnimationFrame(tick);
    }

    activeFlybyRaf = requestAnimationFrame(tick);
  }

  function wireLogoTriggers() {
    document.querySelectorAll("[data-rocket-logo]").forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        const img = trigger.querySelector("img") || trigger;
        img.classList.remove("is-pulsing");
        void img.offsetWidth;
        img.classList.add("is-pulsing");
        launchTBirdFlyby(img);
      });
    });
  }

  window.launchTBirdFlyby = launchTBirdFlyby;
  runOpeningLoader();
  wireLogoTriggers();
})();
