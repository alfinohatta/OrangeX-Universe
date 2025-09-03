'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeScene = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);
    
    // Enhanced Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.2));
    scene.add( new THREE.HemisphereLight( 0xffffbb, 0x080820, 0.8 ) );

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.color.setHSL(0.1, 1, 0.95);
    dirLight.position.set(-1, 1.75, 1);
    dirLight.position.multiplyScalar(30);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 4096;
    dirLight.shadow.mapSize.height = 4096;
    const d = 15;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    dirLight.shadow.camera.far = 100;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xff9933, 2.5, 200);
    pointLight.color.setHSL(0.08, 0.8, 0.5);
    pointLight.position.set(10, 5, 15);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x3399ff, 2, 200);
    pointLight2.color.setHSL(0.6, 0.8, 0.5);
    pointLight2.position.set(-10, -5, -15);
    scene.add(pointLight2);
    
    // Procedural Texture
    const createCanvasTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;
        const context = canvas.getContext('2d');
        if (!context) return null;

        const imageData = context.createImageData(canvas.width, canvas.height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
            const value = Math.random() * 255;
            data[i] = value;
            data[i + 1] = value;
            data[i + 2] = value;
            data[i + 3] = 255;
        }
        context.putImageData(imageData, 0, 0);
        return new THREE.CanvasTexture(canvas);
    };
    
    const bumpTexture = createCanvasTexture();
    if(bumpTexture) {
      bumpTexture.wrapS = THREE.RepeatWrapping;
      bumpTexture.wrapT = THREE.RepeatWrapping;
      bumpTexture.repeat.set(4, 4);
    }

    // Complex Object
    const geometry = new THREE.TorusKnotGeometry(1.5, 0.4, 200, 32);
    const material = new THREE.MeshStandardMaterial({ 
        color: 0xff8c00,
        metalness: 0.8,
        roughness: 0.2,
        emissive: 0xff4500,
        emissiveIntensity: 0.2,
        bumpMap: bumpTexture,
        bumpScale: 0.02,
        normalScale: new THREE.Vector2(0.15, 0.15)
    });
    const crystal = new THREE.Mesh(geometry, material);
    crystal.castShadow = true;
    crystal.receiveShadow = true;
    crystal.position.y = 0.5;
    scene.add(crystal);
    
    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (event: MouseEvent) => {
        const bounds = mountRef.current?.getBoundingClientRect();
        if(bounds) {
            const x = event.clientX - bounds.left;
            const y = event.clientY - bounds.top;
            mouseX = (x / bounds.width) * 2 - 1;
            mouseY = -(y / bounds.height) * 2 + 1;
        }
    };
    mountRef.current.addEventListener('mousemove', onMouseMove);

    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getDelta();

      crystal.rotation.x += 0.05 * elapsedTime;
      crystal.rotation.y += 0.1 * elapsedTime;
      crystal.rotation.z -= 0.08 * elapsedTime;

      camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
      camera.lookAt(crystal.position);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (mountRef.current) {
        const width = mountRef.current.clientWidth;
        const height = mountRef.current.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      mountRef.current?.removeEventListener('mousemove', onMouseMove);
      if(mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      bumpTexture?.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />;
};

export default ThreeScene;
