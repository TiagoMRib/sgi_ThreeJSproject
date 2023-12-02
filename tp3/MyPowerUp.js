import * as THREE from 'three';
import {MyContentBuilder} from './MyContentBuilder.js';

class MyPowerUp{
    
        constructor(app) {
            this.app = app
            this.builder = new MyContentBuilder(this.app);
        }
    
        init() {
        }
    
        buildPowerUp() {
            let powerUpGroup = new THREE.Group();
    
            // PowerUp body
            var bodyGeometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
            var bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x3366aa });
            var bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
    
            powerUpGroup.add(bodyMesh);
    
            return powerUpGroup;
        }
}

export {MyPowerUp};