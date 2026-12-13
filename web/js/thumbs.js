// 模型的場景與縮圖（圖鑑頁與 QR 產生器共用）。
import * as THREE from 'three';
import { buildModel } from './models.js';

export function makeRenderer(canvas, size) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(size, size, false);
  return renderer;
}

// 一個模型配一個場景與剛好框住它的正交相機
export function makeStage(id) {
  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(0.5, 1, 1.5);
  scene.add(key);
  const { obj, update } = buildModel(THREE, id);
  update?.(0.7);
  const box = new THREE.Box3().setFromObject(obj);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  // 繞中心轉
  const pivot = new THREE.Group();
  obj.position.sub(center);
  pivot.add(obj);
  scene.add(pivot);
  const half = Math.max(size.x, size.y) * 0.58;
  const camera = new THREE.OrthographicCamera(-half, half, half, -half, 0.1, 100);
  camera.position.z = 20;
  return { scene, camera, pivot, update };
}

export function dispose(scene) {
  scene.traverse((node) => {
    node.geometry?.dispose();
    node.material?.dispose();
  });
}

// 用一個離屏 renderer 逐一拍照；每拍一張呼叫 onShot(id, dataURL)
export function snapshots(ids, size, onShot) {
  const canvas = document.createElement('canvas');
  const renderer = makeRenderer(canvas, size);
  return new Promise((resolve) => {
    let next = 0;
    const step = () => {
      for (let n = 0; n < 4 && next < ids.length; n++, next++) {
        const stage = makeStage(ids[next]);
        renderer.render(stage.scene, stage.camera);
        onShot(ids[next], canvas.toDataURL());
        dispose(stage.scene);
      }
      if (next < ids.length) { setTimeout(step, 0); return; }
      renderer.dispose();
      renderer.forceContextLoss();
      resolve();
    };
    step();
  });
}
