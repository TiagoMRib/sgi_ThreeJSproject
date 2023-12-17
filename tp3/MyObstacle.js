import * as THREE from 'three';
import {MyContentBuilder} from './MyContentBuilder.js';


/**
 *  This class contains the contents of out application
 */
class MyObstacle  {

    /**
       constructs the object
       @param {MyApp} app The application object
    */ 
    constructor(app) {
        this.app = app;

        this.init();
    }

    /**
     * initializes the contents
     */
    init() {
        
        this.obstacles = {
            width: 0.35,
            numberOfObstacles: 8, 
            color: 0xff0000,
            obstaclesPoints: null
        }

    }
    
    generateObstacles(trackPoints) {
        let obstaclesPoints = [];
        const numberOfObstacles = this.obstacles.numberOfObstacles;
        const trackWidth = 2;
    
        for (let i = 0; i < trackPoints.length; i++) {

            const random_width_x = (Math.random() * trackWidth) - (trackWidth / 2);
            const random_width_z = (Math.random() * trackWidth) - (trackWidth / 2);

            const obstaclePosition = new THREE.Vector3(-trackPoints[i].x + random_width_x, trackPoints[i].y + 0.3, trackPoints[i].z + random_width_z);

            // Create an object with a 'position' property
            const obstacle = {
                position: obstaclePosition,
            };

            if (!obstacle.position || !(obstacle.position instanceof THREE.Vector3)) {
                console.error(`ALERT: Invalid obstacle at index ${i}:`, obstacle);
                continue;
            }

            obstaclesPoints.push(obstacle);
            
        }
    
        // Randomly select 5 obstacle points
        const selectedObstacles = [];
        for (let i = 0; i < numberOfObstacles; i++) {
            const randomIndex = Math.floor(Math.random() * obstaclesPoints.length);
            selectedObstacles.push(obstaclesPoints[randomIndex]);
        }

        this.obstacles.obstaclesPoints = selectedObstacles;
    
        return this.obstacles;
    }


    
    

}

class MyObstacleObject {

        /**
       constructs the object
       @param {MyApp} app The application object
    */ 
       constructor(app) {
        this.app = app;
        this.mesh = null;
        this.collisionBox = null;

        this.init();
    }

    /**
     * initializes the contents
     */
    init() {
        
        

    }


    buildObstacle(element){


        let position = element.position;


        const obstacleGeometry = new THREE.BoxGeometry(0.35, 0.35, 0.35);
        const obstacleMaterial = new THREE.MeshPhongMaterial({ color: 0xFF0000 });
        const obstacleMesh = new THREE.Mesh(obstacleGeometry, obstacleMaterial);
        obstacleMesh.position.set(position.x, position.y, position.z);

        /*
        obstacleMesh.geometry.computeBoundingBox();
        this.collisionBox = new THREE.Box3();
        this.collisionBox.copy( obstacleMesh.geometry.boundingBox ).applyMatrix4( obstacleMesh.matrix );

        */

        // Manually compute bounding box
        const box = new THREE.Box3().setFromObject(obstacleMesh);

        this.collisionBox = box;

        console.log("Obstacle position: ", position)
        console.log("Obstacle collision box: ", this.collisionBox)
        
        this.mesh = obstacleMesh;
        return obstacleMesh;
    }
}
export { MyObstacle, MyObstacleObject };
