import * as THREE from 'three';
import {MyContentBuilder} from './MyContentBuilder.js';

/*class MyObstacle{
    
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
export {MyObstacle};*/
/**
 *  This class contains the contents of out application
 */
class MyObstacle  {

    /**
       constructs the object
       @param {MyApp} app The application object
    */ 
    constructor(app) {
        this.app = app
    }

    /**
     * initializes the contents
     */
    init() {
   

    }
    
    generateObstacles(trackPoints) {
        let obstaclesPoints = [];
        const numberOfObstacles = 6;
        const trackWidth = 2;
    
        for (let i = 0; i < trackPoints.length; i++) {

            const random_width_x = (Math.random() * trackWidth) - (trackWidth / 2);
            const random_width_z = (Math.random() * trackWidth) - (trackWidth / 2);

            obstaclesPoints.push(new THREE.Vector3(trackPoints[i].x + random_width_x, trackPoints[i].y, trackPoints[i].z + random_width_z));
        }
    
        // Randomly select 5 obstacle points
        const selectedObstacles = [];
        for (let i = 0; i < numberOfObstacles; i++) {
            const randomIndex = Math.floor(Math.random() * obstaclesPoints.length);
            selectedObstacles.push(obstaclesPoints[randomIndex]);
        }
    
        return selectedObstacles;
    }
    
    

}
export { MyObstacle };
