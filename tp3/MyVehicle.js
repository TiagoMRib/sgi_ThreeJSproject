import * as THREE from 'three';
import {MyContentBuilder} from './MyContentBuilder.js';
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
    }

    /**
     * initializes the contents
     */
    init() {

        

    }

    buildPlaneCar() {

        let carGroup = new THREE.Group();

        var bodyGeometry = new THREE.PlaneGeometry(0.7, 1.4);
        var bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x5C85BB });
        var boxCarMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
        boxCarMesh.rotation.set(-Math.PI/2, 0, 0)
        //boxCarMesh.position.set(boxCarMesh.position.x, boxCarMesh.position.y + 1, boxCarMesh.position.z)


        carGroup.add(boxCarMesh);


        return carGroup;
    }

    buildCar() {
        
        let carGroup = new THREE.Group();
      
        // Car body
        var bodyGeometry = new THREE.BoxGeometry(2, 0.7, 4);
        var bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x5C85BB });
        var bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);

        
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
      
        return carGroup;
      }



}
export {MyVehicle};