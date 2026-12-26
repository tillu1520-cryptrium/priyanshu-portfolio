import { useEffect, useRef, useState } from 'react';

const DRAGON_SRC = '/assets/drako-hero.webp';
const N = 72; // 72x72 quad grid = 73x73 vertices
const COLS = N + 1;
const VERTEX_COUNT = COLS * COLS;
const FIXED_DT = 1 / 240;
const OVER = 2.15; // Canvas overscan multiplier (215% × 215%, offset -57.5%) so far pulls never clip
const LIM = 0.28; // Pull reach limit in canvas NDC space (0.28 * OVER = 0.602 in wrapper coords)
const ASPECT_IMG = 1280 / 1440; // drako-hero.webp dimensions

const VERT_SHADER = `
  attribute vec2 aPos;
  attribute vec2 aUv;
  uniform float uOver;
  varying vec2 vUv;
  void main() {
    vUv = aUv;
    gl_Position = vec4(aPos / uOver, 0.0, 1.0);
  }
`;

const FRAG_SHADER = `
  precision mediump float;
  uniform sampler2D uTex;
  varying vec2 vUv;
  void main() {
    vec4 color = texture2D(uTex, vUv);
    if (color.a < 0.01) discard;
    gl_FragColor = color;
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

interface SquishyDragonCanvasProps {
  onInteract?: () => void;
}

export function SquishyDragonCanvas({ onInteract }: SquishyDragonCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onInteractRef = useRef(onInteract);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    onInteractRef.current = onInteract;
  }, [onInteract]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
      return; // Keep fallback <img> crisp and still
    }

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);
    const aPos = gl.getAttribLocation(program, 'aPos');
    const aUv = gl.getAttribLocation(program, 'aUv');
    const uOver = gl.getUniformLocation(program, 'uOver');
    const uTex = gl.getUniformLocation(program, 'uTex');
    gl.uniform1f(uOver, OVER);

    // Static UV + triangle index buffers
    const uvs = new Float32Array(VERTEX_COUNT * 2);
    const restX = new Float32Array(VERTEX_COUNT);
    const restY = new Float32Array(VERTEX_COUNT);
    const ux = new Float32Array(VERTEX_COUNT);
    const uy = new Float32Array(VERTEX_COUNT);
    const vx = new Float32Array(VERTEX_COUNT);
    const vy = new Float32Array(VERTEX_COUNT);
    const positions = new Float32Array(VERTEX_COUNT * 2);

    // Mesh coordinates live in wrapper space [-1, 1] and divide by uOver in the vertex shader
    let spanX = 1.0 * Math.min(1, ASPECT_IMG / (8 / 9));
    let spanY = 1.0;
    let lastWrapAspect = 0;

    const updateRestGrid = (wrapAspect: number) => {
      const fill = 1.0;
      spanX = fill * Math.min(1, ASPECT_IMG / wrapAspect);
      spanY = fill * Math.min(1, wrapAspect / ASPECT_IMG);
      for (let j = 0; j < COLS; j += 1) {
        const v = j / N;
        for (let i = 0; i < COLS; i += 1) {
          const u = i / N;
          const idx = j * COLS + i;
          restX[idx] = (u * 2 - 1) * spanX;
          restY[idx] = (1 - v * 2) * spanY;
          uvs[idx * 2] = u;
          uvs[idx * 2 + 1] = v;
          positions[idx * 2] = restX[idx] + ux[idx];
          positions[idx * 2 + 1] = restY[idx] + uy[idx];
        }
      }
      lastWrapAspect = wrapAspect;
    };

    const initialRect = wrap.getBoundingClientRect();
    const initialAspect =
      initialRect.width > 0 && initialRect.height > 0
        ? initialRect.width / initialRect.height
        : 8 / 9;
    updateRestGrid(initialAspect);

    const indices = new Uint16Array(N * N * 6);
    let ptr = 0;
    for (let j = 0; j < N; j += 1) {
      for (let i = 0; i < N; i += 1) {
        const a = j * COLS + i;
        const b = a + 1;
        const c = a + COLS;
        const d = c + 1;
        indices[ptr++] = a;
        indices[ptr++] = c;
        indices[ptr++] = b;
        indices[ptr++] = b;
        indices[ptr++] = c;
        indices[ptr++] = d;
      }
    }

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uvBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, uvs, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);

    const idxBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    // Alpha hit-test map
    const ALPHA_SIZE = 128;
    let alphaMap: Uint8Array | null = null;
    let textureLoaded = false;

    const img = new Image();
    img.decoding = 'async';
    img.src = DRAGON_SRC;

    const sampleAlphaMap = (image: HTMLImageElement) => {
      const off = document.createElement('canvas');
      off.width = ALPHA_SIZE;
      off.height = ALPHA_SIZE;
      const octx = off.getContext('2d');
      if (!octx) return;
      octx.drawImage(image, 0, 0, ALPHA_SIZE, ALPHA_SIZE);
      const data = octx.getImageData(0, 0, ALPHA_SIZE, ALPHA_SIZE).data;
      const map = new Uint8Array(ALPHA_SIZE * ALPHA_SIZE);
      for (let i = 0; i < map.length; i += 1) {
        map[i] = data[i * 4 + 3];
      }
      alphaMap = map;
    };

    const isInsideDragon = (nx: number, ny: number): boolean => {
      const u = (nx / spanX + 1) * 0.5;
      const v = (1 - ny / spanY) * 0.5;
      if (u < 0 || u > 1 || v < 0 || v > 1) return false;
      if (!alphaMap) return true;
      const ax = Math.min(ALPHA_SIZE - 1, Math.max(0, Math.floor(u * ALPHA_SIZE)));
      const ay = Math.min(ALPHA_SIZE - 1, Math.max(0, Math.floor(v * ALPHA_SIZE)));
      return alphaMap[ay * ALPHA_SIZE + ax] > 42;
    };

    // Physics state
    let isVisible = true;
    let isHidden = document.hidden;
    let disposed = false;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let accumulator = 0;

    let pointerInside = false;
    let hoveringDragon = false;
    let isGrabbing = false;
    let pointerNdcX = 0;
    let pointerNdcY = 0;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let grabOriginX = 0;
    let grabOriginY = 0;
    let grabStartX = 0;
    let grabStartY = 0;
    let grabStartTime = 0;
    let targetLeanX = 0;
    let targetLeanY = 0;
    let leanX = 0;
    let leanY = 0;
    let breathTime = 0;

    const resize = () => {
      const wrapRect = wrap.getBoundingClientRect();
      if (wrapRect.width > 0 && wrapRect.height > 0) {
        const wrapAspect = wrapRect.width / wrapRect.height;
        if (Math.abs(wrapAspect - lastWrapAspect) > 0.01) {
          updateRestGrid(wrapAspect);
        }
      }
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    // Returns pointer position in wrapper-normalized coordinates [-1, 1]
    const getPointerNdc = (clientX: number, clientY: number) => {
      const rect = wrap.getBoundingClientRect();
      const nx = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = 1 - ((clientY - rect.top) / Math.max(1, rect.height)) * 2;
      return { nx, ny };
    };

    const addImpulse = (
      cx: number,
      cy: number,
      ix: number,
      iy: number,
      radius: number,
    ) => {
      const invR2 = 1 / (radius * radius);
      for (let i = 0; i < VERTEX_COUNT; i += 1) {
        const dx = restX[i] + ux[i] - cx;
        const dy = restY[i] + uy[i] - cy;
        const d2 = dx * dx + dy * dy;
        if (d2 < radius * radius * 2.5) {
          const w = Math.exp(-d2 * invR2);
          vx[i] += ix * w;
          vy[i] += iy * w;
        }
      }
    };

    const addRadialPoke = (cx: number, cy: number) => {
      const radius = 0.48;
      const invR2 = 1 / (radius * radius);
      for (let i = 0; i < VERTEX_COUNT; i += 1) {
        const px = restX[i] + ux[i];
        const py = restY[i] + uy[i];
        const dx = px - cx;
        const dy = py - cy;
        const d2 = dx * dx + dy * dy;
        if (d2 > 1e-5 && d2 < radius * radius * 3.0) {
          const d = Math.sqrt(d2);
          const w = Math.exp(-d2 * invR2);
          vx[i] += (dx / d) * w * 5.2;
          vy[i] += (dy / d) * w * 5.2;
        }
      }
    };

    // Anti-fold pass prevents mesh triangles from ever inverting or tearing
    const untangle = () => {
      const restStepX = (2 * spanX) / N;
      const restStepY = (2 * spanY) / N;
      const minStepX = restStepX * 0.22;
      const minStepY = restStepY * 0.22;

      for (let iter = 0; iter < 2; iter += 1) {
        for (let j = 0; j < COLS; j += 1) {
          const row = j * COLS;
          for (let i = 0; i < N; i += 1) {
            const a = row + i;
            const b = a + 1;
            const dx = restX[b] + ux[b] - (restX[a] + ux[a]);
            if (dx < minStepX) {
              const push = (minStepX - dx) * 0.5;
              ux[a] -= push;
              ux[b] += push;
            }
          }
        }
        for (let j = 0; j < N; j += 1) {
          const row = j * COLS;
          for (let i = 0; i < COLS; i += 1) {
            const a = row + i;
            const c = a + COLS;
            const dy = restY[a] + uy[a] - (restY[c] + uy[c]);
            if (dy < minStepY) {
              const push = (minStepY - dy) * 0.5;
              uy[a] += push;
              uy[c] -= push;
            }
          }
        }
      }
    };

    const stepPhysics = (dt: number) => {
      const kAnchor = 118; // lively elastic spring back to rest
      const kNeighbor = 3600; // cohesive wave coupling across neighbors
      const damping = 8.4; // juicy under-damped jelly wobble
      const kGrab = 860; // responsive stretchy dough pull when grabbing

      const dampFactor = Math.max(0, 1 - damping * dt);
      const grabPullX = pointerNdcX - grabOriginX;
      const grabPullY = pointerNdcY - grabOriginY;
      const maxPull = LIM * OVER; // 0.28 in overscanned NDC = 0.602 in wrapper coords
      const pullLen = Math.hypot(grabPullX, grabPullY);
      const clampedPullX =
        pullLen > maxPull ? (grabPullX / pullLen) * maxPull : grabPullX;
      const clampedPullY =
        pullLen > maxPull ? (grabPullY / pullLen) * maxPull : grabPullY;

      for (let j = 0; j < COLS; j += 1) {
        const row = j * COLS;
        for (let i = 0; i < COLS; i += 1) {
          const idx = row + i;
          const x = ux[idx];
          const y = uy[idx];

          // Neighbor Laplacian elastic wave force
          let lx = 0;
          let ly = 0;
          let count = 0;
          if (i > 0) {
            lx += ux[idx - 1] - x;
            ly += uy[idx - 1] - y;
            count += 1;
          }
          if (i < N) {
            lx += ux[idx + 1] - x;
            ly += uy[idx + 1] - y;
            count += 1;
          }
          if (j > 0) {
            lx += ux[idx - COLS] - x;
            ly += uy[idx - COLS] - y;
            count += 1;
          }
          if (j < N) {
            lx += ux[idx + COLS] - x;
            ly += uy[idx + COLS] - y;
            count += 1;
          }

          let fx = -kAnchor * x + (kNeighbor / Math.max(1, count)) * lx;
          let fy = -kAnchor * y + (kNeighbor / Math.max(1, count)) * ly;

          if (isGrabbing) {
            const dx = restX[idx] - grabOriginX;
            const dy = restY[idx] - grabOriginY;
            const d2 = dx * dx + dy * dy;
            const influence = Math.exp(-d2 / (0.38 * 0.38));
            fx += (clampedPullX - x) * kGrab * influence;
            fy += (clampedPullY - y) * kGrab * influence;
          }

          vx[idx] = (vx[idx] + fx * dt) * dampFactor;
          vy[idx] = (vy[idx] + fy * dt) * dampFactor;
        }
      }

      for (let i = 0; i < VERTEX_COUNT; i += 1) {
        ux[i] += vx[i] * dt;
        uy[i] += vy[i] * dt;
      }

      untangle();
    };

    const renderFrame = () => {
      if (!textureLoaded) return;

      const breathScale = 1 + Math.sin(breathTime * 1.9) * 0.012;
      const breathLift = Math.sin(breathTime * 1.9) * 0.01;

      for (let i = 0; i < VERTEX_COUNT; i += 1) {
        const rx = restX[i];
        const ry = restY[i];
        // Subtle 3D lean toward cursor weighted slightly stronger at the top/horns
        const depthFactor = 0.55 + (ry / spanY) * 0.35;
        positions[i * 2] =
          rx * breathScale + ux[i] + leanX * 0.065 * depthFactor;
        positions[i * 2 + 1] =
          ry * breathScale + uy[i] + leanY * 0.052 * depthFactor + breathLift;
      }

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, positions);
      gl.uniform1i(uTex, 0);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    };

    const tick = (now: number) => {
      if (disposed || !isVisible || isHidden) {
        rafId = null;
        return;
      }
      const frameDt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      breathTime += frameDt;

      leanX += (targetLeanX - leanX) * Math.min(1, frameDt * 7);
      leanY += (targetLeanY - leanY) * Math.min(1, frameDt * 7);

      accumulator += frameDt;
      let steps = 0;
      while (accumulator >= FIXED_DT && steps < 8) {
        stepPhysics(FIXED_DT);
        accumulator -= FIXED_DT;
        steps += 1;
      }

      renderFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (disposed || !textureLoaded || !isVisible || isHidden || rafId !== null) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    let interacted = false;

    const onPointerDown = (event: PointerEvent) => {
      const { nx, ny } = getPointerNdc(event.clientX, event.clientY);
      if (!isInsideDragon(nx, ny)) return;
      if (!interacted) {
        interacted = true;
        onInteractRef.current?.();
      }
      isGrabbing = true;
      pointerNdcX = nx;
      pointerNdcY = ny;
      prevPointerX = nx;
      prevPointerY = ny;
      grabOriginX = nx;
      grabOriginY = ny;
      grabStartX = event.clientX;
      grabStartY = event.clientY;
      grabStartTime = performance.now();
      canvas.setAttribute('data-dragon-interacting', 'true');
      canvas.style.cursor = 'grabbing';
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Ignore synthetic events without active pointerId
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const { nx, ny } = getPointerNdc(event.clientX, event.clientY);
      // Global subtle cursor lean
      const gx = event.clientX / Math.max(1, window.innerWidth) - 0.5;
      const gy = 0.5 - event.clientY / Math.max(1, window.innerHeight);
      targetLeanX = Math.max(-1, Math.min(1, gx * 2));
      targetLeanY = Math.max(-1, Math.min(1, gy * 2));

      if (isGrabbing) {
        pointerNdcX = nx;
        pointerNdcY = ny;
        const mvx = (nx - prevPointerX) * 14;
        const mvy = (ny - prevPointerY) * 14;
        addImpulse(nx, ny, mvx, mvy, 0.32);
        prevPointerX = nx;
        prevPointerY = ny;
        return;
      }

      const inside = isInsideDragon(nx, ny);
      hoveringDragon = inside;
      canvas.style.cursor = inside ? 'grab' : 'default';

      if (inside) {
        if (!pointerInside) {
          pointerInside = true;
          prevPointerX = nx;
          prevPointerY = ny;
        }
        const dvx = Math.max(-1.8, Math.min(1.8, (nx - prevPointerX) * 24));
        const dvy = Math.max(-1.8, Math.min(1.8, (ny - prevPointerY) * 24));
        if (Math.hypot(dvx, dvy) > 0.02) {
          addImpulse(nx, ny, dvx * 1.15, dvy * 1.15, 0.26);
        }
        prevPointerX = nx;
        prevPointerY = ny;
      } else {
        pointerInside = false;
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!isGrabbing) return;
      const dist = Math.hypot(
        event.clientX - grabStartX,
        event.clientY - grabStartY,
      );
      const elapsed = performance.now() - grabStartTime;
      isGrabbing = false;
      canvas.setAttribute('data-dragon-interacting', 'false');
      canvas.style.cursor = hoveringDragon ? 'grab' : 'default';
      if (dist < 10 && elapsed < 260) {
        addRadialPoke(grabOriginX, grabOriginY);
      }
      try {
        canvas.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore synthetic release
      }
    };

    const onPointerCancel = () => {
      isGrabbing = false;
      canvas.setAttribute('data-dragon-interacting', 'false');
      canvas.style.cursor = 'default';
    };

    const onVisibility = () => {
      isHidden = document.hidden;
      if (isHidden) stopLoop();
      else startLoop();
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 },
    );
    io.observe(wrap);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    img.onload = () => {
      if (disposed) return;
      sampleAlphaMap(img);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      textureLoaded = true;
      resize();
      renderFrame();
      setWebglReady(true);
      startLoop();
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      disposed = true;
      stopLoop();
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteBuffer(posBuffer);
      gl.deleteBuffer(uvBuffer);
      gl.deleteBuffer(idxBuffer);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative h-full w-full select-none"
    >
      {/* Fallback image visible until WebGL texture uploads cleanly */}
      <img
        src={DRAGON_SRC}
        alt="Interactive 3D red dragon mascot"
        width={1280}
        height={1440}
        draggable={false}
        className={`pointer-events-none absolute inset-0 m-auto h-full w-full object-contain transition-opacity duration-300 ${
          webglReady ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          filter: 'drop-shadow(0 28px 46px rgba(176, 23, 33, 0.36))',
        }}
      />

      {/* Live WebGL Squishy Stretchy Mesh Canvas (215% overscan prevents edge clipping) */}
      <canvas
        ref={canvasRef}
        data-testid="drako-webgl-canvas"
        data-webgl-ready={webglReady ? 'true' : 'false'}
        data-dragon-interacting="false"
        aria-label="Interactive squishy 3D dragon — drag, pull, or tap to bounce"
        className={`pointer-events-auto absolute transition-opacity duration-300 ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          inset: '-57.5%',
          width: '215%',
          height: '215%',
          touchAction: 'none',
          filter: 'drop-shadow(0 30px 52px rgba(232, 34, 28, 0.34))',
        }}
      />
    </div>
  );
}
