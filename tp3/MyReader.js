import * as THREE from 'three';
import {MyTrack} from './MyTrack.js';
import {MyRoute} from './MyRoute.js';
import {MyObstacle} from './MyObstacle.js';
import {MyVehicle} from './MyVehicle.js';
import {MyPowerUp} from './MyPowerUp.js';
import {MyShader} from './MyShader.js';
import {MySphere} from './MySphere.js';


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
        this.powerUpsBuilder = new MyPowerUp(this.app);

    }

    /**
     * initializes the contents
     */
    init(shader) {

        this.shader_sphere = new MySphere(this.app);


        //this.waitForShaders();

        this.vehicle = new MyVehicle(this.app);
        this.auto_vehicle = new MyVehicle(this.app);

        this.track = this.trackBuilder.buildTrack();
        
        this.routePoints = this.routePointsBuilder.generateRoutePoints(this.track, 20, 4);       
        



    }

    initElements(shader) {

        console.log("shader..")
        console.log(shader)

        this.shader_sphere.mesh.material = shader.material;
        this.shader_sphere.mesh.material.needsUpdate = true;

        this.powerUps_elements = this.powerUpsBuilder.generatePowerUps(this.track.path, this.shader_sphere.mesh);
        this.showPowerUps(this.powerUps_elements.powerUpsPoints);  

        this.obstacle_elements = this.obstaclesBuilder.generateObstacles(this.track.path, this.powerUps_elements.powerUpsPoints);
        this.showObstacles(this.obstacle_elements.obstaclesPoints);  
    }

    showObstacles(points){
        
        // The following code is only to show those points on the scene
        for (let i = 0; i < points.length; i++) {
            this.pointMesh = new THREE.Mesh(points[i].geometry, points[i].material);
            this.pointMesh.position.set(points[i].position.x, points[i].position.y, points[i].position.z)
            this.pointMesh.rotateX(-Math.PI/2)
            this.app.scene.add(this.pointMesh)
        }
    }

    showPowerUps(points){
        
        // The following code is only to show those points on the scene
        for (let i = 0; i < points.length; i++) {
            this.pointMesh = new THREE.Mesh(points[i].geometry, points[i].material);
            this.pointMesh.position.set(points[i].position.x, points[i].position.y, points[i].position.z)
            this.pointMesh.rotateX(-Math.PI/2)
            this.app.scene.add(this.pointMesh)
        }
    }


    // For shaders:

    waitForShaders() {
            if (this.shader.ready === false) {
                setTimeout(this.waitForShaders.bind(this), 100)
                return;
            }
        
            console.log("this.shader:")

            console.log(this.shader)
        this.setCurrentShader(this.shader)
    }

    setCurrentShader(shader) {
        if (shader === null || shader === undefined) {
            console.log("SHITTT")
            return
        }

        this.shader_sphere.mesh.material = shader[0].material;
        this.shader_sphere.mesh.material.needsUpdate = true;
        //this.app.scene.add(this.shader_sphere.mesh);

        this.powerUps_elements = this.powerUpsBuilder.generatePowerUps(this.track.path, this.shader_sphere.mesh);
        this.showPowerUps(this.powerUps_elements.powerUpsPoints);  

        this.obstacle_elements = this.obstaclesBuilder.generateObstacles(this.track.path, this.powerUps_elements.powerUpsPoints);
        this.showObstacles(this.obstacle_elements.obstaclesPoints);  
    }

}
export {MyReader};