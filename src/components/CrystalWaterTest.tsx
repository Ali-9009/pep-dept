"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ==========================================
   PRODUCT ASSETS
========================================== */

const PRODUCTS = {
  left: "/prod-pngs/bpc.png",
  center: "/prod-pngs/bpc.png",
  right: "/prod-pngs/bpc.png",
};

/* ==========================================
   WATER SETTINGS
========================================== */

const SETTINGS = {
  background: "#FCFAF6",

  waterWidth: 0.29,

  waterSpeed: 0.85,

  roughness: 0.018,

  transmission: 1,

  ior: 1.333,

  thickness: 0.52,

  reflectionIntensity: 0.85,

  exposure: 0.85,

  desktopSegments: 380,

  mobileSegments: 200,

  desktopRadialSegments: 32,

  mobileRadialSegments: 20,

  desktopDroplets: 28,

  mobileDroplets: 14,
};

/* ==========================================
   HDR STUDIO ENVIRONMENT
========================================== */

function createStudioEnvironment() {
  const width = 1024;
  const height = 512;

  const data = new Float32Array(width * height * 4);

  const panels = [
    {
      center: 0.025,
      width: 0.018,
      color: [5.5, 5.4, 5.2],
    },
    {
      center: 0.085,
      width: 0.006,
      color: [9, 8.9, 8.7],
    },
    {
      center: 0.145,
      width: 0.034,
      color: [2.4, 1.7, 0.95],
    },
    {
      center: 0.185,
      width: 0.009,
      color: [4.8, 3.5, 1.9],
    },
    {
      center: 0.245,
      width: 0.045,
      color: [3.5, 3.4, 3.3],
    },
    {
      center: 0.32,
      width: 0.006,
      color: [10, 9.9, 9.7],
    },
    {
      center: 0.365,
      width: 0.013,
      color: [2.8, 2.1, 1.25],
    },
    {
      center: 0.435,
      width: 0.035,
      color: [5, 4.9, 4.7],
    },
    {
      center: 0.49,
      width: 0.005,
      color: [12, 11.8, 11.5],
    },
    {
      center: 0.545,
      width: 0.025,
      color: [3.2, 2.4, 1.4],
    },
    {
      center: 0.61,
      width: 0.04,
      color: [4.5, 4.4, 4.2],
    },
    {
      center: 0.68,
      width: 0.008,
      color: [9, 8.8, 8.5],
    },
    {
      center: 0.735,
      width: 0.022,
      color: [3.1, 2.15, 1.15],
    },
    {
      center: 0.805,
      width: 0.055,
      color: [3.5, 3.45, 3.35],
    },
    {
      center: 0.875,
      width: 0.006,
      color: [11, 10.8, 10.5],
    },
    {
      center: 0.925,
      width: 0.018,
      color: [2.8, 1.95, 1.05],
    },
    {
      center: 0.975,
      width: 0.009,
      color: [6, 5.9, 5.7],
    },
  ];

  /* Precalculate horizontal light distribution */

  const horizontal = new Float32Array(width * 3);

  for (let x = 0; x < width; x++) {
    const u = x / width;

    let r = 0.12;
    let g = 0.115;
    let b = 0.105;

    for (const panel of panels) {
      const distance = Math.abs(u - panel.center);

      const wrappedDistance = Math.min(distance, 1 - distance);

      const intensity = Math.exp(
        -(wrappedDistance * wrappedDistance) / (2 * panel.width * panel.width)
      );

      r += panel.color[0]! * intensity;
      g += panel.color[1]! * intensity;
      b += panel.color[2]! * intensity;
    }

    /* Studio contrast strips */

    const contrast =
      1 -
      Math.exp(-Math.pow((u - 0.11) / 0.009, 2)) * 0.8 -
      Math.exp(-Math.pow((u - 0.285) / 0.012, 2)) * 0.9 -
      Math.exp(-Math.pow((u - 0.405) / 0.008, 2)) * 0.85 -
      Math.exp(-Math.pow((u - 0.575) / 0.012, 2)) * 0.85 -
      Math.exp(-Math.pow((u - 0.705) / 0.009, 2)) * 0.8 -
      Math.exp(-Math.pow((u - 0.85) / 0.012, 2)) * 0.9;

    horizontal[x * 3] = r * contrast;
    horizontal[x * 3 + 1] = g * contrast;
    horizontal[x * 3 + 2] = b * contrast;
  }

  for (let y = 0; y < height; y++) {
    const v = y / height;

    const verticalLight = 0.4 + Math.sin(v * Math.PI) * 0.6;

    const horizontalSoftbox =
      Math.exp(-Math.pow((v - 0.33) / 0.025, 2)) * 1.8 +
      Math.exp(-Math.pow((v - 0.72) / 0.018, 2)) * 1.2;

    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4;

      data[index] = horizontal[x * 3]! * verticalLight + horizontalSoftbox;

      data[index + 1] =
        horizontal[x * 3 + 1]! * verticalLight + horizontalSoftbox * 0.98;

      data[index + 2] =
        horizontal[x * 3 + 2]! * verticalLight + horizontalSoftbox * 0.95;

      data[index + 3] = 1;
    }
  }

  const texture = new THREE.DataTexture(
    data,
    width,
    height,
    THREE.RGBAFormat,
    THREE.FloatType
  );

  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.LinearSRGBColorSpace;
  texture.needsUpdate = true;

  return texture;
}

/* ==========================================
   CONTINUOUS WATER PATH
========================================== */

function createWaterPath() {
  return new THREE.CatmullRomCurve3(
    [
      /* Water entering from above */

      new THREE.Vector3(3.15, 6.2, -0.5),

      new THREE.Vector3(2.85, 4.75, -0.55),

      new THREE.Vector3(2.1, 4.05, -0.7),

      new THREE.Vector3(0.8, 3.5, -0.8),

      new THREE.Vector3(-0.85, 3.08, -0.9),

      new THREE.Vector3(-2.15, 2.6, -0.8),

      /* Left curve behind products */

      new THREE.Vector3(-3.05, 1.85, -0.65),

      new THREE.Vector3(-3.32, 1.08, -0.5),

      new THREE.Vector3(-3.05, 0.45, -0.6),

      new THREE.Vector3(-2.15, 0.05, -0.9),

      /* Behind products */

      new THREE.Vector3(-0.45, -0.12, -1.15),

      new THREE.Vector3(1.15, 0.08, -1.05),

      new THREE.Vector3(2.5, 0.02, -0.7),

      /* Right curve */

      new THREE.Vector3(3.15, -0.25, -0.18),

      new THREE.Vector3(3.4, -0.7, 0.35),

      new THREE.Vector3(3.22, -1.15, 0.8),

      /* Front liquid */

      new THREE.Vector3(2.45, -1.65, 1),

      new THREE.Vector3(1.2, -2.03, 1.15),

      new THREE.Vector3(-0.25, -2.38, 1.05),

      new THREE.Vector3(-1.65, -2.85, 0.85),

      new THREE.Vector3(-2.55, -3.5, 0.5),

      /* Exit below */

      new THREE.Vector3(-2.9, -4.65, 0.1),

      new THREE.Vector3(-2.35, -6.2, -0.6),
    ],
    false,
    "catmullrom",
    0.5
  );
}

/* ==========================================
   WATER GEOMETRY
========================================== */

function createWaterGeometry(
  curve: THREE.CatmullRomCurve3,
  segments: number,
  radialSegments: number
) {
  const geometry = new THREE.BufferGeometry();

  const vertexCount = (segments + 1) * (radialSegments + 1);

  const positions = new Float32Array(vertexCount * 3);

  const indices: number[] = [];

  /* Geometry Surface */

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * (radialSegments + 1) + j;

      const b = (i + 1) * (radialSegments + 1) + j;

      const c = (i + 1) * (radialSegments + 1) + j + 1;

      const d = i * (radialSegments + 1) + j + 1;

      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const positionAttribute = new THREE.BufferAttribute(positions, 3);

  positionAttribute.setUsage(THREE.DynamicDrawUsage);

  geometry.setAttribute("position", positionAttribute);
  geometry.setIndex(indices);

  const frames = curve.computeFrenetFrames(segments, false);

  const points = curve.getSpacedPoints(segments);

  const firstNormal = new THREE.Vector3();

  const lastNormal = new THREE.Vector3();

  /* Precalculated Angles */

  const angles = Array.from({ length: radialSegments + 1 }, (_, index) => {
    const angle = (index / radialSegments) * Math.PI * 2;

    return {
      angle,
      cos: Math.cos(angle),
      sin: Math.sin(angle),
    };
  });

  /* ==========================================
     LIQUID SURFACE ANIMATION
  ========================================== */

  const update = (time: number) => {
    let offset = 0;

    for (let i = 0; i <= segments; i++) {
      const u = i / segments;

      const point = points[i]!;
      const normal = frames.normals[i]!;
      const binormal = frames.binormals[i]!;

      const flow = time * SETTINGS.waterSpeed;

      /* Natural Stream Width */

      const thickness =
        SETTINGS.waterWidth *
        (1 +
          Math.sin(u * 17 - flow * 0.85) * 0.095 +
          Math.sin(u * 37 - flow * 1.5) * 0.055 +
          Math.sin(u * 68 - flow * 2.1) * 0.025 +
          Math.sin(u * 112 - flow * 3.4) * 0.012);

      /* Broad Water Movement */

      const waveX =
        Math.sin(u * 25 - flow * 1.2) * 0.025 +
        Math.sin(u * 51 - flow * 1.8) * 0.012 +
        Math.sin(u * 97 - flow * 3.2) * 0.004;

      const waveY =
        Math.cos(u * 23 - flow * 1.1) * 0.022 +
        Math.sin(u * 59 - flow * 2.1) * 0.01 +
        Math.cos(u * 109 - flow * 3.5) * 0.005;

      /* Variable Liquid Flattening */

      const flatten =
        0.73 +
        Math.sin(u * 16 - flow * 0.65) * 0.08 +
        Math.cos(u * 33 - flow * 1.15) * 0.035;

      const twist =
        Math.sin(u * 14 - flow * 0.6) * 0.38 +
        Math.cos(u * 28 - flow * 1.1) * 0.12;

      const twistCos = Math.cos(twist);
      const twistSin = Math.sin(twist);

      for (let j = 0; j <= radialSegments; j++) {
        const { angle, cos, sin } = angles[j]!;

        /* Organic Liquid Surface */

        const ripple =
          1 +
          Math.sin(angle * 2 + u * 31 - flow * 1.4) * 0.055 +
          Math.sin(angle * 3 + u * 48 - flow * 2.1) * 0.048 +
          Math.cos(angle * 4 - u * 63 + flow * 2.5) * 0.027 +
          Math.sin(angle * 5 + u * 92 - flow * 3.4) * 0.018 +
          Math.cos(angle * 7 - u * 128 + flow * 4.1) * 0.009;

        /* Flowing Surface Ridges */

        const ridge =
          Math.pow(Math.max(0, Math.sin(angle * 3 + u * 56 - flow * 2.6)), 5) *
          0.035;

        const radius = thickness * (ripple + ridge);

        const localX = cos * radius;

        const localY = sin * radius * flatten;

        const nx = localX * twistCos - localY * twistSin + waveX;

        const ny = localX * twistSin + localY * twistCos + waveY;

        positions[offset++] = point.x + normal.x * nx + binormal.x * ny;

        positions[offset++] = point.y + normal.y * nx + binormal.y * ny;

        positions[offset++] = point.z + normal.z * nx + binormal.z * ny;
      }
    }

    positionAttribute.needsUpdate = true;

    geometry.computeVertexNormals();

    /* Smooth Surface Seam */

    const normals = geometry.getAttribute("normal");

    for (let i = 0; i <= segments; i++) {
      const first = i * (radialSegments + 1);

      const last = first + radialSegments;

      firstNormal.fromBufferAttribute(normals, first);

      lastNormal.fromBufferAttribute(normals, last);

      firstNormal.add(lastNormal).normalize();

      normals.setXYZ(first, firstNormal.x, firstNormal.y, firstNormal.z);

      normals.setXYZ(last, firstNormal.x, firstNormal.y, firstNormal.z);
    }

    normals.needsUpdate = true;
  };

  update(0);

  geometry.computeBoundingSphere();

  return {
    geometry,
    update,
    frames,
  };
}

/* ==========================================
   CRYSTAL WATER COMPONENT
========================================== */

export default function CrystalWaterTest() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const isMobile = window.innerWidth < 768;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let disposed = false;

    let animationFrame = 0;

    let isVisible = true;

    /* ==========================================
       RENDERER
    ========================================== */

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2)
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure = SETTINGS.exposure;

    renderer.setClearColor(SETTINGS.background, 1);

    renderer.domElement.style.display = "block";

    renderer.domElement.style.width = "100%";

    renderer.domElement.style.height = "100%";

    renderer.domElement.style.pointerEvents = "none";

    container.appendChild(renderer.domElement);

    /* ==========================================
       SCENE
    ========================================== */

    const scene = new THREE.Scene();

    // Completely solid background. No gradient.

    scene.background = new THREE.Color(SETTINGS.background);

    /* ==========================================
       CAMERA
    ========================================== */

    const camera = new THREE.PerspectiveCamera(21, 740 / 860, 0.1, 100);

    camera.position.set(0, 0, 24);

    camera.lookAt(0, 0, 0);

    /* ==========================================
       HDR REFLECTION ENVIRONMENT
    ========================================== */

    const environment = createStudioEnvironment();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);

    pmremGenerator.compileEquirectangularShader();

    const environmentTarget = pmremGenerator.fromEquirectangular(environment);

    scene.environment = environmentTarget.texture;

    pmremGenerator.dispose();

    /* ==========================================
       STUDIO LIGHTING
    ========================================== */

    const ambient = new THREE.AmbientLight(0xfffaf2, 0.2);

    scene.add(ambient);

    /* Main White Softbox */

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.5);

    keyLight.position.set(-4, 7, 5);

    scene.add(keyLight);

    /* Champagne Rim */

    const rimLight = new THREE.DirectionalLight(0xffd594, 2.5);

    rimLight.position.set(5, 3, -4);

    scene.add(rimLight);

    /* Silver Reflection */

    const fillLight = new THREE.DirectionalLight(0xfffdf9, 1.5);

    fillLight.position.set(3, -2, 4);

    scene.add(fillLight);

    /* Top Crystal Light */

    const topLight = new THREE.DirectionalLight(0xffffff, 2.2);

    topLight.position.set(0, 8, -2);

    scene.add(topLight);

    /* Warm Lower Reflection */

    const bottomLight = new THREE.DirectionalLight(0xffdfad, 1.4);

    bottomLight.position.set(-3, -5, 2);

    scene.add(bottomLight);

    /* ==========================================
       PRODUCT IMAGES
    ========================================== */

    const loader = new THREE.TextureLoader();

    const productMeshes: THREE.Mesh<
      THREE.PlaneGeometry,
      THREE.MeshBasicMaterial
    >[] = [];

    const productTextures: THREE.Texture[] = [];

    function addProduct(
      src: string,
      x: number,
      y: number,
      z: number,
      width: number,
      height: number,
      rotation: number
    ) {
      const geometry = new THREE.PlaneGeometry(1, 1);

      const material = new THREE.MeshBasicMaterial({
        transparent: false,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        toneMapped: false,
      });

      const mesh = new THREE.Mesh(geometry, material);

      mesh.position.set(x, y, z);

      mesh.rotation.z = THREE.MathUtils.degToRad(rotation);

      mesh.scale.set(width, height, 1);

      mesh.visible = false;

      scene.add(mesh);

      productMeshes.push(mesh);

      const texture = loader.load(
        src,
        (loadedTexture) => {
          if (disposed) return;

          const image = loadedTexture.image as HTMLImageElement;

          const imageRatio = image.width / image.height;

          const targetRatio = width / height;

          if (imageRatio > targetRatio) {
            mesh.scale.set(width, width / imageRatio, 1);
          } else {
            mesh.scale.set(height * imageRatio, height, 1);
          }

          material.map = loadedTexture;

          material.needsUpdate = true;

          mesh.visible = true;

          renderer.render(scene, camera);
        },
        undefined,
        () => {
          console.warn(`Unable to load product image: ${src}`);
        }
      );

      texture.colorSpace = THREE.SRGBColorSpace;

      texture.anisotropy = Math.min(
        renderer.capabilities.getMaxAnisotropy(),
        8
      );

      productTextures.push(texture);
    }

    /* Left Vial */

    addProduct(PRODUCTS.left, -2.02, -0.05, 0, 2.25, 4.35, 10);

    /* Right Vial */

    addProduct(PRODUCTS.right, 2.02, -0.05, 0, 2.25, 4.35, -10);

    /* Center Vial */

    addProduct(PRODUCTS.center, 0, 0, 0.15, 2.5, 4.9, 0);

    /* ==========================================
       CRYSTAL WATER MATERIAL
    ========================================== */

 const waterMaterial = new THREE.MeshPhysicalMaterial({
   color: new THREE.Color("#F4D6A2"),

   transmission: 0.97,

   transparent: false,

   opacity: 1,

   roughness: 0.012,

   metalness: 0,

   ior: 1.333,

   thickness: 0.65,

   attenuationColor: new THREE.Color("#E8B969"),

   attenuationDistance: 1.8,

   specularIntensity: 1,

   specularColor: new THREE.Color("#F8D8A0"),

   envMapIntensity: 0.85,

   clearcoat: 0.25,

   clearcoatRoughness: 0.015,

   side: THREE.FrontSide,

   depthWrite: true,

   depthTest: true,
 });

    /* ==========================================
       WATER MESH
    ========================================== */

    const curve = createWaterPath();

    const segments = isMobile
      ? SETTINGS.mobileSegments
      : SETTINGS.desktopSegments;

    const radialSegments = isMobile
      ? SETTINGS.mobileRadialSegments
      : SETTINGS.desktopRadialSegments;

    const water = createWaterGeometry(curve, segments, radialSegments);

    const waterMesh = new THREE.Mesh(water.geometry, waterMaterial);

    waterMesh.frustumCulled = false;

    scene.add(waterMesh);

    /* ==========================================
       CRYSTAL WATER DROPLETS
    ========================================== */

    const dropletGeometry = new THREE.SphereGeometry(
      1,
      isMobile ? 10 : 18,
      isMobile ? 8 : 14
    );

    const dropletMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#FFFFFF"),

      transmission: 1,

      roughness: 0.012,

      metalness: 0,

      ior: 1.333,

      thickness: 0.08,

      attenuationColor: new THREE.Color("#FFF4DE"),

      attenuationDistance: 5,

      specularIntensity: 1,

      envMapIntensity: 1.35,

      clearcoat: 0.15,

      clearcoatRoughness: 0.015,
    });

    const dropletCount = isMobile
      ? SETTINGS.mobileDroplets
      : SETTINGS.desktopDroplets;

    const dropletMesh = new THREE.InstancedMesh(
      dropletGeometry,
      dropletMaterial,
      dropletCount
    );

    dropletMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    dropletMesh.frustumCulled = false;

    scene.add(dropletMesh);

    const droplets = Array.from({ length: dropletCount }, (_, index) => ({
      size: 0.012 + Math.random() ** 2 * 0.045,

      offset: index / dropletCount + Math.random() * 0.025,

      speed: 0.035 + Math.random() * 0.022,

      distance: 0.25 + Math.random() * 0.23,

      phase: Math.random() * Math.PI * 2,

      stretch: 1 + Math.random() * 0.55,
    }));

    /* ==========================================
       DROPLET POSITIONING
    ========================================== */

    const dummy = new THREE.Object3D();

    const dropletPoint = new THREE.Vector3();

    const direction = new THREE.Vector3();

    const up = new THREE.Vector3(0, 1, 0);

    function updateDroplets(time: number) {
      droplets.forEach((droplet, index) => {
        const progress = (droplet.offset + time * droplet.speed) % 1;

        curve.getPointAt(progress, dropletPoint);

        curve.getTangentAt(progress, direction);

        const frameIndex = Math.min(segments, Math.floor(progress * segments));

        const normal = water.frames.normals[frameIndex]!;

        const binormal = water.frames.binormals[frameIndex]!;

        const angle = droplet.phase + Math.sin(time * 0.7 + index) * 0.18;

        const distance =
          droplet.distance + Math.sin(time * 1.2 + droplet.phase) * 0.035;

        const nx = Math.cos(angle) * distance;

        const ny = Math.sin(angle) * distance;

        dummy.position.set(
          dropletPoint.x + normal.x * nx + binormal.x * ny,

          dropletPoint.y + normal.y * nx + binormal.y * ny,

          dropletPoint.z + normal.z * nx + binormal.z * ny
        );

        const pulse = 1 + Math.sin(time * 1.8 + droplet.phase) * 0.08;

        const size = droplet.size * pulse;

        dummy.scale.set(size, size * droplet.stretch, size);

        dummy.quaternion.setFromUnitVectors(up, direction);

        dummy.updateMatrix();

        dropletMesh.setMatrixAt(index, dummy.matrix);
      });

      dropletMesh.instanceMatrix.needsUpdate = true;
    }

    updateDroplets(0);

    /* ==========================================
       RESPONSIVE RENDERING
    ========================================== */

    const resize = () => {
      const width = container.clientWidth;

      const height = container.clientHeight;

      if (!width || !height || disposed) return;

      camera.aspect = width / height;

      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);

      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(container);

    resize();

    /* ==========================================
       WATER ANIMATION
    ========================================== */

    let elapsed = 0;

    let lastFrame = 0;

    const frameInterval = 1000 / (isMobile ? 30 : 60);

    const animate = (timestamp: number) => {
      if (disposed) return;

      animationFrame = window.requestAnimationFrame(animate);

      if (!isVisible || document.hidden) {
        lastFrame = timestamp;
        return;
      }

      const frameDifference = timestamp - lastFrame;

      if (frameDifference < frameInterval - 1) return;

      const delta = Math.min(frameDifference / 1000, 0.05);

      lastFrame = timestamp;

      elapsed += delta;

      const time = elapsed;

      /* Liquid Surface */

      water.update(time);

      /* Crystal Reflections */

      scene.environmentRotation.y = Math.sin(time * 0.32) * 0.16;

      scene.environmentRotation.x = Math.cos(time * 0.24) * 0.055;

      /* White Highlight */

      keyLight.position.x = -4 + Math.sin(time * 0.55) * 2;

      keyLight.position.y = 7 + Math.cos(time * 0.4) * 0.8;

      /* Champagne Edge Reflection */

      rimLight.position.x = 5 + Math.sin(time * 0.42) * 1.5;

      rimLight.position.y = 3 + Math.cos(time * 0.5) * 1.2;

      /* Silver Highlights */

      fillLight.position.y = -2 + Math.sin(time * 0.6) * 1.5;

      /* Moving Top Light */

      topLight.position.x = Math.sin(time * 0.45) * 3;

      /* Lower Reflection */

      bottomLight.position.x = -3 + Math.cos(time * 0.35) * 1.8;

      /* Fine Gloss Variation */

      waterMaterial.roughness =
        SETTINGS.roughness + Math.sin(time * 0.65) * 0.004;

      /* Water Spray */

      updateDroplets(time);

      /* Render */

      renderer.render(scene, camera);
    };

    /* ==========================================
       VISIBILITY OPTIMIZATION
    ========================================== */

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? false;
      },
      {
        threshold: 0.01,
      }
    );

    visibilityObserver.observe(container);

    if (!reducedMotion) {
      animationFrame = window.requestAnimationFrame(animate);
    } else {
      renderer.render(scene, camera);
    }

    /* ==========================================
       CLEANUP
    ========================================== */

    return () => {
      disposed = true;

      window.cancelAnimationFrame(animationFrame);

      resizeObserver.disconnect();

      visibilityObserver.disconnect();

      water.geometry.dispose();

      waterMaterial.dispose();

      dropletMesh.dispose();

      dropletGeometry.dispose();

      dropletMaterial.dispose();

      productMeshes.forEach((mesh) => {
        mesh.geometry.dispose();
        mesh.material.dispose();
      });

      productTextures.forEach((texture) => {
        texture.dispose();
      });

      environment.dispose();

      environmentTarget.dispose();

      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden"
      style={{
        backgroundColor: SETTINGS.background,
      }}
    >
      <div
        ref={containerRef}
        role="img"
        aria-label="Pep Dept. research vials surrounded by flowing crystal-clear water"
        className="relative aspect-[740/860] w-full max-w-[740px] touch-pan-y select-none"
      />
    </section>
  );
}
