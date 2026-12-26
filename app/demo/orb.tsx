"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import Lenis from "lenis";

export function OpenChat() {
  return <button className="btn" onClick={() => window.dispatchEvent(new Event("nova:open"))}>Try live demo</button>;
}

export default function Orb() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = calm ? null : new Lenis({ autoRaf: true, anchors: true });
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); }
    catch { el.classList.add("fallback"); return () => lenis?.destroy(); }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 20);
    camera.position.z = 4.6;
    const u = { t: { value: 0 }, e: { value: 0.08 }, warn: { value: 0 } };
    const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 48), new THREE.ShaderMaterial({
      uniforms: u,
      vertexShader: `uniform float t,e; varying vec3 n; varying float w;
        void main(){ w=sin(position.x*4.+t)*sin(position.y*5.+t*1.3)*sin(position.z*4.+t*.7);
        n=normalize(normalMatrix*normal);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position*(1.+w*e),1.); }`,
      fragmentShader: `uniform float warn; varying vec3 n; varying float w;
        void main(){ float rim=pow(1.-abs(n.z),2.);
        vec3 c=mix(vec3(.12,.16,.55),vec3(.55,.3,.95),n.y*.5+.5);
        c+=rim*vec3(.2,.85,1.)+w*.25;
        gl_FragColor=vec4(mix(c,vec3(1.,.4,.3),warn),1.); }`,
    }));
    const count = innerWidth < 700 ? 250 : 700;
    const pts = new Float32Array(count * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < count; i++) v.randomDirection().multiplyScalar(1.3 + Math.random() * 0.5).toArray(pts, i * 3);
    const geo = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(pts, 3));
    const dots = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x67e8f9, size: 0.018, transparent: true, opacity: 0.7 }));
    scene.add(orb, dots);
    const resize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    let state = "idle", mx = 0, my = 0, last = 0;
    const onState = (e: Event) => { state = (e as CustomEvent).detail; if (calm) frame(0); };
    const onMove = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const energy: Record<string, number> = { idle: 0.08, listening: 0.15, thinking: 0.22, responding: 0.16, error: 0.05 };
    function frame(ms: number) {
      const dt = Math.min((ms - last) / 1000, 0.05) || 0;
      last = ms;
      const speed = state === "thinking" ? 4 : state === "idle" ? 0.8 : 2;
      u.t.value += dt * speed;
      u.e.value += (energy[state] - u.e.value) * 0.05;
      u.warn.value = state === "error" ? 0.7 : 0;
      dots.rotation.y += dt * speed * 0.12;
      orb.rotation.y += (mx * 1.2 - orb.rotation.y) * 0.04;
      orb.rotation.x += (my - orb.rotation.x) * 0.04;
      orb.position.y = Math.sin(ms / 1400) * 0.07;
      renderer.render(scene, camera);
    }
    resize();
    if (calm) frame(0); else renderer.setAnimationLoop(frame);
    addEventListener("nova:state", onState);
    addEventListener("pointermove", onMove);
    return () => {
      removeEventListener("nova:state", onState);
      removeEventListener("pointermove", onMove);
      ro.disconnect();
      renderer.setAnimationLoop(null);
      orb.geometry.dispose(); orb.material.dispose(); geo.dispose(); (dots.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
      lenis?.destroy();
    };
  }, []);
  return <div ref={ref} className="orb" aria-hidden="true" />;
}
