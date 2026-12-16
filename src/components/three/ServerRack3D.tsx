import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { TechnologyDomain } from '../../types/portfolio';

type ServerRack3DProps = {
  domains: TechnologyDomain[];
  hint: string;
  label: string;
  reducedMotion: boolean;
  onUnsupported: () => void;
};

const BLADE_GAP = 0.4;
const SLIDE_OUT = 0.7;

// Reads a Tailwind brand token ("34 211 238") so the scene follows the theme.
const cssColor = (name: string, fallback: string) => {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new THREE.Color(raw ? `rgb(${raw.split(/\s+/).join(',')})` : fallback);
};

export default function ServerRack3D({ domains, hint, label, reducedMotion, onUnsupported }: ServerRack3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  const select = (index: number) => {
    activeRef.current = index;
    setActive(index);
  };

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      onUnsupported();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(4.6, 1.6, 8.4);
    camera.lookAt(0, 0, 0);

    const brand = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.55 });
    const ledOn = new THREE.MeshBasicMaterial();
    const ledAccent = new THREE.MeshBasicMaterial();
    const stripe = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.35 });
    const stripeActive = new THREE.MeshBasicMaterial();
    const particlesMat = new THREE.PointsMaterial({ size: 0.035, transparent: true, opacity: 0.7, depthWrite: false });
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.35 });
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x0b1120, metalness: 0.5, roughness: 0.6, transparent: true, opacity: 0.55 });
    const keyLight = new THREE.PointLight(0xffffff, 18, 20);

    const applyColors = () => {
      const b = cssColor('--brand-400', '#22d3ee');
      const a = cssColor('--accent-400', '#a78bfa');
      brand.color.copy(b);
      ledOn.color.copy(b);
      ledAccent.color.copy(a);
      stripe.color.copy(b);
      stripeActive.color.copy(a);
      particlesMat.color.copy(b);
      keyLight.color.copy(b);
    };
    applyColors();
    const themeObserver = new MutationObserver(applyColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const sun = new THREE.DirectionalLight(0xffffff, 1.4);
    sun.position.set(5, 6, 6);
    scene.add(sun);
    keyLight.position.set(-3, 1, 4);
    scene.add(keyLight);

    const rack = new THREE.Group();
    scene.add(rack);

    const height = domains.length * BLADE_GAP + 0.5;
    const frameGeo = new THREE.BoxGeometry(2.8, height, 2.3);
    const frame = new THREE.LineSegments(new THREE.EdgesGeometry(frameGeo), brand);
    rack.add(frame);
    const sideGeo = new THREE.BoxGeometry(0.04, height, 2.3);
    [-1.4, 1.4].forEach((x) => {
      const side = new THREE.Mesh(sideGeo, panelMat);
      side.position.x = x;
      rack.add(side);
    });

    const bladeGeo = new THREE.BoxGeometry(2.5, 0.3, 2.1);
    const stripeGeo = new THREE.BoxGeometry(1.5, 0.035, 0.01);
    const ledGeo = new THREE.BoxGeometry(0.06, 0.06, 0.01);
    const leds: THREE.Mesh[] = [];
    const blades = domains.map((_, i) => {
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.position.y = height / 2 - 0.45 - i * BLADE_GAP;
      blade.userData.index = i;
      const s = new THREE.Mesh(stripeGeo, stripe);
      s.position.set(-0.35, 0, 1.06);
      blade.add(s);
      for (let l = 0; l < 3; l++) {
        const led = new THREE.Mesh(ledGeo, l === 2 ? ledAccent : ledOn);
        led.position.set(0.75 + l * 0.14, 0, 1.06);
        blade.add(led);
        leds.push(led);
      }
      rack.add(blade);
      return blade;
    });

    // ponytail: 700 points is plenty; switch to instancing only if this ever shows up in a profile.
    const count = 700;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions.set([r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi) * 0.6, r * Math.sin(phi) * Math.sin(theta) - 4], i * 3);
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    const grid = new THREE.GridHelper(12, 24);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.12;
    grid.position.y = -height / 2 - 0.02;
    scene.add(grid);

    const pointer = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let hovering = false;

    const pick = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(blades, false)[0];
      hovering = Boolean(hit);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
      if (hit && hit.object.userData.index !== activeRef.current) select(hit.object.userData.index);
    };
    const resetPointer = () => {
      pointer.set(0, 0);
      hovering = false;
    };
    renderer.domElement.addEventListener('pointermove', pick);
    renderer.domElement.addEventListener('pointerdown', pick);
    renderer.domElement.addEventListener('pointerleave', resetPointer);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      // Back the camera off until the whole rack (plus slide-out room) fits both ways.
      const halfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const distance = Math.max((height + 1.4) / (2 * halfFov), 5.2 / (2 * halfFov * camera.aspect));
      camera.position.copy(new THREE.Vector3(4.6, 1.6, 8.4).setLength(distance));
      camera.lookAt(0, -0.2, 0);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    let visible = true;
    const visibility = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; })
      : null;
    visibility?.observe(mount);

    const clock = new THREE.Clock();
    let frameId = 0;
    const tick = () => {
      frameId = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();
      const ease = reducedMotion ? 1 : 0.12;

      blades.forEach((blade, i) => {
        blade.position.z += ((i === activeRef.current ? SLIDE_OUT : 0) - blade.position.z) * ease;
        (blade.children[0] as THREE.Mesh).material = i === activeRef.current ? stripeActive : stripe;
      });

      if (!reducedMotion) {
        const idle = hovering ? 0 : Math.sin(t * 0.4) * 0.18;
        rack.rotation.y += (-0.45 + idle + pointer.x * 0.35 - rack.rotation.y) * 0.05;
        rack.rotation.x += (pointer.y * -0.08 - rack.rotation.x) * 0.05;
        rack.position.y = Math.sin(t * 0.8) * 0.06;
        particles.rotation.y = t * 0.02;
        leds.forEach((led, i) => { led.visible = Math.sin(t * (2 + (i % 5)) + i * 1.7) > -0.6; });
      } else {
        rack.rotation.y = -0.45;
      }
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(frameId);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibility?.disconnect();
      [frameGeo, frame.geometry, sideGeo, bladeGeo, stripeGeo, ledGeo, particlesGeo, grid.geometry].forEach((g) => g.dispose());
      [brand, ledOn, ledAccent, stripe, stripeActive, particlesMat, bladeMat, panelMat, grid.material as THREE.Material].forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [domains, reducedMotion, onUnsupported]);

  const domain = domains[active];

  return (
    <figure className="rack-3d relative" aria-label={label}>
      <div ref={mountRef} aria-hidden="true" className="h-[460px] w-full lg:h-[520px]" />
      {domain && (
        <figcaption className="pointer-events-none absolute left-0 top-4 max-w-[15rem] rounded-xl border border-brand-400/30 bg-slate-950/75 p-4 text-slate-100 shadow-[0_0_40px_-12px_rgb(var(--brand-400)/0.6)] backdrop-blur-md">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300">
            U{String(active + 1).padStart(2, '0')} · {domain.technologies.length} tools
          </p>
          <p className="mt-1 text-lg font-bold">{domain.label}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">{domain.technologies.slice(0, 6).join(' · ')}</p>
        </figcaption>
      )}
      <div className="mt-2 flex flex-wrap justify-center gap-1.5" role="group" aria-label={hint}>
        {domains.map((d, i) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => select(i)}
            onFocus={() => select(i)}
            onMouseEnter={() => select(i)}
            className="min-h-8 rounded-md border border-slate-300 px-2 font-mono text-[11px] text-slate-600 transition-colors hover:border-brand-400 aria-pressed:border-brand-400 aria-pressed:bg-brand-400/15 aria-pressed:text-brand-700 dark:border-slate-700 dark:text-slate-300 dark:aria-pressed:text-brand-300"
          >
            {d.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center font-mono text-[11px] text-slate-500 dark:text-slate-400">{hint}</p>
    </figure>
  );
}
