import * as THREE from 'three';
import {MyTrack} from './MyTrack.js';
import {MyRoute} from './MyRoute.js';
import {MyObstacle} from './MyObstacle.js';
import {MyVehicle} from './MyVehicle.js';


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
        this.vehicle = new MyVehicle(this.app)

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

        this.routePoints = this.getRoutePoints();   

        this.obstaclesPoints = this.getObstaclesPoints();
        
        this.addCar();

    }

    getRoutePoints(){
        let routePoints = this.routePointsBuilder.generateRoutePoints(this.track);
        
        // The following code is only to show those points on the scene
        let routePointsMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
        let point = new THREE.PlaneGeometry( 0.25, 0.25 );

        for (let i = 0; i < routePoints.length; i++) {
            this.pointMesh = new THREE.Mesh(point, routePointsMaterial);
            this.pointMesh.position.set(routePoints[i].x, routePoints[i].y, routePoints[i].z)
            this.pointMesh.rotateX(-Math.PI/2)
            // comment the following line to hide routePoints
            //this.app.scene.add(this.pointMesh)
        }

        return routePoints;
    }

    getObstaclesPoints(){
        let obstaclesPoints = this.obstaclesBuilder.generateObstacles(this.track.path);
        
        // The following code is only to show those points on the scene
        let obstaclesPointsMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
        let cubeSize = 0.40; // Set the size of the cube
        let point = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);

        for (let i = 0; i < obstaclesPoints.length; i++) {
            this.pointMesh = new THREE.Mesh(point, obstaclesPointsMaterial);
            this.pointMesh.position.set(obstaclesPoints[i].x, obstaclesPoints[i].y, obstaclesPoints[i].z)
            this.pointMesh.rotateX(-Math.PI/2)
            // comment the following line to hide routePoints
            this.app.scene.add(this.pointMesh)
        }

        return obstaclesPoints;
    }

    addCar(){

        this.car = this.vehicle.buildCar();
        this.app.scene.add(this.car);

    }
}
export {MyReader};