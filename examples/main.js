import * as THREE from 'three';
import { setupLights } from './lights.js';
import { loadHouse } from './house.js';
import { loadCharacter, updateCharacter, getCharacter } from './player.js';
import { setupKeyboard, keys } from './keyboard.js'; // ✅ IMPORT CORRECTO
import { updateCamera } from './camara.js';
import { setupCollisions } from './collision.js';

export let scene, camera, renderer;
const clock = new THREE.Clock();

init();
animate();

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x222222); 

    camera = new THREE.PerspectiveCamera(
        45,
        window.innerWidth / window.innerHeight,
        1,
        3000
    );
    camera.position.set(0, 60, 400); 

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace; 
    document.body.appendChild(renderer.domElement);

    // 🔲 Piso
    const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(3000, 3000),
        new THREE.MeshStandardMaterial({ color: 0x111111 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    setupLights(scene);
    loadHouse(scene);
    setupCollisions(scene); 
    loadCharacter(scene);
    setupKeyboard();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    
    updateCharacter(delta);
    updateCamera(camera);

    renderer.render(scene, camera);

    // 🔍 DEBUG CON TECLA P
    if (keys && keys.p) { 
        const character = getCharacter();

        if (character) {
            console.log("------ REPORTE ------");

            console.log("🧍 Jugador:", {
                x: character.position.x,
                y: character.position.y,
                z: character.position.z
            });

            scene.traverse((child) => {

                // 🔥 SOLO OBJETOS IMPORTANTES
                if (
                    child.name === "CASA" ||
                    child.name === "CARTA" ||
                    child.name === "MESA" ||
                    child.name === "LLAVE" ||
                    child.name === "LIBRERO"
                ) {
                    console.log(`📦 ${child.name}:`, {
                        x: child.position.x,
                        y: child.position.y,
                        z: child.position.z
                    });
                }
            });
        }
    }
}