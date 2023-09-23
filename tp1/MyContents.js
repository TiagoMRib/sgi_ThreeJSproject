import * as THREE from 'three';
import { MyAxis } from '../../sgi-tp1-base-main/MyAxis.js';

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
            specular: this.diffusePlaneColor, emissive: "#000000", shininess: this.planeShininess })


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
    }

    /**
     * builds the box mesh with material assigned
     */
    buildBox() {    
        let boxMaterial = new THREE.MeshPhongMaterial({ color: "#ffff77", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        // Create a Cube Mesh with basic material
        let box = new THREE.BoxGeometry(  this.boxMeshSize,  this.boxMeshSize,  this.boxMeshSize );
        this.boxMesh = new THREE.Mesh( box, boxMaterial );
        
        this.boxMesh.rotation.x = 0;
        this.boxMesh.position.z = this.boxDisplacement.z;

        //this.boxMesh.scale.z = this.boxScale.z;

        //this.boxMesh.position.y = this.boxDisplacement.y;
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

    buildCone() {

        let boxMaterial = new THREE.MeshPhongMaterial({ color: "#ffff77", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        // Create Cylinder

        let cone = new THREE.ConeGeometry(3, 10, 32, 10, true, 0, Math.PI * 2);
        this.coneMesh = new THREE.Mesh( cone, boxMaterial );
        
        this.coneMesh.rotation.x = 0;
        this.coneMesh.position.z = this.coneDisplacement.z;

        //this.coneMesh.scale.z = this.coneScale.z;

    }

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
        const ambientLight = new THREE.AmbientLight( 0x555555 );
        this.app.scene.add( ambientLight );

        this.buildBox()

        this.buildCylinder()

        this.buildCone()

        this.buildPolyhedron()
        
        // Create a Plane Mesh with basic material
        
        let plane = new THREE.PlaneGeometry( 10, 10 );
        this.planeMesh = new THREE.Mesh( plane, this.planeMaterial );
        this.planeMesh.rotation.x = -Math.PI / 2;
        this.planeMesh.position.y = -0;
        this.app.scene.add( this.planeMesh );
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

        // sets the box mesh position based on the displacement vector
        
        this.boxMesh.position.x = this.boxDisplacement.x
        this.boxMesh.position.y = this.boxDisplacement.y
        this.boxMesh.position.z = this.boxDisplacement.z
 
    }



}

export { MyContents };