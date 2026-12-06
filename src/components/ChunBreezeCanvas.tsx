import { useEffect, useRef, useState } from 'react';

interface ChunBreezeCanvasProps {
  src: string;
  alt: string;
  className?: string;
}

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform sampler2D uTexture;
  uniform vec2 uResolution;
  uniform vec2 uImageSize;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseStrength;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      v += a * valueNoise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  vec2 coverUv(vec2 uv, vec2 res, vec2 img) {
    float resAspect = res.x / max(res.y, 1.0);
    float imgAspect = img.x / max(img.y, 1.0);
    vec2 outUv = uv;
    if (resAspect > imgAspect) {
      outUv.y = (uv.y - 0.5) * (imgAspect / resAspect) + 0.5;
    } else {
      outUv.x = (uv.x - 0.5) * (resAspect / imgAspect) + 0.5;
    }
    return outUv;
  }

  void main() {
    vec2 baseUv = coverUv(vUv, uResolution, uImageSize);

    // Upper-left canopy sway mask (in WebGL, y=1.0 is top of viewport)
    float canopyMask = smoothstep(0.10, 0.92, clamp(vUv.y * 0.78 + (1.0 - vUv.x) * 0.28, 0.0, 1.0));

    // Gentle multi-frequency foliage breeze
    float t1 = uTime * 0.32;
    float t2 = uTime * 0.18;
    float gustX = (valueNoise(baseUv * 3.4 + vec2(t1, t2 * 0.7)) - 0.5) * 2.0;
    float gustY = (valueNoise(baseUv * 3.8 + vec2(-t2 * 0.8, t1 * 0.9) + 7.3) - 0.5) * 2.0;
    float swayHarmonic = sin(baseUv.y * 5.2 + baseUv.x * 3.1 - uTime * 0.55) * 0.35;
    vec2 breezeOffset = vec2(gustX + swayHarmonic, gustY * 0.65) * 0.0044 * canopyMask;

    // Restrained cursor ripple / air wake
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 delta = (vUv - uMouse) * vec2(aspect, 1.0);
    float dist = length(delta);
    vec2 dir = dist > 0.0001 ? delta / dist : vec2(0.0);
    float rippleWave = sin(dist * 26.0 - uTime * 3.2) * exp(-dist * 7.5);
    vec2 rippleOffset = dir * rippleWave * uMouseStrength * 0.0036;

    vec2 sampleUv = clamp(baseUv + breezeOffset + rippleOffset, vec2(0.004), vec2(0.996));
    vec3 texColor = texture2D(uTexture, sampleUv).rgb;

    // Editorial desaturation + subtle tonal depth
    float lum = dot(texColor, vec3(0.299, 0.587, 0.114));
    vec3 tone = mix(vec3(lum), texColor, 0.76);
    tone = (tone - 0.5) * 1.08 + 0.5;
    tone *= 0.68;

    // Dappled morning light breathing (木漏れ日) drifting across wall and canopy
    vec2 lightCoord = vUv * vec2(aspect * 1.35, 1.35) + vec2(-uTime * 0.032, uTime * 0.022);
    float lightPatch = fbm(lightCoord);
    float dapples = smoothstep(0.42, 0.78, lightPatch);
    float sunShift = smoothstep(0.0, 0.9, 1.0 - vUv.x * 0.45) * smoothstep(0.15, 0.95, vUv.y * 0.85 + 0.15);
    float breath = 0.82 + 0.18 * sin(uTime * 0.42);
    vec3 warmSunlight = vec3(1.0, 0.95, 0.86);
    tone += warmSunlight * dapples * (0.045 + 0.075 * sunShift) * breath * (0.35 + lum * 0.65);

    // Faint warm bloom near pointer wake
    float pointerGlow = exp(-dist * 5.2) * uMouseStrength * 0.055;
    tone += warmSunlight * pointerGlow;

    // Ultra-fine analog film grain
    float grain = (hash21(gl_FragCoord.xy + fract(uTime * 19.7) * 100.0) - 0.5) * 0.015;
    tone = clamp(tone + grain, 0.0, 1.0);

    gl_FragColor = vec4(tone, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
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

export function ChunBreezeCanvas({ src, alt, className = '' }: ChunBreezeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shaderReady, setShaderReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      return;
    }

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    const uTexture = gl.getUniformLocation(program, 'uTexture');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uImageSize = gl.getUniformLocation(program, 'uImageSize');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uMouse = gl.getUniformLocation(program, 'uMouse');
    const uMouseStrength = gl.getUniformLocation(program, 'uMouseStrength');

    const texture = gl.createTexture();
    let disposed = false;
    let textureLoaded = false;
    let imgWidth = 1920;
    let imgHeight = 1080;
    let rafId = 0;
    let isInView = true;

    // Cache container page-space bounds to avoid getBoundingClientRect() on pointermove
    let docLeft = 0;
    let docTop = 0;
    let rectW = 0;
    let rectH = 0;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      docLeft = rect.left + window.scrollX;
      docTop = rect.top + window.scrollY;
      rectW = rect.width;
      rectH = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const resizeObs = new ResizeObserver(syncSize);
    resizeObs.observe(container);
    window.addEventListener('resize', syncSize, { passive: true });
    syncSize();

    // Pointer inertia tracking relative to Hero container
    let targetMx = 0.5;
    let targetMy = 0.5;
    let curMx = 0.5;
    let curMy = 0.5;
    let mouseStrength = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isInView || reducedMotion || rectW <= 0 || rectH <= 0) return;
      const localX = e.pageX - docLeft;
      const localY = e.pageY - docTop;
      if (localX < 0 || localX > rectW || localY < 0 || localY > rectH) {
        return;
      }
      targetMx = localX / rectW;
      targetMy = 1.0 - localY / rectH;
      mouseStrength = Math.min(1, mouseStrength + 0.55);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const startTime = performance.now();
    let prevTs = startTime;

    const drawFrame = (now: number) => {
      if (!textureLoaded) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
      gl.enableVertexAttribArray(aPosition);
      gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(uTexture, 0);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uImageSize, imgWidth, imgHeight);
      gl.uniform1f(uTime, reducedMotion ? 0 : (now - startTime) / 1000);
      gl.uniform2f(uMouse, curMx, curMy);
      gl.uniform1f(uMouseStrength, reducedMotion ? 0 : mouseStrength);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const renderFrame = (now: number) => {
      if (disposed || !isInView || document.hidden || reducedMotion) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, (now - prevTs) / 1000);
      prevTs = now;

      curMx += (targetMx - curMx) * 0.06;
      curMy += (targetMy - curMy) * 0.06;
      mouseStrength = Math.max(0, mouseStrength - dt * 0.85);

      drawFrame(now);
      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (disposed || rafId || !textureLoaded || !isInView || document.hidden || reducedMotion) {
        return;
      }
      prevTs = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };

    const visObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInView = Boolean(entry?.isIntersecting);
        if (isInView) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: '80px' }
    );
    visObserver.observe(container);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isInView) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (disposed) return;
      imgWidth = img.naturalWidth || 1920;
      imgHeight = img.naturalHeight || 1080;

      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      textureLoaded = true;
      drawFrame(performance.now());
      setShaderReady(true);
      startLoop();
    };
    img.src = src;

    return () => {
      disposed = true;
      stopLoop();
      visObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      resizeObs.disconnect();
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('pointermove', handlePointerMove);
      if (texture) gl.deleteTexture(texture);
      if (posBuffer) gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [src]);

  return (
    <div ref={containerRef} className={`overflow-hidden bg-[#101214] ${className || 'relative'}`}>
      <img
        src={src}
        alt={alt}
        fetchPriority="high"
        decoding="async"
        className="w-full h-full object-cover opacity-65 saturate-[0.76] contrast-[1.06]"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full transition-opacity duration-700 pointer-events-none ${
          shaderReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
