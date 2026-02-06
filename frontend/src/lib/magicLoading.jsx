import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';

const FaceMoveLoader = () => {
  const mountRef = useRef(null);
  const videoRef = useRef(null);
  const [loadingProgress, setLoadingProgress] = useState("Initializing Camera...");

  useEffect(() => {
    let faceLandmarker;
    let animationId;

    // 1. Three.js Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    // 2. Create the "Head" (A low-poly stylized mask)
    const geometry = new THREE.IcosahedronGeometry(8, 1);
    const material = new THREE.MeshStandardMaterial({ 
      color: 0x6366f1, 
      wireframe: true,
      emissive: 0x312e81 
    });
    const head = new THREE.Mesh(geometry, material);
    scene.add(head);

    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(0, 0, 10);
    scene.add(light);
    camera.position.z = 25;

    // 3. Setup MediaPipe Face Tracking
    const setupFaceTracking = async () => {
      const filesetResolver = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"
      );
      faceLandmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
        baseOptions: {
          modelAssetPath: `https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task`,
          delegate: "GPU"
        },
        outputFaceBlendshapes: true,
        runningMode: "VIDEO"
      });
      startVideo();
    };

    const startVideo = () => {
      navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
        videoRef.current.srcObject = stream;
        videoRef.current.addEventListener("loadeddata", predict);
        setLoadingProgress("Tracking your head movement...");
      });
    };

    // 4. Map Face Data to 3D Object
    const predict = () => {
      if (faceLandmarker && videoRef.current && videoRef.current.readyState >= 2) {
        const results = faceLandmarker.detectForVideo(videoRef.current, performance.now());
        
        if (results.faceLandmarks && results.faceLandmarks[0]) {
          const landmarks = results.faceLandmarks[0];
          
          // Basic Rotation Calculation (using landmark points)
          // Nose tip (1) vs Ears/Sides
          const midX = landmarks[1].x - 0.5;
          const midY = landmarks[1].y - 0.5;

          // Smoothly move the 3D head
          head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, midX * 4, 0.1);
          head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, midY * 4, 0.1);
          
          // Color change based on movement
          material.color.setHSL(0.6 + midX, 0.8, 0.5);
        }
      }
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(predict);
    };

    setupFaceTracking();

    return () => {
      cancelAnimationFrame(animationId);
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center overflow-hidden">
      {/* Hidden Video for tracking */}
      <video ref={videoRef} autoPlay playsInline className="hidden" />
      
      {/* 3D Canvas */}
      <div ref={mountRef} className="absolute inset-0 z-10" />

      {/* Tailwind UI Overlays */}
      <div className="relative z-20 text-center pointer-events-none">
        <h2 className="text-4xl font-black text-indigo-500 uppercase tracking-[0.2em] animate-pulse">
          Syncing Identity
        </h2>
        <p className="mt-2 font-mono text-slate-400">{loadingProgress}</p>
      </div>

      {/* Decorative scanning line effect */}
      <div className="absolute top-0 w-full h-1 bg-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.5)] animate-scan" />
    </div>
  );
};

export default FaceMoveLoader;