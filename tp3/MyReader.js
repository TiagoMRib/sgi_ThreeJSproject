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

        let track1 = {
            segments: 100,
            width: 1.9,
            scale: [1,0.1,1], 
            textureRepeat: 1,
            showWireframe: false,
            showMesh: true,
            showLine: true,
            closedCurve: true,
            path: [
              new THREE.Vector3(0, 0, 4),
      
              new THREE.Vector3(0, 0, 2),
              new THREE.Vector3(2, 0, 0),
              new THREE.Vector3(10, 0, 0),
              new THREE.Vector3(12, 0, 2),
              new THREE.Vector3(12, 0, 4),
              new THREE.Vector3(10, 0, 6),
              new THREE.Vector3(8, 0, 8),
              new THREE.Vector3(8, 0, 10),
              new THREE.Vector3(10, 0, 12),
              new THREE.Vector3(12, 0, 12),
              new THREE.Vector3(14, 0, 14),
              new THREE.Vector3(14, 0, 18),
              new THREE.Vector3(12, 0, 20),
              new THREE.Vector3(10, 0, 22),
              new THREE.Vector3(4, 0, 22),
              new THREE.Vector3(0, 0, 20),
      
              new THREE.Vector3(0, 0, 4)
          ]      
        };
        
        this.track = track1;

        let trackMesh = this.trackBuilder.buildTrack(this.track);
        this.app.scene.add(trackMesh);


        this.routePoints = this.routePointsBuilder.generateRoutePoints(this.track);
        //this.showPoints(this.routePoints, new THREE.PlaneGeometry( 0.25, 0.25 ), 0xffffff);   

        this.obstaclesPoints = this.obstaclesBuilder.generateObstacles(this.track.path);
        let cubeSize = 0.35;
        this.showPoints(this.obstaclesPoints, new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize), 0xff0000);  
        
        this.powerUpsPoints = this.obstaclesBuilder.generateObstacles(this.track.path);
        this.showPoints(this.powerUpsPoints, new THREE.SphereGeometry(0.25, 20), 0x00ff00);  


        this.addCar();

    }

    showPoints(points, geometry, color){
        
        // The following code is only to show those points on the scene
        let material = new THREE.MeshBasicMaterial({ color: color });

        for (let i = 0; i < points.length; i++) {
            this.pointMesh = new THREE.Mesh(geometry, material);
            this.pointMesh.position.set(points[i].x, points[i].y, points[i].z)
            this.pointMesh.rotateX(-Math.PI/2)
            this.app.scene.add(this.pointMesh)
        }
    }

    addCar(){

        this.car = this.vehicleBuilder.buildCar();
        this.app.scene.add(this.car);

    }
}
export {MyReader};