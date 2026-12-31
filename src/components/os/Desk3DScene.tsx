"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Language } from "@/types/portfolio";
import { asset } from "@/lib/assetPath";

interface Desk3DSceneProps {
  lang: Language;
  isZooming: boolean;
  onClickDevice: () => void;
  onClickTape: () => void;
  onHoverObject: (label: string | null) => void;
}

function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#3E2C1E";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 180; i++) {
    const y = Math.random() * 512;
    const h = 1 + Math.random() * 3;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(22, 14, 8, 0.28)" : "rgba(92, 65, 44, 0.16)";
    ctx.fillRect(0, y, 512, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

function createMugTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#F2EDE3";
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = "#2447E5";
  ctx.fillRect(0, 26, 512, 8);

  ctx.fillStyle = "#151817";
  ctx.font = "bold 48px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("STARLING", 256, 138);

  ctx.fillStyle = "#565C58";
  ctx.font = "600 17px monospace";
  ctx.fillText("HMTC · SURABAYA", 256, 172);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDesktopScreenTexture(lang: Language): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 800;
  const ctx = canvas.getContext("2d")!;

  // Calm Editorial Workspace Preview (#F3F4F2)
  ctx.fillStyle = "#F3F4F2";
  ctx.fillRect(0, 0, 1280, 800);

  // Left Sidebar
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, 280, 800);
  ctx.fillStyle = "#DFE3E0";
  ctx.fillRect(280, 0, 1, 800);

  ctx.fillStyle = "#2447E5";
  ctx.font = "italic bold 28px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("ZR", 36, 58);

  ctx.fillStyle = "#151817";
  ctx.font = "600 18px sans-serif";
  ctx.fillText("Ziyad Raziq", 36, 98);
  ctx.fillStyle = "#565C58";
  ctx.font = "500 14px monospace";
  ctx.fillText("RPL ITS · Surabaya", 36, 122);

  const navItems =
    lang === "id"
      ? ["01  Ringkasan", "02  Proyek (12)", "03  Kepemimpinan", "04  Sertifikat", "05  Galeri", "06  Kontak"]
      : ["01  Overview", "02  Projects (12)", "03  Leadership", "04  Credentials", "05  Gallery", "06  Contact"];

  navItems.forEach((item, idx) => {
    if (idx === 0) {
      ctx.fillStyle = "#2447E5";
      ctx.beginPath();
      ctx.roundRect(24, 170, 232, 44, 8);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
    } else {
      ctx.fillStyle = "#565C58";
    }
    ctx.font = "500 16px monospace";
    ctx.fillText(item, 40, 198 + idx * 54);
  });

  // Main Editorial Content Preview
  ctx.fillStyle = "#2447E5";
  ctx.font = "600 15px monospace";
  ctx.fillText("PORTFOLIO · 2026", 340, 110);

  ctx.fillStyle = "#151817";
  ctx.font = "600 58px Georgia, serif";
  ctx.fillText("Ziyad Raziq Lahitidra Afey", 340, 185);

  ctx.fillStyle = "#565C58";
  ctx.font = "400 22px sans-serif";
  ctx.fillText(
    lang === "id"
      ? "Mahasiswa Rekayasa Perangkat Lunak ITS · CEO Flexoo · Kabiro R&D EDD HMTC"
      : "Software Engineering ITS · CEO Flexoo · Head of R&D Bureau EDD HMTC",
    340,
    235
  );

  // Clean divider
  ctx.fillStyle = "#C7CBC4";
  ctx.fillRect(340, 275, 860, 1);

  // 3 Clean Pillar Blocks
  const pillars = ["01 Leadership", "02 Business", "03 Engineering"];
  pillars.forEach((p, i) => {
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#DFE3E0";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(340 + i * 295, 315, 270, 170, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#151817";
    ctx.font = "600 22px Georgia, serif";
    ctx.fillText(p, 364 + i * 295, 375);
  });

  // Calm Enter Prompt
  ctx.fillStyle = "#2447E5";
  ctx.beginPath();
  ctx.roundRect(340, 540, 280, 54, 10);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "600 18px monospace";
  ctx.fillText(lang === "id" ? "Buka Portofolio →" : "Open Portfolio →", 374, 573);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPhoneScreenTexture(lang: Language): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 1100;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#F3F4F2";
  ctx.fillRect(0, 0, 600, 1100);

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, 600, 96);
  ctx.fillStyle = "#DFE3E0";
  ctx.fillRect(0, 96, 600, 1);

  ctx.fillStyle = "#2447E5";
  ctx.font = "italic bold 34px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("ZR", 36, 62);

  ctx.fillStyle = "#151817";
  ctx.font = "600 46px Georgia, serif";
  ctx.fillText("Ziyad Raziq", 36, 210);

  ctx.fillStyle = "#565C58";
  ctx.font = "400 24px sans-serif";
  ctx.fillText("RPL ITS · Flexoo · HMTC", 36, 260);

  ctx.fillStyle = "#2447E5";
  ctx.beginPath();
  ctx.roundRect(36, 330, 528, 76, 14);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "600 24px monospace";
  ctx.textAlign = "center";
  ctx.fillText(lang === "id" ? "Ketuk untuk Masuk →" : "Tap to Enter →", 300, 376);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Desk3DScene({
  lang,
  isZooming,
  onClickDevice,
  onClickTape,
  onHoverObject,
}: Desk3DSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const isZoomingRef = useRef(isZooming);
  isZoomingRef.current = isZooming;

  const callbacksRef = useRef({ onClickDevice, onClickTape, onHoverObject });
  callbacksRef.current = { onClickDevice, onClickTape, onHoverObject };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    const isPhoneViewport = width < 768;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0B0E17");

    const camera = new THREE.PerspectiveCamera(
      isPhoneViewport ? 46 : 38,
      width / height,
      0.1,
      50
    );
    const getCamPos = (w: number, h: number) => {
      const aspect = w / h;
      if (aspect < 1) {
        return new THREE.Vector3(0, 2.15 + (1 - aspect) * 0.4, 4.9 + (1 - aspect) * 4.5);
      }
      return new THREE.Vector3(0, 2.05, 4.75);
    };
    let baseCamPos = getCamPos(width, height);
    const baseLookAt = new THREE.Vector3(0, 0.68, -0.2);
    camera.position.copy(baseCamPos);
    camera.lookAt(baseLookAt);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Subtle Starry Night Sky outside window (no cartoonish shooting-star boxes)
    const starCount = 900;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 20;
      starPositions[i * 3 + 1] = Math.random() * 10;
      starPositions[i * 3 + 2] = -3.8 - Math.random() * 9;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        color: "#E2E8F0",
        size: 0.036,
        transparent: true,
        opacity: 0.85,
      })
    );
    scene.add(stars);

    // Soft Moon outside window
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 24, 24),
      new THREE.MeshBasicMaterial({ color: "#F6E7C8" })
    );
    moon.position.set(1.55, 2.45, -6.8);
    scene.add(moon);

    // Natural Warm Room Lighting
    scene.add(new THREE.AmbientLight("#FCEBD7", 0.52));

    const coolMoonLight = new THREE.DirectionalLight("#93A8FF", 0.35);
    coolMoonLight.position.set(2, 4, -4);
    scene.add(coolMoonLight);

    const lampSpot = new THREE.SpotLight("#FFBA75", 18, 11, Math.PI / 3.1, 0.6, 1.4);
    lampSpot.position.set(-2.05, 2.15, 0.25);
    lampSpot.target.position.set(-0.2, 0, 0.2);
    lampSpot.castShadow = true;
    lampSpot.shadow.mapSize.set(1024, 1024);
    lampSpot.shadow.bias = -0.0005;
    scene.add(lampSpot);
    scene.add(lampSpot.target);

    // Bedroom Wall + Framed Window + Curtains
    const wallMat = new THREE.MeshStandardMaterial({ color: "#191613", roughness: 0.94 });
    const wallZ = -1.95;

    const wallBottom = new THREE.Mesh(new THREE.BoxGeometry(18, 2.55, 0.14), wallMat);
    wallBottom.position.set(0, -0.725, wallZ);
    wallBottom.receiveShadow = true;
    const wallTop = new THREE.Mesh(new THREE.BoxGeometry(18, 4.0, 0.14), wallMat);
    wallTop.position.set(0, 5.3, wallZ);
    const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(6.6, 2.75, 0.14), wallMat);
    wallLeft.position.set(-5.7, 1.925, wallZ);
    const wallRight = new THREE.Mesh(new THREE.BoxGeometry(6.6, 2.75, 0.14), wallMat);
    wallRight.position.set(5.7, 1.925, wallZ);
    scene.add(wallBottom, wallTop, wallLeft, wallRight);

    const frameMat = new THREE.MeshStandardMaterial({ color: "#322419", roughness: 0.7 });
    const winSill = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.09, 0.22), frameMat);
    winSill.position.set(0, 0.55, wallZ + 0.04);
    const winTop = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.09, 0.16), frameMat);
    winTop.position.set(0, 3.3, wallZ + 0.02);
    const winL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.75, 0.16), frameMat);
    winL.position.set(-2.4, 1.925, wallZ + 0.02);
    const winR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.75, 0.16), frameMat);
    winR.position.set(2.4, 1.925, wallZ + 0.02);
    const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.75, 0.08), frameMat);
    mullionV.position.set(0, 1.925, wallZ + 0.01);
    const mullionH = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.04, 0.08), frameMat);
    mullionH.position.set(0, 1.95, wallZ + 0.01);
    scene.add(winSill, winTop, winL, winR, mullionV, mullionH);

    // Brass Rod + Pleated Curtains
    const rodMat = new THREE.MeshStandardMaterial({ color: "#B8955A", roughness: 0.35, metalness: 0.75 });
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 5.7, 16), rodMat);
    rod.rotation.z = Math.PI / 2;
    rod.position.set(0, 3.46, wallZ + 0.16);
    scene.add(rod);

    const curtainMat = new THREE.MeshStandardMaterial({ color: "#36302A", roughness: 0.9 });
    [-1, 1].forEach((side) => {
      for (let f = 0; f < 5; f++) {
        const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.095, 3.1, 12), curtainMat);
        fold.position.set(side * (2.64 - f * 0.12), 1.92, wallZ + 0.16);
        scene.add(fold);
      }
    });

    // Walnut Desk (Top at Y = 0)
    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(7.6, 0.16, 3.3),
      new THREE.MeshStandardMaterial({ map: createWoodTexture(), roughness: 0.72 })
    );
    desk.position.set(0, -0.08, 0.15);
    desk.receiveShadow = true;
    scene.add(desk);

    // Matte Felt Deskmat
    const deskmat = new THREE.Mesh(
      new THREE.BoxGeometry(3.35, 0.016, 1.5),
      new THREE.MeshStandardMaterial({ color: "#1C1E22", roughness: 0.95 })
    );
    deskmat.position.set(0.08, 0.008, 0.32);
    deskmat.receiveShadow = true;
    scene.add(deskmat);

    const interactiveMeshes: {
      mesh: THREE.Object3D;
      tag: "device" | "tape" | "lamp" | "mug" | "hidden_minimal";
    }[] = [];

    // Center hero device: 3D phone on mobile, MacBook on desktop
    if (isPhoneViewport) {
      const standGroup = new THREE.Group();
      standGroup.position.set(0, 0.016, 0.22);

      const standMat = new THREE.MeshStandardMaterial({ color: "#C8CCD2", roughness: 0.3, metalness: 0.8 });
      const sBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.03, 0.54), standMat);
      sBase.position.y = 0.015;
      sBase.castShadow = true;
      standGroup.add(sBase);

      const sNeck = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.44, 0.045), standMat);
      sNeck.position.set(0, 0.23, -0.14);
      sNeck.rotation.x = 0.24;
      standGroup.add(sNeck);

      const phone = new THREE.Group();
      phone.position.set(0, 0.62, 0.02);
      phone.rotation.x = -0.18;

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.66, 1.24, 0.04),
        new THREE.MeshStandardMaterial({ color: "#1D1F24", roughness: 0.25, metalness: 0.75 })
      );
      body.castShadow = true;
      phone.add(body);

      const pTex = createPhoneScreenTexture(lang);
      const pScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.6, 1.16),
        new THREE.MeshStandardMaterial({
          map: pTex,
          emissiveMap: pTex,
          emissive: new THREE.Color("#FFFFFF"),
          emissiveIntensity: 0.6,
          roughness: 0.25,
        })
      );
      pScreen.position.z = 0.022;
      phone.add(pScreen);
      standGroup.add(phone);

      scene.add(standGroup);
      interactiveMeshes.push({ mesh: standGroup, tag: "device" });
    } else {
      const laptopGroup = new THREE.Group();
      laptopGroup.position.set(-0.05, 0.016, 0.18);

      const alumMat = new THREE.MeshStandardMaterial({
        color: "#C9CDD3",
        roughness: 0.3,
        metalness: 0.82,
      });

      const base = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.036, 1.16), alumMat);
      base.position.y = 0.018;
      base.castShadow = true;
      base.receiveShadow = true;
      laptopGroup.add(base);

      const kbWell = new THREE.Mesh(
        new THREE.BoxGeometry(1.42, 0.006, 0.54),
        new THREE.MeshStandardMaterial({ color: "#15161A", roughness: 0.75 })
      );
      kbWell.position.set(0, 0.038, -0.14);
      laptopGroup.add(kbWell);

      const trackpad = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.004, 0.35),
        new THREE.MeshStandardMaterial({ color: "#B4B8BF", roughness: 0.3, metalness: 0.65 })
      );
      trackpad.position.set(0, 0.038, 0.32);
      laptopGroup.add(trackpad);

      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 0.036, -0.56);
      lidPivot.rotation.x = -0.22;

      const lidBack = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.1, 0.026), alumMat);
      lidBack.position.set(0, 0.55, -0.013);
      lidBack.castShadow = true;
      lidPivot.add(lidBack);

      const bezel = new THREE.Mesh(
        new THREE.BoxGeometry(1.7, 1.06, 0.008),
        new THREE.MeshStandardMaterial({ color: "#101114", roughness: 0.3 })
      );
      bezel.position.set(0, 0.55, 0.002);
      lidPivot.add(bezel);

      const dTex = createDesktopScreenTexture(lang);
      const dScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(1.62, 0.99),
        new THREE.MeshStandardMaterial({
          map: dTex,
          emissiveMap: dTex,
          emissive: new THREE.Color("#FFFFFF"),
          emissiveIntensity: 0.58,
          roughness: 0.25,
        })
      );
      dScreen.position.set(0, 0.55, 0.007);
      lidPivot.add(dScreen);

      laptopGroup.add(lidPivot);
      scene.add(laptopGroup);
      interactiveMeshes.push({ mesh: laptopGroup, tag: "device" });
    }

    // Framed photo of Ziyad on desk
    const texLoader = new THREE.TextureLoader();
    const photoTex = texLoader.load(asset("/images/profile/about-editorial.jpg"));
    photoTex.colorSpace = THREE.SRGBColorSpace;

    const photoFrameGroup = new THREE.Group();
    photoFrameGroup.position.set(-1.58, 0, -0.38);
    photoFrameGroup.rotation.y = 0.35;

    const woodFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.68, 0.04),
      new THREE.MeshStandardMaterial({ color: "#3A281C", roughness: 0.65 })
    );
    woodFrame.position.y = 0.34;
    woodFrame.castShadow = true;
    photoFrameGroup.add(woodFrame);

    const photoPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.46, 0.6),
      new THREE.MeshStandardMaterial({ map: photoTex, roughness: 0.45 })
    );
    photoPlane.position.set(0, 0.34, 0.022);
    photoFrameGroup.add(photoPlane);
    scene.add(photoFrameGroup);

    // Wireless mouse
    const mouse = new THREE.Mesh(
      new THREE.SphereGeometry(0.125, 24, 18),
      new THREE.MeshStandardMaterial({ color: "#25282E", roughness: 0.35 })
    );
    mouse.scale.set(0.95, 0.52, 1.5);
    mouse.position.set(1.18, 0.055, 0.35);
    mouse.castShadow = true;
    scene.add(mouse);

    // Study lamp
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-2.25, 0, 0.28);

    const lampMat = new THREE.MeshStandardMaterial({ color: "#222428", roughness: 0.4, metalness: 0.6 });
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.27, 0.05, 28), lampMat);
    lampBase.position.y = 0.025;
    lampBase.castShadow = true;
    lampGroup.add(lampBase);

    const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.0, 14), lampMat);
    arm1.position.set(-0.05, 0.52, 0);
    arm1.rotation.z = 0.14;
    arm1.castShadow = true;
    lampGroup.add(arm1);

    const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.8, 14), lampMat);
    arm2.position.set(0.15, 1.32, 0.08);
    arm2.rotation.z = -0.65;
    arm2.castShadow = true;
    lampGroup.add(arm2);

    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.21, 0.28, 28, 1, true),
      new THREE.MeshStandardMaterial({ color: "#2B3A2E", roughness: 0.4, side: THREE.DoubleSide })
    );
    shade.position.set(0.4, 1.48, 0.13);
    shade.rotation.z = -0.55;
    shade.castShadow = true;
    lampGroup.add(shade);

    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 14, 14),
      new THREE.MeshBasicMaterial({ color: "#FFD699" })
    );
    bulb.position.set(0.43, 1.41, 0.14);
    lampGroup.add(bulb);

    scene.add(lampGroup);
    interactiveMeshes.push({ mesh: lampGroup, tag: "lamp" });

    // Starling mug
    const mugGroup = new THREE.Group();
    mugGroup.position.set(-1.35, 0, 0.56);

    const coaster = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.21, 0.018, 24),
      new THREE.MeshStandardMaterial({ color: "#6E5037", roughness: 0.9 })
    );
    coaster.position.y = 0.009;
    mugGroup.add(coaster);

    const mugBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.15, 0.33, 28),
      new THREE.MeshStandardMaterial({ map: createMugTexture(), roughness: 0.25 })
    );
    mugBody.position.y = 0.18;
    mugBody.rotation.y = 0.22;
    mugBody.castShadow = true;
    mugGroup.add(mugBody);

    const mugHandle = new THREE.Mesh(
      new THREE.TorusGeometry(0.08, 0.02, 10, 20, Math.PI),
      new THREE.MeshStandardMaterial({ color: "#F2EDE3", roughness: 0.25 })
    );
    mugHandle.position.set(-0.15, 0.18, 0);
    mugHandle.rotation.z = Math.PI / 2;
    mugGroup.add(mugHandle);

    scene.add(mugGroup);
    interactiveMeshes.push({ mesh: mugGroup, tag: "mug" });

    // Walkman tape deck
    const tapeGroup = new THREE.Group();
    tapeGroup.position.set(1.68, 0, 0.44);
    tapeGroup.rotation.y = -0.25;

    const deckBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.12, 0.4),
      new THREE.MeshStandardMaterial({ color: "#232220", roughness: 0.55, metalness: 0.35 })
    );
    deckBody.position.y = 0.06;
    deckBody.castShadow = true;
    tapeGroup.add(deckBody);

    const cassetteLabel = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.012, 0.23),
      new THREE.MeshStandardMaterial({ color: "#D8B888", roughness: 0.6 })
    );
    cassetteLabel.position.set(0, 0.125, -0.02);
    tapeGroup.add(cassetteLabel);

    scene.add(tapeGroup);
    interactiveMeshes.push({ mesh: tapeGroup, tag: "tape" });

    // Super-hidden 3D gem near the study lamp (large touch hitbox for mobile & desktop) -> portal to minimal
    const hiddenGemGroup = new THREE.Group();
    const hiddenGemMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11, 0),
      new THREE.MeshStandardMaterial({
        color: "#F2A65A",
        emissive: "#B3661E",
        emissiveIntensity: 0.65,
        roughness: 0.22,
        metalness: 0.72,
      })
    );
    const hiddenGemHitbox = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 12, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    hiddenGemGroup.add(hiddenGemMesh, hiddenGemHitbox);
    hiddenGemGroup.position.set(isPhoneViewport ? -1.45 : -2.25, 0.14, -0.18);
    scene.add(hiddenGemGroup);
    interactiveMeshes.push({ mesh: hiddenGemGroup, tag: "hidden_minimal" });

    // Raycasting and camera animation
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let targetTiltX = 0;
    let targetTiltY = 0;
    let lampOn = true;

    const getHitTag = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      for (const item of interactiveMeshes) {
        if (raycaster.intersectObject(item.mesh, true).length > 0) return item.tag;
      }
      return null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      targetTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.32;
      targetTiltY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.18;

      const hit = getHitTag(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hit ? "pointer" : "default";

      const labels: Record<string, { id: string; en: string }> = {
        device: {
          id: isPhoneViewport
            ? "Ketuk HP untuk membuka portofolio"
            : "Klik laptop untuk membuka portofolio",
          en: isPhoneViewport
            ? "Tap phone to open portfolio"
            : "Click laptop to open portfolio",
        },
        tape: {
          id: "Walkman: Putar musik Lo-Fi / Sal Priadi",
          en: "Walkman: Play Lo-Fi / Sal Priadi",
        },
        lamp: {
          id: "Lampu Belajar: Klik untuk nyala/redup",
          en: "Study Lamp: Click to toggle light",
        },
        mug: {
          id: "Kopi Starling · HMTC ITS",
          en: "Starling Coffee · HMTC ITS",
        },
        hidden_minimal: {
          id: "Hidden Gem: Portal ke Porto Minimal",
          en: "Hidden Gem: Portal to Minimal Porto",
        },
      };

      callbacksRef.current.onHoverObject(hit ? labels[hit][lang] : null);
    };

    const onClick = (e: MouseEvent) => {
      const hit = getHitTag(e.clientX, e.clientY);
      if (hit === "device") callbacksRef.current.onClickDevice();
      else if (hit === "tape") callbacksRef.current.onClickTape();
      else if (hit === "lamp") {
        lampOn = !lampOn;
        lampSpot.intensity = lampOn ? 18 : 3;
        bulb.visible = lampOn;
      } else if (hit === "hidden_minimal") {
        window.open("https://itsyad.github.io/ziyad-porto-minimal/", "_blank", "noopener,noreferrer");
      }
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("click", onClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.fov = w < h ? 46 : 38;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      baseCamPos = getCamPos(w, h);
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const zoomTargetPos = new THREE.Vector3(0, 0.72, 1.05);
    const zoomLookTarget = new THREE.Vector3(0, 0.62, -0.3);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      stars.rotation.y += 0.00015;

      if (isZoomingRef.current) {
        camera.position.lerp(zoomTargetPos, 0.09);
        camera.lookAt(zoomLookTarget);
      } else {
        camera.position.lerp(
          new THREE.Vector3(
            baseCamPos.x + targetTiltX,
            baseCamPos.y - targetTiltY,
            baseCamPos.z
          ),
          0.07
        );
        camera.lookAt(baseLookAt);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("click", onClick);
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [lang]);

  return <div ref={mountRef} className="w-full h-full" />;
}
