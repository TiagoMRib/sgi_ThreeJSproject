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

        // objects build functions
        this.contentBuilder = new MyContentBuilder();

        // MATERIALSS
        this.materialsBuilder = new MyMaterials();
        this.selectedTexturee = 'Beach';

        // light attributes
        this.lightcolor = 0xffffff;
        this.lightintensity = 350;
        this.power = 'On';

        // curve attributes
        this.builder = new MyNurbsBuilder()
        this.small_jar_meshes = []
        this.big_jar_meshes = []

    }     
  

    /**
     * initializes the contents
     */
    init() {
       
      // show axis
      /*if (this.axis === null) {
          this.axis = new MyAxis(this)
          this.app.scene.add(this.axis)
      }*/

      // build light
      this.light = this.contentBuilder.buildLight();
      this.app.scene.add(this.light);


      // build table and elements
      let flowerGroup = this.contentBuilder.buildFlower();
      this.app.scene.add(flowerGroup);

      this.cakeGroup = this.contentBuilder.buildCake()
      this.cakeGroup.rotation.y = Math.PI / 4;

      this.table = this.contentBuilder.buildTable()
      const tableGroup = new THREE.Group();
      tableGroup.add(this.table);
      tableGroup.add(this.cakeGroup);
      tableGroup.position.set(0, 0, 0);
      this.app.scene.add(tableGroup);

      let spiralSpringObj = this.contentBuilder.buildSpiralSpring();
      this.app.scene.add(spiralSpringObj);

      let journalMesh = this.contentBuilder.buildJournalSurface();
      this.app.scene.add(journalMesh);

      let small_jar_group = this.contentBuilder.buildSmallJarSurface();
      small_jar_group.add(flowerGroup);
      this.app.scene.add(small_jar_group);


      // build walls and its elements 
      let carpaintingGroup = this.contentBuilder.buildCarocha(); 
      this.app.scene.add(carpaintingGroup);
      
      let windowGroup = this.contentBuilder.buildWindow()
      let planesGroup = this.contentBuilder.buildWalls()
      let picturesGroup = this.contentBuilder.buildPictures()
      let doorMesh = this.contentBuilder.buildDoor();        
      
      const wallsGroup = new THREE.Group();
      wallsGroup.add(planesGroup);
      wallsGroup.add(doorMesh);
      wallsGroup.add(windowGroup);
      wallsGroup.add(picturesGroup);
      wallsGroup.position.set(0, 10, 0); 
      this.app.scene.add(wallsGroup);

      
      // build other scene objects
      this.chair1 = this.contentBuilder.buildChair()
      this.chair2 = this.contentBuilder.buildChair()

      this.chair1.position.set(0, -2, 10);
      this.chair1.rotation.y = Math.PI / 4;
      this.app.scene.add(this.chair1);

      this.chair2.position.set(0, -2, -10);
      this.chair2.rotation.y = - Math.PI;
      this.app.scene.add(this.chair2);

      let lampGroup = this.contentBuilder.buildLamp();
      this.app.scene.add(lampGroup);

      this.balloonGroup = this.contentBuilder.buildBalloon();
      this.balloonGroup.position.set(8,10,-10);
      this.app.scene.add(this.balloonGroup);

      this.chest = this.contentBuilder.buildChest(); // baú
      this.chest.position.set(-28, -3, -10);
      this.chest.rotation.y = Math.PI / 2
      this.app.scene.add(this.chest); 

      this.footballMesh = this.contentBuilder.buildBall();  
      this.footballMesh.position.set(-23, -4, -2);
      this.app.scene.add(this.footballMesh);

      this.poleLamp = this.contentBuilder.buildPoleLamp();
      this.poleLamp.position.set(-24,-5, 8);
      this.app.scene.add(this.poleLamp);

      let big_jar_group = this.contentBuilder.buildBigJarSurface(); 
      this.app.scene.add(big_jar_group);


      this.app.scene.traverse(function (object) {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        })        

    }

    // light folder updates
    updateLightColor(color) {
        this.contentBuilder.lightcolor = color;
        this.contentBuilder.lampLight.color.set(color); // Update the light color
        this.contentBuilder.visual.color.set(color);
    }
    
    updateLightIntensity(intensity) {
        this.contentBuilder.lightintensity = intensity;
        this.contentBuilder.lampLight.intensity = intensity; // Update the light intensity
        this.contentBuilder.visual.intensity = intensity; // Update the light intensity
    }


    // window folder updates
    changeTexture(textureName) {

      let path = null;
      // Replace 'yourObject' with the actual variable representing your object
      switch (textureName) {
        case 'Beach':
          path = 'textures/window.jpg'
          break;
        case 'Desert':
          path = 'textures/window2.jpg'
          break;
        case 'Tundra':
          path = 'textures/window3.jpg'
          break;
        case 'City':
              path = 'textures/window4.jpg'
              break;
        default:
          path = 'textures/window.jpg'
          // Handle default case or do nothing
      }
      this.contentBuilder.windowTexture = new THREE.TextureLoader().load(path);

      this.contentBuilder.windowMesh.material = this.materialsBuilder.build_MeshPhongMaterial2(
          0xFFFFFF, 0xFFFFFF, 0x000000, 10, this.contentBuilder.windowTexture);
      this.contentBuilder.windowMesh.material.needsUpdate = true;

    }

    changeLightPower(power) {
      
      this.contentBuilder.power = power;

      if (power == 'On') {
        this.contentBuilder.sphereLampMesh.material = this.materialsBuilder.build_MeshPhongMaterial5(
          0xffff77, true, 0.8, 0xffff77);
        this.contentBuilder.floorLampLight.intensity = 100;
        
      }
      else {
        this.contentBuilder.sphereLampMesh.material = this.materialsBuilder.build_MeshPhongMaterial5(
          0xffff77, true, 0.8, 0x000000);
        this.contentBuilder.floorLampLight.intensity = 0;
      }
      this.contentBuilder.sphereLampMesh.material.needsUpdate = true;

    }


    /**
     * updates the contents
     * this method is called from the render method of the app
     * 
     */
    update() {}


}

export { MyContents };