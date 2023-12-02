import * as THREE from 'three';
import {MyContentBuilder} from './MyContentBuilder.js';

class MyObstacle{
    
        constructor(app) {
            this.app = app
            this.builder = new MyContentBuilder(this.app);
        }
    
        init() {
        }
    
        buildObstacle() {
            let obstacleGroup = new THREE.Group();
    
            // Obstacle body
            var bodyGeometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
            var bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x3366aa });
            var bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
    
            obstacleGroup.add(bodyMesh);
    
            return obstacleGroup;
        }
}
export {MyObstacle};