"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { LOGO, LOGO_COLORS } from "@/lib/logo";

/*
 * Scroll-driven entrance: the home page opens on a tall "track" with a sticky
 * stage. While you scroll through the track, the MG monogram (extruded in 3D)
 * spins in from the distance, then shrinks and docks into the header logo as
 * the dark curtain fades to reveal the hero underneath. Scrolling back up plays
 * it in reverse. It runs once per browser session (the boot script in the
 * layout sets <html data-intro="scroll"> before first paint), never with
 * reduced motion, and the hero is a plain section whenever the attribute is
 * absent. data-intro-docked marks the moment the header logo takes over.
 */

const SPIN_END = 0.6; // progress at which the monogram has finished spinning in
const DOCK_START = 0.62; // progress at which it starts flying to the header
const DOCKED = 0.995; // progress at which the header logo takes over

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;


type Pt = { x: number; y: number };

/** Ray-casting point-in-polygon test. */
function inside(pt: Pt, poly: Pt[]) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i];
    const b = poly[j];
    if (a.y > pt.y !== b.y > pt.y && pt.x < ((b.x - a.x) * (pt.y - a.y)) / (b.y - a.y) + a.x) {
      hit = !hit;
    }
  }
  return hit;
}

const area = (poly: Pt[]) => {
  let a = 0;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    a += (poly[j].x + poly[i].x) * (poly[j].y - poly[i].y);
  }
  return Math.abs(a / 2);
};

export default function ScrollIntro({
  children,
  hint,
}: {
  children: ReactNode;
  hint: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Client-side navigations don't re-run the boot script, so decide here too.
  useLayoutEffect(() => {
    const root = document.documentElement;
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("intro-seen");
    } catch {
      /* private mode: treat as unseen */
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || seen) {
      delete root.dataset.intro;
    } else {
      root.dataset.intro = "scroll";
    }
    return () => {
      delete root.dataset.intro;
      delete root.dataset.introDocked;
      delete root.dataset.introUi;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const track = trackRef.current;
    const host = hostRef.current;
    const glow = glowRef.current;
    const hintEl = hintRef.current;
    const bg = bgRef.current;
    const heroEl = heroRef.current;
    if (!track || !host || !glow || !hintEl || !bg || !heroEl || root.dataset.intro !== "scroll") return;

    let disposed = false;
    let raf = 0;
    let teardown: (() => void) | null = null;

    (async () => {
      try {
        const THREE = await import("three");
        const { SVGLoader } = await import("three/examples/jsm/loaders/SVGLoader.js");
        const { RoomEnvironment } = await import(
          "three/examples/jsm/environments/RoomEnvironment.js"
        );
        if (disposed) return;

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        // Render cost scales with pixels: cap the ratio and keep the canvas under ~2.4 MP.
        const PIXEL_BUDGET = 2.4e6;
        let quality = 1; // lowered automatically if frames run long
        const applyPixelRatio = () => {
          const w = host.clientWidth || window.innerWidth;
          const h = host.clientHeight || window.innerHeight;
          const fit = Math.sqrt(PIXEL_BUDGET / (w * h));
          renderer.setPixelRatio(Math.max(0.6, Math.min(window.devicePixelRatio, 1.5, fit) * quality));
        };
        applyPixelRatio();
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.NeutralToneMapping;
        renderer.toneMappingExposure = 0.95;
        const canvas = renderer.domElement;
        canvas.style.cssText =
          "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none";
        host.appendChild(canvas);

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = envTexture;
        scene.environmentIntensity = 0.5;

        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

        // --- Geometry: the two logo layers, extruded --------------------------------
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO.viewBox}"><path d="${LOGO.pink}"/><path d="${LOGO.cream}"/></svg>`;
        const { paths } = new SVGLoader().parse(svg);
        const geometries: InstanceType<typeof THREE.ExtrudeGeometry>[] = [];
        const materials: InstanceType<typeof THREE.MeshPhysicalMaterial>[] = [];

        // The traced paths follow the even-odd rule: a sub-path nested inside one
        // other is a hole (the rings of the "q" and "g"), two levels deep is solid.
        const evenOddShapes = (path: (typeof paths)[number]) => {
          const polys = path.subPaths.map((sp) => sp.getPoints(24));
          const depth = polys.map(
            (p, i) => polys.filter((q, j) => i !== j && inside(p[0], q)).length
          );
          const solids = polys
            .map((poly, i) => ({ poly, i }))
            .filter(({ i }) => depth[i] % 2 === 0)
            .map(({ poly }) => ({ poly, shape: new THREE.Shape(poly) }));
          polys.forEach((poly, i) => {
            if (depth[i] % 2 === 0) return;
            const owner = solids
              .filter((s) => inside(poly[0], s.poly))
              .sort((a, b) => area(a.poly) - area(b.poly))[0];
            owner?.shape.holes.push(new THREE.Path(poly));
          });
          return solids.map((s) => s.shape);
        };

        const layer = (path: (typeof paths)[number], color: string) => {
          const geo = new THREE.ExtrudeGeometry(evenOddShapes(path), {
            depth: 90,
            bevelEnabled: true,
            bevelThickness: 16,
            bevelSize: 11,
            bevelSegments: 2,
            curveSegments: 16,
          });
          const mat = new THREE.MeshPhysicalMaterial({
            color,
            roughness: 0.3,
            metalness: 0.06,
            clearcoat: 1,
            clearcoatRoughness: 0.12,
            side: THREE.DoubleSide,
          });
          geometries.push(geo);
          materials.push(mat);
          return new THREE.Mesh(geo, mat);
        };

        const LOGO_H = 2.4; // world units tall
        const k = LOGO_H / LOGO.height;
        const logo = new THREE.Group();
        logo.add(layer(paths[0], LOGO_COLORS.coral), layer(paths[1], LOGO_COLORS.cream));
        logo.scale.set(k, -k, k); // SVG's y axis points down
        logo.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(logo);
        logo.position.sub(box.getCenter(new THREE.Vector3()));

        const pivot = new THREE.Group();
        pivot.add(logo);
        scene.add(pivot);

        // --- Lights: warm key, coloured rims for the glow ------------------------------
        scene.add(new THREE.AmbientLight(0xffffff, 0.25));
        const key = new THREE.DirectionalLight(0xfff0e4, 1.7);
        key.position.set(3, 4, 7);
        scene.add(key);
        const rimA = new THREE.PointLight(0xb9a4ff, 45, 30);
        rimA.position.set(-4.5, 1.5, -1.5);
        const rimB = new THREE.PointLight(0x7cc4ff, 30, 30);
        rimB.position.set(4.5, -2, -1);
        scene.add(rimA, rimB);

        // --- Sizing: keep the logo comfortably inside any viewport --------------------
        let worldPerPx = 0.01;
        const resize = () => {
          const w = host.clientWidth || window.innerWidth;
          const h = host.clientHeight || window.innerHeight;
          applyPixelRatio();
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          const aspect = w / h;
          const logoW = LOGO_H * (LOGO.width / LOGO.height);
          const visibleH = Math.max(LOGO_H / 0.46, logoW / 0.5 / aspect);
          const dist = visibleH / 2 / Math.tan((camera.fov * Math.PI) / 360);
          camera.position.set(0, 0, dist);
          camera.updateProjectionMatrix();
          worldPerPx = visibleH / h;
        };
        resize();
        window.addEventListener("resize", resize);

        // --- Pointer tilt --------------------------------------------------------------
        const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
        const onPointer = (e: PointerEvent) => {
          tilt.tx = (e.clientX / window.innerWidth) * 2 - 1;
          tilt.ty = (e.clientY / window.innerHeight) * 2 - 1;
        };
        window.addEventListener("pointermove", onPointer, { passive: true });

        // --- Where the header logo sits, in world units ---------------------------------
        let dock = { x: 0, y: 0, scale: 0.08 };
        const computeDock = () => {
          const target = document.querySelector<HTMLElement>("[data-logo-target]");
          const w = host.clientWidth;
          const h = host.clientHeight;
          if (!target) {
            dock = { x: (-w / 2) * worldPerPx * 0.9, y: (h / 2) * worldPerPx * 0.9, scale: 0.08 };
            return;
          }
          const r = target.getBoundingClientRect();
          const hostTop = host.getBoundingClientRect().top;
          dock = {
            x: (r.left + r.width / 2 - w / 2) * worldPerPx,
            y: -(r.top - hostTop + r.height / 2 - h / 2) * worldPerPx,
            scale: (r.height * worldPerPx) / LOGO_H,
          };
        };
        computeDock();
        const onResize = () => {
          resize();
          measureTrack();
          computeDock();
        };
        window.removeEventListener("resize", resize);
        window.addEventListener("resize", onResize);

        // --- Scroll-driven timeline ----------------------------------------------------
        let trackTop = 0;
        let trackTotal = 1;
        const measureTrack = () => {
          trackTop = track.getBoundingClientRect().top + window.scrollY;
          trackTotal = track.offsetHeight - window.innerHeight;
        };
        measureTrack();
        const readProgress = () =>
          trackTotal <= 0 ? 1 : clamp01((window.scrollY - trackTop) / trackTotal);
        let p = readProgress();
        let heroHidden = false;
        let uiShown = false;
        let slow = 0;
        let lastNow = performance.now();
        let docked = false;
        let seenMarked = false;
        const t0 = performance.now();

        const tick = (now: number) => {
          const t = now - t0;
          // Smooth scrolling (Lenis) already eases the scroll position: follow it directly.
          p = readProgress();

          // If frames keep running long, trade resolution for smoothness.
          const dt = now - lastNow;
          lastNow = now;
          slow = dt > 26 ? slow + 1 : Math.max(0, slow - 1);
          if (slow > 20 && quality > 0.5) {
            quality -= 0.15;
            slow = 0;
            applyPixelRatio();
            renderer.setSize(host.clientWidth, host.clientHeight, false);
          }

          const enter = clamp01(p / SPIN_END);
          const eased = easeOutCubic(enter);
          const x = clamp01((p - DOCK_START) / (1 - DOCK_START));
          const e = easeInOutCubic(x);
          const curtain = 1 - clamp01(x / 0.8);

          let scale = lerp(0.42, 1, eased);
          let px = 0;
          let py = Math.sin(t / 650) * 0.045 * (1 - e);
          if (x > 0) {
            px = lerp(0, dock.x, e);
            py = lerp(py, dock.y, e);
            scale = lerp(scale, dock.scale, e);
          }

          tilt.x = lerp(tilt.x, tilt.tx, 0.06);
          tilt.y = lerp(tilt.y, tilt.ty, 0.06);
          const tiltAmt = enter * (1 - e);

          pivot.rotation.y = lerp(-Math.PI * 2.4, 0, eased) + tilt.x * 0.45 * tiltAmt;
          pivot.rotation.x = tilt.y * 0.3 * tiltAmt;
          pivot.rotation.z = Math.sin(t / 900) * 0.02 * (1 - e);
          pivot.position.set(px, py, lerp(-5, 0, eased));
          pivot.scale.setScalar(scale);

          bg.style.opacity = String(curtain);
          host.style.pointerEvents = curtain > 0.5 ? "auto" : "none";
          glow.style.opacity = String(
            (0.35 + 0.65 * enter) * (0.85 + 0.15 * Math.sin(t / 500)) * curtain
          );
          hintEl.style.opacity = String(1 - clamp01(p / 0.07));

          // While the curtain is opaque the hero can't be seen: don't paint it at all.
          const hideHero = curtain > 0.995;
          if (hideHero !== heroHidden) {
            heroHidden = hideHero;
            heroEl.style.visibility = hideHero ? "hidden" : "visible";
          }
          // Navigation fades in as the curtain lifts.
          const showUi = p >= 0.78;
          if (showUi !== uiShown) {
            uiShown = showUi;
            if (showUi) root.dataset.introUi = "";
            else delete root.dataset.introUi;
          }

          // Hand over to the real header logo once the monogram has docked.
          const nowDocked = p >= DOCKED;
          if (nowDocked !== docked) {
            docked = nowDocked;
            if (docked) {
              root.dataset.introDocked = "";
              if (!seenMarked) {
                seenMarked = true;
                try {
                  sessionStorage.setItem("intro-seen", "1");
                } catch {
                  /* ignore */
                }
              }
            } else {
              delete root.dataset.introDocked;
            }
            canvas.style.visibility = docked ? "hidden" : "visible";
          }

          if (!docked) renderer.render(scene, camera);
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        teardown = () => {
          disposed = true;
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", onResize);
          window.removeEventListener("pointermove", onPointer);
          geometries.forEach((g) => g.dispose());
          materials.forEach((m) => m.dispose());
          envTexture.dispose();
          pmrem.dispose();
          renderer.dispose();
          canvas.remove();
          teardown = null;
        };
      } catch {
        // No WebGL (or the chunk failed to load): fall back to a plain hero.
        delete root.dataset.intro;
        delete root.dataset.introDocked;
        delete root.dataset.introUi;
        if (heroEl) heroEl.style.visibility = "visible";
      }
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      teardown?.();
    };
  }, []);

  return (
    <div ref={trackRef} className="scroll-intro-track">
      <div className="scroll-intro-stage">
        <div ref={heroRef}>{children}</div>
        <div
          ref={hostRef}
          aria-hidden="true"
          className="scroll-intro-curtain"
        >
          <div
            ref={bgRef}
            className="absolute inset-0 will-change-[opacity]"
            style={{ backgroundColor: "#0f0e0e" }}
          />
          <div
            ref={glowRef}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[95vmin] w-[95vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 will-change-[opacity]"
            style={{
              background:
                "radial-gradient(closest-side, rgba(238,124,127,0.5), rgba(185,164,255,0.22) 50%, transparent 74%)",
            }}
          />
          <div
            ref={hintRef}
            className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 font-label text-label uppercase text-on-surface-variant"
          >
            {hint}
            <span
              className="block h-10 w-px bg-primary"
              style={{ animation: "scroll-hint 1.8s ease-in-out infinite" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
