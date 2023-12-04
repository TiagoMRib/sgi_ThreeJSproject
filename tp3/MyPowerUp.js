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
        this.app = app;

        this.init();
    }

    /**
     * initializes the contents
     */
    init() {
        
        this.powerUps = {
            width: 0.25,
            numberOfObstacles: 4, 
            color: 0x00ff00,
            powerUpsPoints: null
        }

    }
    
    generatePowerUps(trackPoints) {
        let powerUpPoints = [];
        const numberOfPowerUps = this.powerUps.numberOfObstacles;
        const trackWidth = 2;
    
        for (let i = 0; i < trackPoints.length; i++) {

            const random_width_x = (Math.random() * trackWidth) - (trackWidth / 2);
            const random_width_z = (Math.random() * trackWidth) - (trackWidth / 2);

            const powerUpPosition = new THREE.Vector3(-trackPoints[i].x + random_width_x, trackPoints[i].y + 0.3, trackPoints[i].z + random_width_z);

            // Create an object with a 'position' property
            const powerUp = {
                position: powerUpPosition,
            };

            if (!powerUp.position || !(powerUp.position instanceof THREE.Vector3)) {
                console.error(`ALERT: Invalid powerUp at index ${i}:`, powerUp);
                continue;
            }

            powerUpPoints.push(powerUp);
        }
    
        // Randomly select 'numberOfPowerUps' obstacle points
        const selectedPowerUps = [];
        for (let i = 0; i < numberOfPowerUps; i++) {
            const randomIndex = Math.floor(Math.random() * powerUpPoints.length);
            selectedPowerUps.push(powerUpPoints[randomIndex]);
        }
    
        this.powerUps.powerUpsPoints = selectedPowerUps;
    
        return this.powerUps;
    }
    
    
}
export { MyPowerUp };
