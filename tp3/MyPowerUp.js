import * as THREE from 'three';
import {MyContentBuilder} from './MyContentBuilder.js';


/**
 *  This class contains the contents of out application
 */
class MyPowerUp {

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
    
    generatePowerUps(trackPoints) {
        let powerUpPoints = [];
        const numberOfPowerUps = 6;
        const trackWidth = 2;
    
        for (let i = 0; i < trackPoints.length; i++) {

            const random_width_x = (Math.random() * trackWidth) - (trackWidth / 2);
            const random_width_z = (Math.random() * trackWidth) - (trackWidth / 2);

            powerUpPoints.push(new THREE.Vector3(-trackPoints[i].x + random_width_x, trackPoints[i].y + 0.3, trackPoints[i].z + random_width_z));
        }
    
        // Randomly select 'numberOfPowerUps' obstacle points
        const selectedPowerUps = [];
        for (let i = 0; i < numberOfPowerUps; i++) {
            const randomIndex = Math.floor(Math.random() * obstaclesPoints.length);
            selectedPowerUps.push(powerUpPoints[randomIndex]);
        }
    
        return selectedPowerUps;
    }
    
    
}
export { MyPowerUp };
