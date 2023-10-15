import * as THREE from 'three';
import { MyAxis } from './MyAxis.js';
import { MyNurbsBuilder } from './MyNurbsBuilder.js';
import { MyMaterials } from './MyMaterials.js';
import { MyContentBuilder } from './MyContentBuilder.js'

import { RectAreaLightHelper } from 'three/addons/helpers/RectAreaLightHelper.js';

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

        //light related attributes
        this.light = null
        this.lightcolor = 0xffffff;
        this.lightintensity = 350

        

        this.mapSize = 4094

        // box related attributes
        this.boxMesh = null
        this.boxMeshSize = 1.0
        this.boxEnabled = true
        this.lastBoxEnabled = null
        this.boxDisplacement = new THREE.Vector3(0, 0, 2)
        //this.boxScale = new THREE.Vector3(1, 1, 2)

        this.contentBuilder = new MyContentBuilder();

        // MATERIALSS
        this.materialsBuilder = new MyMaterials();


        

        // plane related attributes
        this.diffusePlaneColor = "#00ffff"
        this.specularPlaneColor = "#777777"
        this.planeShininess = 30
        this.planeMaterial = this.materialsBuilder.build_MeshPhongMaterial1(this.diffusePlaneColor , this.specularPlaneColor, 0x000000, this.planeShininess);


        // plane related attributes
        //texture
        this.planeTexture = new THREE.TextureLoader().load('textures/feup_b.jpg');
        this.planeTexture.wrapS = THREE.RepeatWrapping;
        this.planeTexture.wrapT = THREE.RepeatWrapping;

        // curve attributes
        this.builder = new MyNurbsBuilder()
        this.small_jar_meshes = []
        this.big_jar_meshes = []

    }     

    
    // try to move this later
    buildLamp() {

        let lampMaterial = this.materialsBuilder.build_MeshPhongMaterial3(
            "#B87333", "#FFD700", "#000000", 90, THREE.DoubleSide)
        
        let lamp = new THREE.ConeGeometry( 4, 2, 32, 1, true);
        this.lamp_Mesh = new THREE.Mesh( lamp, lampMaterial );
        this.lamp_Mesh.position.set(0,23,0);

        // create a target for the spotlight
        this.lampTarget = new THREE.Object3D();
        this.lampTarget.position.set(0, -10, 0); // set the position of the target



        // add a spotlight on top of the model
        this.lampLight = new THREE.SpotLight(this.lightcolor, this.lightintensity, 0, 1/5 * Math.PI, 0.2, 2);
        this.lampLight.position.set( 0, 22, 0);

        this.lampLight.castShadow = true;

        this.lampLight.shadow.mapSize.width = this.mapSize;

        this.lampLight.shadow.mapSize.height = this.mapSize;

        this.visual = new THREE.PointLight(0xffff00, 350, 5, 2);
        this.visual.position.set( 0, 22.5, 0);

                
        
        
        // set the target of the spotlight
        this.lampLight.target = this.lampTarget;

        // add a point light helper for the previous point light
        //this.lampLightHelper = new THREE.SpotLightHelper( this.lampLight);


        //////////////// DEBUG SHADOWS

        //const cameraHelper = new THREE.CameraHelper(this.lampLight.shadow.camera);
        //this.app.scene.add(cameraHelper);


    }

    
   

    /**
     * initializes the contents
     */
    init() {
       
        if (this.axis === null) {
            // create and attach the axis to the scene
            this.axis = new MyAxis(this)
            //this.app.scene.add(this.axis)
        }

        this.light = this.contentBuilder.buildLight();
        this.app.scene.add(this.light);

        let flowerGroup = this.contentBuilder.buildFlower();
        this.app.scene.add(flowerGroup);

        let carpaintingGroup = this.contentBuilder.buildCarocha(); 
        this.app.scene.add(carpaintingGroup);

        let planesGroup = this.contentBuilder.buildWalls()
        let windowGroup = this.contentBuilder.buildWindow()
        let picturesGroup = this.contentBuilder.buildPictures()
        let doorMesh = this.contentBuilder.buildDoor();        
        
        const wallsGroup = new THREE.Group();
        wallsGroup.add(planesGroup);
        wallsGroup.add(doorMesh);
        wallsGroup.add(windowGroup);
        wallsGroup.add(picturesGroup);
        wallsGroup.position.set(0, 10, 0); 
        this.app.scene.add(wallsGroup);

        this.cakeGroup = this.contentBuilder.buildCake()
        this.cakeGroup.rotation.y = Math.PI / 4;

        this.table = this.contentBuilder.buildTable()
        const tableGroup = new THREE.Group();
        tableGroup.add(this.table);
        tableGroup.add(this.cakeGroup);
        tableGroup.position.set(0, 0, 0);
        this.app.scene.add(tableGroup);

        this.chair1 = this.contentBuilder.buildChair()
        this.chair2 = this.contentBuilder.buildChair()

        this.chair1.position.set(0, -2, 10);
        this.chair1.rotation.y = Math.PI / 4;
        this.app.scene.add(this.chair1);

        this.chair2.position.set(0, -2, -10);
        this.chair2.rotation.y = - Math.PI;
        this.app.scene.add(this.chair2);

        this.buildLamp();
        const lampGroup = new THREE.Group();
        lampGroup.add(this.lamp_Mesh);
        lampGroup.add(this.lampLight);
        lampGroup.add(this.lampTarget);
        //lampGroup.add(this.lampLightHelper);
        lampGroup.add(this.visual);
        this.app.scene.add(lampGroup);

        this.balloonGroup = this.contentBuilder.buildBalloon();
        this.balloonGroup.position.set(8,10,-10);
        this.app.scene.add(this.balloonGroup);

        this.chest = this.contentBuilder.buildChest();
        this.chest.position.set(-28, -3, -10);
        this.chest.rotation.y = Math.PI / 2
        this.app.scene.add(this.chest);

        this.footballMesh = this.contentBuilder.buildBall();  
        this.footballMesh.position.set(-23, -4, 0);
        this.app.scene.add(this.footballMesh);

        this.poleLamp = this.contentBuilder.buildPoleLamp();
        this.poleLamp.position.set(-23,-5, 4);
        this.app.scene.add(this.poleLamp);






        // --------------- Curves ----------------
        this.cubicBezierCurve = null;

        // number of samples to use for the curves (not for polyline)
        this.numberOfSamples = 6;

        // hull material and geometry
        this.hullMaterial = this.materialsBuilder.build_MeshBasicMaterial(0xffffff, 0.70, true);   
        

        let journalMesh = this.contentBuilder.buildJournalSurface();
        this.app.scene.add(journalMesh);

        let small_jar_group = this.contentBuilder.buildSmallJarSurface();
        small_jar_group.add(flowerGroup);
        this.app.scene.add(small_jar_group);
        
        let big_jar_group = this.contentBuilder.buildBigJarSurface(); 
        this.app.scene.add(big_jar_group);



        this.app.scene.traverse(function (object) {
            if (object instanceof THREE.Mesh) {
              object.castShadow = true;
              object.receiveShadow = true;
            }
          })

        // curve recomputation
        //this.recompute();

    }

    drawHull(position, points, rotation_x) {
        const geometry = new THREE.BufferGeometry().setFromPoints( points );
        let line = new THREE.Line( geometry, this.hullMaterial );

        // set initial position
        line.position.set(position.x,position.y,position.z)
        line.rotation.x = rotation_x

        this.app.scene.add( line );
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

    updateLightColor(color) {
        this.lightcolor = color;
        this.lampLight.color.set(color); // Update the light color
        this.visual.color.set(color);
    }
    
    updateLightIntensity(intensity) {
        this.lightintensity = intensity;
        this.lampLight.intensity = intensity; // Update the light intensity
    }

    changeTexture(textureName) {

        let path = null;
        // Replace 'yourObject' with the actual variable representing your object
        switch (textureName) {
          case 'texture1':
            path = 'textures/window.jpg'
            break;
          case 'texture2':
            path = 'textures/window2.jpg'
            break;
          case 'texture3':
            path = 'textures/window3.jpg'
            break;
          case 'texture4':
                path = 'textures/window4.jpg'
                break;
          default:
            path = 'textures/window.jpg'
            // Handle default case or do nothing
        }
        this.windowTexture = new THREE.TextureLoader().load(path);

        this.windowMesh.material = this.materialsBuilder.build_MeshPhongMaterial2(0xFFFFFF, 0xFFFFFF, 0x000000, 10, this.windowTexture);
        this.windowMesh.material.needsUpdate = true;

      }


    /**
     * updates the contents
     * this method is called from the render method of the app
     * 
     */
    update() {

 
    }



}

export { MyContents };