import * as THREE from 'three';
import { MyAxis } from './MyAxis.js';

/**
 *  This class contains the contents of out application
 */
class MyContents  {

    /**
       constructs the object
       @param {MyApp} app The application object
    */ 
    constructor(app) {
        this.app = app
        this.axis = null

        // box related attributes
        this.boxMesh = null
        this.boxMeshSize = 1.0
        this.boxEnabled = true
        this.lastBoxEnabled = null
        this.boxDisplacement = new THREE.Vector3(0, 0, 2)
        //this.boxScale = new THREE.Vector3(1, 1, 2)

        

        // plane related attributes
        this.diffusePlaneColor = "#00ffff"
        this.specularPlaneColor = "#777777"
        this.planeShininess = 30
        this.planeMaterial = new THREE.MeshPhongMaterial({ color: this.diffusePlaneColor, 
            specular: this.specularPlaneColor, emissive: "#000000", shininess: this.planeShininess })


        // cylinder
        // related attributes
        this.cylinderMesh = null
        this.cylinderMeshSize = 1.0
        this.cylinderEnabled = true
        this.lastCylinderEnabled = null
        this.cylinderDisplacement = new THREE.Vector3(0, 0, 2)
        //this.cylinderScale = new THREE.Vector3(1, 1, 2)

        // cone
        // related attributes
        this.coneMesh = null
        this.coneMeshSize = 1.0
        this.coneEnabled = true
        this.lastConeEnabled = null
        this.coneDisplacement = new THREE.Vector3(0, 0, 2)
        //this.coneScale = new THREE.Vector3(1, 1, 2)

        // polyhedron
        // related attributes
        this.polyMesh = null
        this.polyMeshSize = 1.0
        this.polyEnabled = true
        this.lastPolyEnabled = null
        this.polyDisplacement = new THREE.Vector3(0, 0, 2)
        //this.polyScale = new THREE.Vector3(1, 1, 2)



        this.diffuseFloorColor = "#808080"
        this.specularFloorColor = "#777777"
        this.floorShininess = 20
        this.floorMaterial = new THREE.MeshPhongMaterial({ color: this.diffuseFloorColor, 
            specular: this.diffuseFloorColor, emissive: "#000000", shininess: this.floorShininess })

        this.diffuseWallColor = "#fef3f8" 
        this.specularWallColor = "#edf3f8"
        this.wallMaterial = new THREE.MeshPhongMaterial({ color: this.diffuseWallColor, 
            specular: this.diffuseWallColor, emissive: "#000000", shininess: this.planeShininess })
            
    }

    /**
     * builds the box mesh with material assigned
     */
    buildBox() {    
        let boxMaterial = new THREE.MeshPhongMaterial({ color: "#ffff77", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        // Create a Cube Mesh with basic material
        let box = new THREE.BoxGeometry( 10, 0.5 , 10);
        this.boxMesh = new THREE.Mesh( box, boxMaterial );
        
    }

    buildCylinder() {

        let boxMaterial = new THREE.MeshPhongMaterial({ color: "#ffff77", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        // Create Cylinder

        let cylinder = new THREE.CylinderGeometry(3, 3, 10, 32, 10, true, 0, Math.PI * 2);
        this.cylinderMesh = new THREE.Mesh( cylinder, boxMaterial );
        
        this.cylinderMesh.rotation.x = 0;
        this.cylinderMesh.position.z = this.cylinderDisplacement.z;

        //this.cylinderMesh.scale.z = this.cylinderScale.z;

    }

    /*buildCone() {

        let boxMaterial = new THREE.MeshPhongMaterial({ color: "#ffff77", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        // Create Cylinder

        let cone = new THREE.ConeGeometry(3, 10, 32, 10, true, 0, Math.PI * 2);
        this.coneMesh = new THREE.Mesh( cone, boxMaterial );
        
        this.coneMesh.rotation.x = 0;
        this.coneMesh.position.z = this.coneDisplacement.z;

        //this.coneMesh.scale.z = this.coneScale.z;

    }*/

    buildPolyhedron() {

        let boxMaterial = new THREE.MeshPhongMaterial({ color: "#ffff77", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        var vertices = [
            new THREE.Vector3(-1, -1, -1),
            new THREE.Vector3(1, -1, -1),
            new THREE.Vector3(1, 1, -1),
            new THREE.Vector3(-1, 1, -1),
            new THREE.Vector3(0, 0, 1) // Apex vertex
        ];

        // Define the indices of the faces
       var indices = [
        0, 1, 2,
        0, 2, 3,
        0, 1, 4,
        1, 2, 4,
        2, 3, 4,
        3, 0, 4
      ];

      let radius = 1.5;

        // Create Polyhedron

        let poly = new THREE.PolyhedronGeometry(vertices, indices, radius, 0);
        this.polyMesh = new THREE.Mesh( poly, boxMaterial );
        
        this.polyMesh.rotation.x = 0;
        this.polyMesh.position.z = this.polyDisplacement.z;

        //this.coneMesh.scale.z = this.coneScale.z;

    }

    /**
     * builds the box mesh with material assigned
     */
    buildWalls() {    
        let floor = new THREE.PlaneGeometry( 30, 30 );
        this.floorMesh = new THREE.Mesh( floor, this.floorMaterial );
        this.floorMesh.rotation.x = -Math.PI / 2;
        this.floorMesh.position.y = -15;
        this.app.scene.add( this.floorMesh );

        let rightWall = new THREE.PlaneGeometry( 30, 30 );
        this.rightWallMesh = new THREE.Mesh( rightWall, this.wallMaterial ); // rightWallMaterial TBD
        this.rightWallMesh.rotation.x = -0;
        this.rightWallMesh.position.x = 0;
        this.rightWallMesh.position.y = 0;
        this.rightWallMesh.position.z = -15;
        this.app.scene.add( this.rightWallMesh );

        let backWall = new THREE.PlaneGeometry( 30, 30 );
        this.backWallMesh = new THREE.Mesh( backWall, this.wallMaterial ); // backWallMaterial TBD
        this.backWallMesh.rotation.y = Math.PI / 2;
        this.backWallMesh.position.x = -15;
        this.backWallMesh.position.y = 0;
        this.backWallMesh.position.z = 0;
        this.app.scene.add( this.backWallMesh );

        let leftWall = new THREE.PlaneGeometry( 30, 30 );
        this.leftWallMesh = new THREE.Mesh( leftWall, this.wallMaterial ); // leftWallMaterial TBD
        this.leftWallMesh.rotation.y = Math.PI;
        this.leftWallMesh.position.x = 0;
        this.leftWallMesh.position.y = 0;
        this.leftWallMesh.position.z = 15;
        this.app.scene.add( this.leftWallMesh );        

        let frontWall = new THREE.PlaneGeometry( 30, 30 );
        this.frontWallMesh = new THREE.Mesh( frontWall, this.wallMaterial ); // frontWallMaterial TBD
        this.frontWallMesh.rotation.y = -Math.PI / 2;
        this.frontWallMesh.position.x = 15;
        this.frontWallMesh.position.y = 0;
        this.frontWallMesh.position.z = 0;
        this.app.scene.add( this.frontWallMesh );
    }

    buildTable() {

        // Create table top

        let boxMaterial = new THREE.MeshPhongMaterial({ color: "#ffff77", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        let box = new THREE.BoxGeometry( 10, 0.5 , 10);
        this.boxMesh = new THREE.Mesh( box, boxMaterial );

        this.boxMesh.position.y = 0.25;


        // Create Cylinders

        let cylinderMaterial = new THREE.MeshPhongMaterial({ color: "#905103", 
        specular: "#000000", emissive: "#000000", shininess: 90 });
        let cylinder = new THREE.CylinderGeometry(0.5, 0.5, 5);
        
        this.cylinderMesh1 = new THREE.Mesh( cylinder, cylinderMaterial );
        
        this.cylinderMesh1.position.x = 4;
        this.cylinderMesh1.position.y = -2.5;
        this.cylinderMesh1.position.z = 4;
        this.app.scene.add( this.cylinderMesh1 );

        this.cylinderMesh2 = new THREE.Mesh( cylinder, cylinderMaterial );
        this.cylinderMesh2.position.x = -4;
        this.cylinderMesh2.position.y = -2.5;
        this.cylinderMesh2.position.z = 4;
        this.app.scene.add( this.cylinderMesh2 );

        this.cylinderMesh3 = new THREE.Mesh( cylinder, cylinderMaterial );
        this.cylinderMesh3.position.x = -4;
        this.cylinderMesh3.position.y = -2.5;
        this.cylinderMesh3.position.z = -4;
        this.app.scene.add( this.cylinderMesh3 );

        this.cylinderMesh4 = new THREE.Mesh( cylinder, cylinderMaterial );
        this.cylinderMesh4.position.x = 4;
        this.cylinderMesh4.position.y = -2.5;
        this.cylinderMesh4.position.z = -4;
        this.app.scene.add( this.cylinderMesh4 );
        

    }

    buildCake() {

        // Create dish
        
        let dishMaterial = new THREE.MeshPhongMaterial({ color: "#ffffda", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        let dish = new THREE.CylinderGeometry( 3, 3 , 0.2);
        this.dishMesh = new THREE.Mesh( dish, dishMaterial );

        this.dishMesh.position.y = -0.9;


        // Create cake 

        let cakeMaterial = new THREE.MeshPhongMaterial({ color: "#ffc0cb", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        let cake = new THREE.CylinderGeometry( 2, 2 , 1.8, 32, 3, false, 0, 2 * Math.PI - Math.PI/6);
        this.cakeMesh = new THREE.Mesh( cake, cakeMaterial );


        let square1 = new THREE.PlaneGeometry( 2, 1.8);
        this.square1Mesh = new THREE.Mesh( square1, cakeMaterial );

        this.square1Mesh.position.z = 1;
        this.square1Mesh.rotation.y = -Math.PI/2;

        let square2 = new THREE.PlaneGeometry( 2, 1.8);
        this.square2Mesh = new THREE.Mesh( square2, cakeMaterial );

        this.square2Mesh.position.x = -0.5;
        this.square2Mesh.position.z = 0.87;


        this.square2Mesh.rotation.y = Math.PI/2 - Math.PI/6;





        // Create candle

        let cylinderMaterial = new THREE.MeshPhongMaterial({ color: "#ffffff", 
        specular: "#000000", emissive: "#000000", shininess: 90 });
        let cylinder = new THREE.CylinderGeometry( 0.15, 0.15 , 1, 32, 3, false, 0, Math.PI * 2);
        
        this.candleMesh = new THREE.Mesh( cylinder, cylinderMaterial );
        
        this.candleMesh.position.x = 0;
        this.candleMesh.position.y = 1.4;
        this.candleMesh.position.z = 0;        

        // Create flame

        let flameMaterial = new THREE.MeshPhongMaterial({ color: "#e25822", 
        specular: "#000000", emissive: "#000000", shininess: 90 });

        let flame_below = new THREE.ConeGeometry( 0.13, 0.1);
        this.flame_below_Mesh = new THREE.Mesh( flame_below, flameMaterial );
        this.flame_below_Mesh.rotation.x = Math.PI;
        this.flame_below_Mesh.position.y = 2;

        
        let flame_above = new THREE.ConeGeometry( 0.13, 0.27);
        this.flame_above_Mesh = new THREE.Mesh( flame_above, flameMaterial );
        this.flame_above_Mesh.position.y = 2.18;

        

    }






    /**
     * initializes the contents
     */
    init() {
       
        // create once 
        if (this.axis === null) {
            // create and attach the axis to the scene
            this.axis = new MyAxis(this)
            this.app.scene.add(this.axis)
        }

        // add a point light on top of the model
        const pointLight = new THREE.PointLight( 0xffffff, 500, 0 );
        pointLight.position.set( 0, 20, 0 );
        this.app.scene.add( pointLight );

        // add a point light helper for the previous point light
        const sphereSize = 0.5;
        const pointLightHelper = new THREE.PointLightHelper( pointLight, sphereSize );
        this.app.scene.add( pointLightHelper );

        // add an ambient light
        const ambientLight = new THREE.AmbientLight( 0x6f6f6f );
        this.app.scene.add( ambientLight );

        //this.buildCylinder()
        //this.buildCone()
        //this.buildPolyhedron()
        
        // Create a Plane Mesh with basic material
        /*let plane = new THREE.PlaneGeometry( 10, 10 );
        this.planeMesh = new THREE.Mesh( plane, this.planeMaterial );
        this.planeMesh.rotation.x = -Math.PI / 2;
        this.planeMesh.position.y = -0;
        this.app.scene.add( this.planeMesh );*/



        this.buildWalls()

        const group = new THREE.Group();
        group.add(this.backWallMesh);
        group.add(this.rightWallMesh);
        group.add(this.frontWallMesh);
        group.add(this.leftWallMesh);
        group.add(this.floorMesh);
        group.position.set(0, 10, 0);
        this.app.scene.add(group);


        // ADD TO TABLE GROUP LATER
        this.buildCake()
        const cakeGroup = new THREE.Group();
        cakeGroup.add(this.square1Mesh);
        cakeGroup.add(this.square2Mesh);
        cakeGroup.add(this.cakeMesh);
        cakeGroup.add(this.candleMesh);
        cakeGroup.add(this.dishMesh);
        cakeGroup.add(this.flame_below_Mesh);
        cakeGroup.add(this.flame_above_Mesh);


        cakeGroup.position.set(0, 1.5, 0);


        this.buildTable()

        // ADD TO TABLE GROUP LATER
        this.buildCake()

        const tableGroup = new THREE.Group();
        tableGroup.add(this.cylinderMesh1);
        tableGroup.add(this.cylinderMesh2);
        tableGroup.add(this.cylinderMesh3);
        tableGroup.add(this.cylinderMesh4);
        tableGroup.add(this.boxMesh);
        tableGroup.add(cakeGroup);
        tableGroup.position.set(0, 0, 0);
        this.app.scene.add(tableGroup);

        
        

    }
    
    /**
     * updates the diffuse plane color and the material
     * @param {THREE.Color} value 
     */
    updateDiffusePlaneColor(value) {
        this.diffusePlaneColor = value
        this.planeMaterial.color.set(this.diffusePlaneColor)
    }
    /**
     * updates the specular plane color and the material
     * @param {THREE.Color} value 
     */
    updateSpecularPlaneColor(value) {
        this.specularPlaneColor = value
        this.planeMaterial.specular.set(this.specularPlaneColor)
    }
    /**
     * updates the plane shininess and the material
     * @param {number} value 
     */
    updatePlaneShininess(value) {
        this.planeShininess = value
        this.planeMaterial.shininess = this.planeShininess
    }
    
    /**
     * rebuilds the box mesh if required
     * this method is called from the gui interface
     */
    rebuildBox() {
        // remove boxMesh if exists
        if (this.boxMesh !== undefined && this.boxMesh !== null) {  
            this.app.scene.remove(this.boxMesh)
        }
        this.buildBox();
        this.lastBoxEnabled = null
    }
    
    /**
     * updates the box mesh if required
     * this method is called from the render method of the app
     * updates are trigered by boxEnabled property changes
     */
    updateBoxIfRequired() {
        if (this.boxEnabled !== this.lastBoxEnabled) {
            this.lastBoxEnabled = this.boxEnabled
            if (this.boxEnabled) {
                this.app.scene.add(this.boxMesh)
            }
            else {
                this.app.scene.remove(this.boxMesh)
            }
        }
    }


    rebuildCylinder() {
        // remove cylinderMesh if exists
        if (this.cylinderMesh !== undefined && this.cylinderMesh !== null) {  
            this.app.scene.remove(this.cylinderMesh)
        }
        this.buildCylinder();
        this.lastCylinderEnabled = null
    }
    
    /**
     * updates the box mesh if required
     * this method is called from the render method of the app
     * updates are trigered by boxEnabled property changes
     */
    updateCylinderIfRequired() {
        if (this.cylinderEnabled !== this.lastCylinderEnabled) {
            this.lastCylinderEnabled = this.cylinderEnabled
            if (this.cylinderEnabled) {
                this.app.scene.add(this.cylinderMesh)
            }
            else {
                this.app.scene.remove(this.cylinderMesh)
            }
        }
    }


    rebuildCone() {
        // remove cylinderMesh if exists
        if (this.coneMesh !== undefined && this.coneMesh !== null) {  
            this.app.scene.remove(this.coneMesh)
        }
        this.buildCone();
        this.lastConeEnabled = null
    }
    
    /**
     * updates the box mesh if required
     * this method is called from the render method of the app
     * updates are trigered by boxEnabled property changes
     */
    updateConeIfRequired() {
        if (this.coneEnabled !== this.lastConeEnabled) {
            this.lastConeEnabled = this.coneEnabled
            if (this.coneEnabled) {
                this.app.scene.add(this.coneMesh)
            }
            else {
                this.app.scene.remove(this.coneMesh)
            }
        }
    }


    rebuildPoly() {
        // remove cylinderMesh if exists
        if (this.polyMesh !== undefined && this.polyMesh !== null) {  
            this.app.scene.remove(this.polyMesh)
        }
        this.buildPoly();
        this.lastPolyEnabled = null
    }
    
    /**
     * updates the box mesh if required
     * this method is called from the render method of the app
     * updates are trigered by boxEnabled property changes
     */
    updatePolyIfRequired() {
        if (this.polyEnabled !== this.lastPolyEnabled) {
            this.lastPolyEnabled = this.polyEnabled
            if (this.polyEnabled) {
                this.app.scene.add(this.polyMesh)
            }
            else {
                this.app.scene.remove(this.polyMesh)
            }
        }
    }

    /**
     * updates the contents
     * this method is called from the render method of the app
     * 
     */
    update() {
        // check if box mesh needs to be updated
        this.updateBoxIfRequired()
        this.updateCylinderIfRequired()
        this.updateConeIfRequired()
        this.updatePolyIfRequired()
 
    }



}

export { MyContents };