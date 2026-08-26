import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeJsNodes = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Geometry: Isometric Hexagon/Icosahedron Node Grid Inspired by "TNT Engine"
    const nodesGroup = new THREE.Group();
    const geometry = new THREE.IcosahedronGeometry(1.5, 1);
    const material = new THREE.MeshPhongMaterial({
      color: 0xff2a55,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
      emissive: 0xff2a55,
      emissiveIntensity: 0.4,
    });

    for (let i = 0; i < 24; i++) {
      const node = new THREE.Mesh(geometry, material);
      node.position.set(
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 20 - 10
      );
      node.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      const s = Math.random() * 0.6 + 0.2;
      node.scale.set(s, s, s);
      nodesGroup.add(node);
    }
    scene.add(nodesGroup);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xff2a55, 2.5, 60);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    camera.position.z = 15;

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e) => {
      mouseX = e.clientX / window.innerWidth - 0.5;
      mouseY = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      nodesGroup.rotation.x += 0.001;
      nodesGroup.rotation.y += 0.0015;

      nodesGroup.children.forEach((node, i) => {
        node.rotation.x += 0.005;
        node.rotation.y += 0.005;
        node.position.y += Math.sin(Date.now() * 0.001 + i) * 0.005;
      });

      camera.position.x += (mouseX * 8 - camera.position.x) * 0.05;
      camera.position.y += (-mouseY * 8 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="threejs-container" />;
};

export default ThreeJsNodes;
