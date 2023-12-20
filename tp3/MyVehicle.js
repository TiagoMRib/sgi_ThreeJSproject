import * as THREE from 'three';
import {MyContentBuilder} from './MyContentBuilder.js';
import { BVHNode, buildBVH, traverseBVH } from './BVHNode.js';
/**
 *  This class contains the contents of out application
 */
class MyVehicle  {

    /**
       constructs the object
       @param {MyApp} app The application object
    */ 
    constructor(app) {
        this.app = app
        this.builder = new MyContentBuilder(this.app);
        this.mesh = null;
        this.collisionBox = null;

        this.angle = 0;
        this.vel = 0;
        this.speedFactor = 0.1;


        this.init();
    }

    /**
     * initializes the contents
     */
    init() {

        this.planeCar = {
            width: 0.7,
            geometry: new THREE.PlaneGeometry(0.7, 1.4), 
            rotation: [-Math.PI/2, 0, 0], 
            color: 0x5C85BB,
            mesh: null
        }

        this.car1 = {
            width: 0.7,
            geometry: null, // tem muitas, por isso depois ver se compensa fazer desta maneira
            rotation: null, 
            color: null, // tem muitas
            mesh: null
        }

    }

    buildPlaneCar() {

        let carGroup = new THREE.Group();

        var bodyGeometry = this.planeCar.geometry;
        var bodyMaterial = new THREE.MeshPhongMaterial({ color: this.planeCar.color });
        var planeCarMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
        planeCarMesh.rotation.set(this.planeCar.rotation[0], this.planeCar.rotation[1], this.planeCar.rotation[2]);
       
        carGroup.add(planeCarMesh);
        this.planeCar.mesh = carGroup;
        this.app.scene.add(carGroup);

        return this.planeCar;
    }

    buildCar() {
        
        let carGroup = new THREE.Group();
      
        // Car body
        let bodyGeometry = new THREE.BoxGeometry(2, 0.7, 4);
        let bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x5C85BB });
        let bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);

        bodyMesh.geometry.computeBoundingBox();
        this.collisionBox = new THREE.Box3();
        this.collisionBox.copy( bodyMesh.geometry.boundingBox ).applyMatrix4( bodyMesh.matrixWorld );

        
        carGroup.add(bodyMesh);
      
        // Car roof
        var roofGeometry = new THREE.BoxGeometry(1.5, 0.5, 2);
        var roofMaterial = new THREE.MeshPhongMaterial({
            color: 0x3377aa,
            specular: 0x3366aa,
            emissive: 0x000000});
        var roofMesh = new THREE.Mesh(roofGeometry, roofMaterial);
        roofMesh.position.set(0, 0.6, -0.5);
        carGroup.add(roofMesh);
      
        // Car wheels
        var wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 16);
        var wheelMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
        var rightWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        var leftWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
      
        rightWheel.position.set(-1, -0.5, 0.5);
        rightWheel.rotation.z = Math.PI / 2;
        leftWheel.position.set(1, -0.5, 0.5);
        leftWheel.rotation.z = Math.PI / 2;

        let frontGroup = new THREE.Group();
        frontGroup.add(rightWheel);
        frontGroup.add(leftWheel);
        frontGroup.position.set(0, 0, 0.75);


        let backGroup = frontGroup.clone();
        backGroup.position.set(0, 0, -2);
      
        carGroup.add(frontGroup);
        carGroup.add(backGroup);

        carGroup.scale.set(0.35, 0.35, 0.35);

        
        this.mesh = carGroup;

        this.mesh.position.set(8, 0.4, 5);

        this.app.scene.add(carGroup);

        

        return this.mesh;
      }


    checkCollision(bvh) {

        return traverseBVH(bvh, this.collisionBox)
    }

    handleMovement(direction){

        if (direction == "w") {
            // Move the car in the direction it is pointing
            const forwardDirection = new THREE.Vector3(0, 0, -1);
            forwardDirection.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.vehicle.mesh.rotation.y);
            this.mesh.position.addScaledVector(forwardDirection, translationSpeed);
        }
        if (direction == "a") {
            // Rotate the car to the left
            this.mesh.rotation.y += this.rotationSpeed;
        }
        if (direction == "s") {
            // Move the car backward in the direction it is pointing
            const backwardDirection = new THREE.Vector3(0, 0, 1);
            backwardDirection.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.vehicle.mesh.rotation.y);
            this.mesh.position.addScaledVector(backwardDirection, translationSpeed);
        }
        if (direction == "d") {
            // Rotate the car to the right
            this.mesh.rotation.y -= this.rotationSpeed;
        }
    }

    update(deltaTime) {
        let xMove = this.vel * deltaTime * 0.01 * Math.sin(this.angle) * (this.speedFactor + 0.1);
        let zMove = this.vel * deltaTime * 0.01 * Math.cos(this.angle) * (this.speedFactor + 0.1);

        if (isNaN(xMove) || isNaN(zMove)) {
            console.error("NaN detected in calculations. Check values:", this.vel, deltaTime, this.angle, this.speedFactor);
        } else {
            // Update the position based on the car's orientation
            this.mesh.position.x += xMove;
            this.mesh.position.z += zMove;

            console.log("Position updated: ", xMove, zMove);
        }

        if (this.vel > 0) this.vel -= 0.05;

    }

    turn(v){
        this.angle += v*Math.PI*(this.speedFactor+0.1);

        this.mesh.rotation.y = this.angle;
      }
        
      accelarate(v){
        this.vel += v;
      }
    



}
export {MyVehicle};