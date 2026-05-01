import * as THREE from 'three';

const collisionBoxes = [];

export function setupCollisions(scene) {
    const showHelpers = true; 

    // El cuadro rojo se queda en el centro absoluto para recibir la puerta
    createCollisionBox(
        scene,
        new THREE.Vector3(-125, 0, -407), 
        new THREE.Vector3(300, 100, 20), 
        showHelpers
    );

        // 🚪 Puerta
    createCollisionBox(
        scene,
        new THREE.Vector3(-120, 0, -407), 
        new THREE.Vector3(300, 100, 20), 
        showHelpers
    );
        // 🧱 Pared izquierda
    createCollisionBox(
        scene,
        new THREE.Vector3(-300, 0, 0), 
        new THREE.Vector3(20, 100, 600), 
        showHelpers
    );

    // 🧱 Pared derecha
    createCollisionBox(
        scene,
        new THREE.Vector3(300, 0, 0), 
        new THREE.Vector3(20, 100, 600), 
        showHelpers
    );

    // 🪑 Mesa (ejemplo)
    createCollisionBox(
        scene,
        new THREE.Vector3(50, 0, -100), 
        new THREE.Vector3(80, 50, 80), 
        showHelpers
    );
}


export function createCollisionBox(scene, position, size, showHelper) {
    const box = new THREE.Box3().setFromCenterAndSize(position, size);
    collisionBoxes.push(box);

    if (showHelper) {
        const helperGeometry = new THREE.BoxGeometry(size.x, size.y, size.z);
        const helperMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true });
        const helperMesh = new THREE.Mesh(helperGeometry, helperMaterial);
        helperMesh.position.copy(position);
        helperMesh.position.y += size.y / 2;
        scene.add(helperMesh);
    }
}

export function checkCollision(character) {
    if (!character) return false;
    const playerBox = new THREE.Box3().setFromCenterAndSize(
        character.position.clone().add(new THREE.Vector3(0, 10, 0)), 
        new THREE.Vector3(15, 30, 15)
    );
    for (let i = 0; i < collisionBoxes.length; i++) {
        if (playerBox.intersectsBox(collisionBoxes[i])) return true;
    }
    return false;
}