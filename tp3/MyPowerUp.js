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
            numberOfSpeedPowerUps: 2, 
            numberOfGhostPowerUps: 1,
            powerUpsPoints: null
        }

    }
    
    generatePowerUps(trackPoints) {
        let powerUpPoints = [];
        const numberOfSpeedPowerUps = this.powerUps.numberOfSpeedPowerUps;
        const numberOfGhostPowerUps = this.powerUps.numberOfGhostPowerUps;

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
        const minDistance = 1;

        for (let i = 0; i < numberOfSpeedPowerUps; i++) {
            let isValidPosition = false;
            let newPosition;

            // Keep generating a new position until a valid one is found
            while (!isValidPosition) {
                const randomIndex = Math.floor(Math.random() * powerUpPoints.length);
                newPosition = powerUpPoints[randomIndex].position;

                // Check the distance from the new position to existing power-ups
                isValidPosition = selectedPowerUps.every(existingPowerUp => {
                    const distance = newPosition.distanceTo(existingPowerUp.position);
                    return distance >= minDistance;
                });
            }

            const speedPowerUp = {
                position: newPosition,
                type: "superSpeed",
                material: new THREE.MeshStandardMaterial({
                    color: new THREE.Color(0x0000ff),
                    metalness: 0.5,
                    roughness: 0.2,
                    emissive: 0x000000,
                    side: THREE.DoubleSide,
                }),
                width: 0.25,
                geometry: new THREE.SphereGeometry(0.25, 20),
            };

            selectedPowerUps.push(speedPowerUp);
        }

        for (let i = 0; i < numberOfGhostPowerUps; i++) {
            let isValidPosition = false;
            let newPosition;

            // Keep generating a new position until a valid one is found
            while (!isValidPosition) {
                const randomIndex = Math.floor(Math.random() * powerUpPoints.length);
                newPosition = powerUpPoints[randomIndex].position;

                // Check the distance from the new position to existing power-ups
                isValidPosition = selectedPowerUps.every(existingPowerUp => {
                    const distance = newPosition.distanceTo(existingPowerUp.position);
                    return distance >= minDistance;
                });
            }
            
            const ghostPowerUp = {
                position: newPosition,
                type: "ghostPower",
                material: new THREE.MeshStandardMaterial({
                    color: new THREE.Color(0xFFF224),          // Set the base color to blue
                    metalness: 1,               // Set to 1 for a fully metallic appearance
                    roughness: 0.2,             // Adjust the roughness for shininess
                    emissive: 0x000000,         // No emissive color (black)
                    side: THREE.DoubleSide,     // Render both sides of the geometry
                }),
                width: 0.25,
                geometry: new THREE.SphereGeometry(0.25, 20)
            };

            selectedPowerUps.push(ghostPowerUp);
        }
        

        this.powerUps.powerUpsPoints = selectedPowerUps;

        console.log("* selectedPowerUps")
        console.log(selectedPowerUps)
    
        return this.powerUps;
    }
    
    
}

class MyPowerUpObject {

    /**
   constructs the object
   @param {MyApp} app The application object
*/ 
   constructor(app) {
    this.app = app;
    this.mesh = null;
    this.collisionBox = null;
    this.type = null

    this.init();
}

/**
 * initializes the contents
 */
init() {
    
    

}


buildPowerUp(element){

    // element = {position: Vector3, type: 'speed', material: MeshStandardMaterial, width: 0.25, geometry: SphereGeometry}
    let position = element.position;

    this.type = element.type;


    const powerupGeometry = new THREE.SphereGeometry(element.width/2, 20);
    const powerupMaterial = new THREE.MeshPhongMaterial({ color: 0xFF0000 });
    const powerupMesh = new THREE.Mesh(powerupGeometry, powerupMaterial);
    powerupMesh.position.set(position.x, position.y, position.z);


    
    const sphere = new THREE.Box3().setFromObject(powerupMesh);

    this.collisionBox = sphere;
    


    console.log("PowerUp position: ", position)
    console.log("PowerUp width:", element.width)
    console.log("PowerUp collision box: ", this.collisionBox)
    
    this.mesh = powerupMesh;
    
    return powerupMesh;
}
}

export { MyPowerUp, MyPowerUpObject };
