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

    buildCar1() {
        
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

    this.app.scene.add(carGroup);

    

    return this.mesh;
    }

    buildCar2() {
    
    let carGroup = new THREE.Group();
    
    // Car body
    let bodyGeometry = new THREE.BoxGeometry(2, 1.3, 4);
    let bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x003F22 });
    let bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);

    bodyMesh.geometry.computeBoundingBox();
    this.collisionBox = new THREE.Box3();
    this.collisionBox.copy( bodyMesh.geometry.boundingBox ).applyMatrix4( bodyMesh.matrixWorld );

    
    carGroup.add(bodyMesh);
    
    // Car roof
    var roofGeometry = new THREE.BoxGeometry(2, 0.8, 2.5);
    var roofMaterial = new THREE.MeshPhongMaterial({
        color: 0x003F22,
        specular: 0x003F22,
        emissive: 0x000000});
    var roofMesh = new THREE.Mesh(roofGeometry, roofMaterial);
    roofMesh.position.set(0, 1, -0.8);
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
    backGroup.position.set(0, 0, -1.7);
    
    carGroup.add(frontGroup);
    carGroup.add(backGroup);

    carGroup.scale.set(0.35, 0.35, 0.35);

    
    this.mesh = carGroup;

    this.app.scene.add(carGroup);

    

    return this.mesh;
    }



    checkCollision(bvh) {

        return traverseBVH(bvh, this.collisionBox)
    }



}
export {MyVehicle};