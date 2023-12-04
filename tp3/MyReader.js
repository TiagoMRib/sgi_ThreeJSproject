import * as THREE from 'three';
import {MyTrack} from './MyTrack.js';
import {MyRoute} from './MyRoute.js';
import {MyObstacle} from './MyObstacle.js';
import {MyVehicle} from './MyVehicle.js';
import {MyPowerUp} from './MyPowerUp.js';



/**
 *  This class contains the contents of out application
 */
class MyReader  {

    /**
       constructs the object
       @param {MyApp} app The application object
    */ 
    constructor(app) {
        this.app = app;

        this.trackBuilder = new MyTrack(this.app);
        this.routePointsBuilder = new MyRoute(this.app);
        this.obstaclesBuilder = new MyObstacle(this.app);
        this.vehicleBuilder = new MyVehicle(this.app)
        this.powerUpsBuilder = new MyPowerUp(this.app)


        this.car = null;

    }

    /**
     * initializes the contents
     */
    init() {

        
        
        this.track = this.trackBuilder.buildTrack();


        this.routePoints = this.routePointsBuilder.generateRoutePoints(this.track);

        this.obstaclesPoints = this.obstaclesBuilder.generateObstacles(this.track.path);
        let cubeSize = 0.35;
        this.showPoints(this.obstaclesPoints, new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize), 0xff0000);  
        
        this.powerUpsPoints = this.powerUpsBuilder.generatePowerUps(this.track.path);
        this.showPoints(this.powerUpsPoints, new THREE.SphereGeometry(0.25, 20), 0x00ff00);  

        
        //this.car = this.vehicleBuilder.buildCar();
        this.car = this.vehicleBuilder.buildPlaneCar();
        this.app.scene.add(this.car);

    }

    showPoints(points, geometry, color){
        
        // The following code is only to show those points on the scene
        let material = new THREE.MeshBasicMaterial({ color: color });

        for (let i = 0; i < points.length; i++) {
            this.pointMesh = new THREE.Mesh(geometry, material);
            console.log(points[i])
            this.pointMesh.position.set(points[i].position.x, points[i].position.y, points[i].position.z)
            this.pointMesh.rotateX(-Math.PI/2)
            this.app.scene.add(this.pointMesh)
        }
    }

}
export {MyReader};