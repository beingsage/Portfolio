"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Sky } from "three/examples/jsm/objects/Sky.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

interface LittlestTokyoModelProps {
  className?: string;
}

export default function LittlestTokyoModel({ className = "" }: LittlestTokyoModelProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [shouldMountScene, setShouldMountScene] = useState(
    () => typeof IntersectionObserver === "undefined"
  );
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Defer downloading the 3D model until the user scrolls near the footer
  useEffect(() => {
    if (shouldMountScene) return;
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountScene(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldMountScene]);

  useEffect(() => {
    if (!shouldMountScene) return;

    const host = canvasHostRef.current;
    if (!host) return;

    let isDisposed = false;
    let isInViewport = true;
    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let dracoLoader: DRACOLoader | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let visibilityObserver: IntersectionObserver | null = null;

    const timer = new THREE.Timer();
    timer.connect(document);

    const scene = new THREE.Scene();
    const initialWidth = host.clientWidth || 340;
    const initialHeight = host.clientHeight || 300;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => {
        if (!isDisposed) setHasError(true);
      });
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialWidth, initialHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "pan-y";
    host.appendChild(renderer.domElement);

    // Generate daylight environment lighting from Sky without rendering an opaque skybox
    const skyScene = new THREE.Scene();
    const sky = new Sky();
    sky.scale.setScalar(10000);
    const uniforms = sky.material.uniforms;
    uniforms["turbidity"].value = 0;
    uniforms["rayleigh"].value = 3;
    uniforms["mieDirectionalG"].value = 0.7;
    if (uniforms["cloudElevation"]) {
      uniforms["cloudElevation"].value = 1;
    }
    uniforms["sunPosition"].value.set(-0.8, 0.19, 0.56);
    skyScene.add(sky);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    envRT = pmremGenerator.fromScene(skyScene);
    scene.environment = envRT.texture;
    sky.geometry.dispose();
    (sky.material as THREE.Material).dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, initialWidth / initialHeight, 0.5, 100);
    const updateCameraDistance = (aspect: number) => {
      // Pull camera back slightly on narrower containers so the building and wires never clip
      const scaleFactor = aspect < 1.15 ? 1.15 / Math.max(aspect, 0.75) : 1;
      camera.position.set(6.1 * scaleFactor, 2.2 * scaleFactor, 8.8 * scaleFactor);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    };
    updateCameraDistance(initialWidth / initialHeight);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.65;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.58;
    controls.target.set(0, 0.15, 0);
    controls.update();

    let mixer: THREE.AnimationMixer | null = null;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      controls.autoRotate = false;
    }

    const renderFrame = () => {
      if (isDisposed || !isInViewport || !renderer || !controls) return;
      timer.update();
      const delta = Math.min(timer.getDelta(), 0.05);
      if (mixer && !prefersReducedMotion) {
        mixer.update(delta);
      }
      controls.update();
      renderer.render(scene, camera);
    };

    dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/gltf/");

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      "/models/LittlestTokyo.glb",
      (gltf) => {
        if (isDisposed) return;

        const model = gltf.scene;
        model.scale.set(0.01, 0.01, 0.01);

        // Center the diorama at the origin so OrbitControls pivots cleanly around it
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        model.position.sub(center);

        scene.add(model);

        if (gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);
          mixer.clipAction(gltf.animations[0]).play();
          if (prefersReducedMotion) {
            mixer.update(0.01);
          }
        }

        setIsLoaded(true);
        renderer?.render(scene, camera);
        renderer?.setAnimationLoop(renderFrame);
      },
      undefined,
      (error) => {
        if (isDisposed) return;
        console.error("Failed to load LittlestTokyo.glb:", error);
        setHasError(true);
      }
    );

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry || !renderer) return;
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        updateCameraDistance(w / h);
        renderer.setSize(w, h);
        renderer.render(scene, camera);
      });
      resizeObserver.observe(host);
    }

    if (typeof IntersectionObserver !== "undefined") {
      visibilityObserver = new IntersectionObserver(
        (entries) => {
          isInViewport = entries.some((entry) => entry.isIntersecting);
          if (isInViewport && renderer) {
            timer.update();
            renderer.render(scene, camera);
          }
        },
        { threshold: 0.01 }
      );
      visibilityObserver.observe(host);
    }

    return () => {
      isDisposed = true;
      timer.disconnect();
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      controls?.dispose();
      dracoLoader?.dispose();
      envRT?.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const mat of materials) {
            if (!mat) continue;
            for (const value of Object.values(mat)) {
              if (value && typeof value === "object" && "isTexture" in value) {
                (value as THREE.Texture).dispose();
              }
            }
            mat.dispose();
          }
        }
      });

      if (renderer) {
        renderer.setAnimationLoop(null);
        renderer.dispose();
        if (renderer.domElement.parentNode === host) {
          host.removeChild(renderer.domElement);
        }
      }
    };
  }, [shouldMountScene]);

  if (hasError) return null;

  return (
    <div
      ref={wrapperRef}
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
      aria-label="Interactive 3D Littlest Tokyo diorama"
    >
      <div
        ref={canvasHostRef}
        className="relative w-full h-full cursor-grab active:cursor-grabbing"
      />

      {!isLoaded && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded-full bg-white/50 backdrop-blur-sm border border-sky-200/70 px-3 py-1.5 text-[11px] font-medium text-sky-900/70 animate-pulse">
            Loading 3D world...
          </div>
        </div>
      )}
    </div>
  );
}
