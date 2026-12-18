import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { AP_LOGO_SRC, type PortfolioMode } from '../data/portfolioData';
import {
  computeEquirectLogoPlacements,
  decaySpinBoost,
  getSphereAccentHex,
} from '../utils/sphereMath';

interface ApLogoSphereProps {
  size: number;
  mode: PortfolioMode;
  hovered: boolean;
  spinTrigger: number;
  tiltX: number;
  tiltY: number;
}

const TEX_WIDTH = 1024;
const TEX_HEIGHT = 512;

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Draws the crisp vector AP monogram fallback centered at (cx, cy) with radius r.
 */
function drawFallbackApMark(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
) {
  ctx.save();
  ctx.translate(cx - r, cy - r);
  const s = (r * 2) / 100;
  ctx.scale(s, s);

  ctx.beginPath();
  ctx.arc(50, 50, 48, 0, Math.PI * 2);
  ctx.fillStyle = '#05070A';
  ctx.fill();

  ctx.strokeStyle = '#F8FAFC';
  ctx.lineWidth = 7.2;
  ctx.lineJoin = 'miter';
  ctx.lineCap = 'butt';
  ctx.beginPath();
  ctx.moveTo(23, 70);
  ctx.lineTo(45, 26);
  ctx.lineTo(45, 70);
  ctx.stroke();

  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(31, 55.5);
  ctx.lineTo(45, 55.5);
  ctx.stroke();

  ctx.lineWidth = 7.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(45, 29.2);
  ctx.lineTo(60.5, 29.2);
  ctx.bezierCurveTo(71.5, 29.2, 77, 35, 77, 43.2);
  ctx.bezierCurveTo(77, 51.4, 71.5, 57.2, 60.5, 57.2);
  ctx.lineTo(52.5, 57.2);
  ctx.stroke();

  ctx.restore();
}

/**
 * Paints the 2:1 equirectangular sphere texture (albedo + subtle emissive + bump)
 * with obsidian glossy depth, subtle architectural latitude/longitude rings,
 * and the upright AP logo stamped cleanly on both opposite equatorial faces.
 */
function paintEquirectSphereTextures(
  albedoCtx: CanvasRenderingContext2D,
  emissiveCtx: CanvasRenderingContext2D,
  bumpCtx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
) {
  // 1. Albedo base: pure jet black across the entire sphere body
  albedoCtx.fillStyle = '#000000';
  albedoCtx.fillRect(0, 0, TEX_WIDTH, TEX_HEIGHT);

  // Emissive base: pure black (only white AP logo strokes remain luminous)
  emissiveCtx.fillStyle = '#000000';
  emissiveCtx.fillRect(0, 0, TEX_WIDTH, TEX_HEIGHT);

  // Bump base: smooth flat dark mid-gray
  bumpCtx.fillStyle = '#707070';
  bumpCtx.fillRect(0, 0, TEX_WIDTH, TEX_HEIGHT);

  // 2. Stamp the upright crisp white AP logo cleanly onto front & back equatorial centers
  const placements = computeEquirectLogoPlacements(TEX_WIDTH, TEX_HEIGHT, 0.7);
  for (const p of placements) {
    // Albedo circular medallion blend
    albedoCtx.save();
    albedoCtx.beginPath();
    albedoCtx.arc(p.cx, p.cy, p.radius, 0, Math.PI * 2);
    albedoCtx.clip();

    if (logoImg && logoImg.naturalWidth > 0) {
      // Slight 1.08x crop removes any outer white border pixels from the source JPG
      const scale = 1.08;
      const w = p.drawWidth * scale;
      const h = p.drawHeight * scale;
      albedoCtx.drawImage(logoImg, p.cx - w / 2, p.cy - h / 2, w, h);
    } else {
      drawFallbackApMark(albedoCtx, p.cx, p.cy, p.radius);
    }

    // Soft radial edge feather into the pure black sphere body
    const edgeFade = albedoCtx.createRadialGradient(
      p.cx,
      p.cy,
      p.radius * 0.74,
      p.cx,
      p.cy,
      p.radius,
    );
    edgeFade.addColorStop(0, 'rgba(0, 0, 0, 0)');
    edgeFade.addColorStop(1, 'rgba(0, 0, 0, 1)');
    albedoCtx.fillStyle = edgeFade;
    albedoCtx.fillRect(p.cx - p.radius, p.cy - p.radius, p.drawWidth, p.drawHeight);
    albedoCtx.restore();

    // Emissive map: stamp logo so pure white AP strokes stay bright white on the jet-black ball
    emissiveCtx.save();
    emissiveCtx.beginPath();
    emissiveCtx.arc(p.cx, p.cy, p.radius * 0.88, 0, Math.PI * 2);
    emissiveCtx.clip();
    if (logoImg && logoImg.naturalWidth > 0) {
      const scale = 1.08;
      const w = p.drawWidth * scale;
      const h = p.drawHeight * scale;
      emissiveCtx.drawImage(logoImg, p.cx - w / 2, p.cy - h / 2, w, h);
    } else {
      drawFallbackApMark(emissiveCtx, p.cx, p.cy, p.radius);
    }
    emissiveCtx.restore();

    // Bump map: gently raise the white AP emblem above the smooth black ball surface
    bumpCtx.save();
    bumpCtx.beginPath();
    bumpCtx.arc(p.cx, p.cy, p.radius * 0.88, 0, Math.PI * 2);
    bumpCtx.clip();
    if (logoImg && logoImg.naturalWidth > 0) {
      const scale = 1.08;
      const w = p.drawWidth * scale;
      const h = p.drawHeight * scale;
      bumpCtx.drawImage(logoImg, p.cx - w / 2, p.cy - h / 2, w, h);
    } else {
      drawFallbackApMark(bumpCtx, p.cx, p.cy, p.radius);
    }
    bumpCtx.restore();
  }
}

/**
 * Interactive 3D Three.js round jet-black sphere ball with the crisp white AP logo
 * wrapped onto its curved surface, subtle glossy specular highlights, and smooth
 * vertical-axis rotation. Follows software-WebGL pacing and zero-leak cleanup.
 */
export function ApLogoSphere({
  size,
  mode,
  hovered,
  spinTrigger,
  tiltX,
  tiltY,
}: ApLogoSphereProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<PortfolioMode>(mode);
  const hoveredRef = useRef(hovered);
  const tiltRef = useRef({ x: tiltX, y: tiltY });
  const spinBoostRef = useRef(0);
  const prevSpinTriggerRef = useRef(spinTrigger);

  modeRef.current = mode;
  hoveredRef.current = hovered;
  tiltRef.current.x = tiltX;
  tiltRef.current.y = tiltY;

  useEffect(() => {
    if (spinTrigger !== prevSpinTriggerRef.current) {
      prevSpinTriggerRef.current = spinTrigger;
      spinBoostRef.current = Math.min(spinBoostRef.current + 9.5, 16);
    }
  }, [spinTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size, false);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.borderRadius = '9999px';
    container.innerHTML = '';
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    // Subtle studio environment reflections tuned low so the ball stays true piano black
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 20);
    camera.position.set(0, 0.14, 4.15);
    camera.lookAt(0, 0, 0);

    // Focused 3-point lighting rig: true jet-black 3D ball with subtle curved highlight & mode rim accent
    const hemiLight = new THREE.HemisphereLight(0x64748b, 0x000000, 0.06);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.05);
    keyLight.position.set(-2.6, 3.2, 3.8);
    scene.add(keyLight);

    const accentRimLight = new THREE.DirectionalLight(
      getSphereAccentHex(modeRef.current),
      1.85,
    );
    accentRimLight.position.set(3.2, -1.6, -1.6);
    scene.add(accentRimLight);

    const topRimLight = new THREE.DirectionalLight(0xf8fafc, 0.18);
    topRimLight.position.set(1.4, 3.2, 1.2);
    scene.add(topRimLight);

    // Procedural equirectangular canvas textures
    const albedoCanvas = document.createElement('canvas');
    albedoCanvas.width = TEX_WIDTH;
    albedoCanvas.height = TEX_HEIGHT;
    const albedoCtx = albedoCanvas.getContext('2d');

    const emissiveCanvas = document.createElement('canvas');
    emissiveCanvas.width = TEX_WIDTH;
    emissiveCanvas.height = TEX_HEIGHT;
    const emissiveCtx = emissiveCanvas.getContext('2d');

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = TEX_WIDTH;
    bumpCanvas.height = TEX_HEIGHT;
    const bumpCtx = bumpCanvas.getContext('2d');

    if (albedoCtx && emissiveCtx && bumpCtx) {
      paintEquirectSphereTextures(albedoCtx, emissiveCtx, bumpCtx, null);
    }

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const albedoTexture = new THREE.CanvasTexture(albedoCanvas);
    albedoTexture.colorSpace = THREE.SRGBColorSpace;
    albedoTexture.wrapS = THREE.RepeatWrapping;
    albedoTexture.wrapT = THREE.ClampToEdgeWrapping;
    albedoTexture.anisotropy = maxAnisotropy;

    const emissiveTexture = new THREE.CanvasTexture(emissiveCanvas);
    emissiveTexture.colorSpace = THREE.SRGBColorSpace;
    emissiveTexture.wrapS = THREE.RepeatWrapping;
    emissiveTexture.wrapT = THREE.ClampToEdgeWrapping;
    emissiveTexture.anisotropy = maxAnisotropy;

    const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
    bumpTexture.wrapS = THREE.RepeatWrapping;
    bumpTexture.wrapT = THREE.ClampToEdgeWrapping;
    bumpTexture.anisotropy = maxAnisotropy;

    // Composite 3-part 3D sphere assembly with a true jet-black glossy ball silhouette
    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    // Part 1: Primary true jet-black 3D sphere with pure crisp white AP logo
    const ballGeometry = new THREE.SphereGeometry(1.0, 48, 32);
    const ballMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: albedoTexture,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: emissiveTexture,
      emissiveIntensity: 1.0,
      bumpMap: bumpTexture,
      bumpScale: 0.012,
      roughness: 0.32,
      metalness: 0.02,
      envMapIntensity: 0.03,
    });
    const ballMesh = new THREE.Mesh(ballGeometry, ballMaterial);
    ballMesh.rotation.y = 0;
    sphereGroup.add(ballMesh);

    // Part 2: Subtle flush black-carbon inner meridian seam ring between front & back AP faces
    const capGeometry = new THREE.TorusGeometry(0.995, 0.006, 12, 64);
    const capMaterial = new THREE.MeshStandardMaterial({
      color: 0x05070a,
      metalness: 0.4,
      roughness: 0.45,
      envMapIntensity: 0.08,
    });
    const meridianSeam = new THREE.Mesh(capGeometry, capMaterial);
    sphereGroup.add(meridianSeam);

    // Part 3: Delicate accent-tinted rim aura shell separating the black ball from the dark backdrop
    const haloRingGeo = new THREE.SphereGeometry(1.028, 36, 24);
    const haloRingMat = new THREE.MeshBasicMaterial({
      color: getSphereAccentHex(modeRef.current),
      transparent: true,
      opacity: 0.16,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const rimAuraShell = new THREE.Mesh(haloRingGeo, haloRingMat);
    rimAuraShell.renderOrder = 1;
    sphereGroup.add(rimAuraShell);

    // Subtle localized specular highlight dome (MeshPhongMaterial keeps body pitch black while adding a clean 3D gloss glint)
    const glassGeo = new THREE.SphereGeometry(1.008, 36, 24);
    const glassMat = new THREE.MeshPhongMaterial({
      color: 0x000000,
      specular: 0x94a3b8,
      shininess: 95,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    const glassShell = new THREE.Mesh(glassGeo, glassMat);
    glassShell.renderOrder = 2;
    sphereGroup.add(glassShell);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Load the user's attached circular AP logo image onto the equirectangular sphere textures
    let disposed = false;
    const logoImage = new Image();
    logoImage.crossOrigin = 'anonymous';
    logoImage.referrerPolicy = 'no-referrer';
    logoImage.onload = () => {
      if (disposed || !albedoCtx || !emissiveCtx || !bumpCtx) return;
      paintEquirectSphereTextures(albedoCtx, emissiveCtx, bumpCtx, logoImage);
      albedoTexture.needsUpdate = true;
      emissiveTexture.needsUpdate = true;
      bumpTexture.needsUpdate = true;
      container.dataset.sphereLogoLoaded = 'true';
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    logoImage.src = AP_LOGO_SRC;

    container.dataset.sphereReady = 'true';

    // Animation loop (software-WebGL paced via afterDraw, GPU via rAF)
    let frameId = 0;
    let lastTime = performance.now();
    let currentYRot = 0;
    let currentTiltX = 0.08;
    let currentTiltZ = 0;
    const targetAccentColor = new THREE.Color(getSphereAccentHex(modeRef.current));

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Smoothly update accent rim light & aura shell when Dev/QA mode switches
      targetAccentColor.setHex(getSphereAccentHex(modeRef.current));
      accentRimLight.color.lerp(targetAccentColor, 1 - Math.exp(-8 * dt));
      haloRingMat.color.lerp(targetAccentColor, 1 - Math.exp(-8 * dt));

      // Continuous slow upright spin around Y axis + click spin boost
      const baseSpeed = hoveredRef.current ? 1.15 : 0.72;
      currentYRot = (currentYRot + (baseSpeed + spinBoostRef.current) * dt) % (Math.PI * 2);
      spinBoostRef.current = decaySpinBoost(spinBoostRef.current, dt);

      // Gentle cursor-responsive 3D tilt (stays upright!)
      const desiredTiltX = 0.08 + tiltRef.current.y * 0.24;
      const desiredTiltZ = -tiltRef.current.x * 0.18;
      const dampFactor = 1 - Math.exp(-7 * dt);
      currentTiltX += (desiredTiltX - currentTiltX) * dampFactor;
      currentTiltZ += (desiredTiltZ - currentTiltZ) * dampFactor;

      sphereGroup.rotation.set(currentTiltX, currentYRot, currentTiltZ);
      container.dataset.sphereAngle = String(Math.round((currentYRot * 180) / Math.PI));

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      sphereGroup.rotation.set(0.08, 0, 0);
      renderer.render(scene, camera);
    } else {
      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);

      ballGeometry.dispose();
      ballMaterial.dispose();
      capGeometry.dispose();
      capMaterial.dispose();
      haloRingGeo.dispose();
      haloRingMat.dispose();
      glassGeo.dispose();
      glassMat.dispose();

      albedoTexture.dispose();
      emissiveTexture.dispose();
      bumpTexture.dispose();
      envTarget.dispose();

      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [size]);

  return (
    <span
      style={{ width: size, height: size }}
      className="relative block shrink-0 select-none rounded-full"
    >
      {/* Dedicated empty mount div for stable Three.js WebGL lifecycle */}
      <div
        ref={mountRef}
        data-testid="hero-ap-sphere-3d"
        className="h-full w-full rounded-full overflow-hidden shadow-[0_14px_30px_-10px_rgba(0,0,0,0.92),inset_0_0_18px_rgba(248,250,252,0.08)]"
      />
    </span>
  );
}
