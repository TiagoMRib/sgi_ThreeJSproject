import * as THREE from "three";
import { MyAxis } from "./MyAxis.js";
import { MyContentBuilder } from "./MyContentsBuilder.js";

/**
 *  This class contains the contents of out application
 */
class MyContents {
  /**
       constructs the object
       @param {MyApp} app The application object
    */
  constructor(app) {
    this.app = app;
    this.axis = null;
    this.builder = new MyContentBuilder(this.app);


  }
  /**
   * initializes the contents
   */
  init() {
    // create once
    if (this.axis === null) {
      // create and attach the axis to the scene
      this.axis = new MyAxis(this);
      this.app.scene.add(this.axis);
    }

    // add a point light on top of the model
    const pointLight = new THREE.PointLight(0xffffff, 500, 0);
    pointLight.position.set(0, 20, 0);
    this.app.scene.add(pointLight);

    // add a point light helper for the previous point light
    const sphereSize = 0.5;
    const pointLightHelper = new THREE.PointLightHelper(pointLight, sphereSize);
    this.app.scene.add(pointLightHelper);

    // add an ambient light
    const ambientLight = new THREE.AmbientLight(0x555555);
    this.app.scene.add(ambientLight);




    this.track = {
      segments: 100,
      width: 1,
      scale: [2,1,2], 
      textureRepeat: 1,
      showWireframe: false,
      showMesh: true,
      showLine: true,
      closedCurve: true,
      path: new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 2),

        new THREE.Vector3(0, 0, 1),
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(5, 0, 0),
        new THREE.Vector3(6, 0, 1),
        new THREE.Vector3(6, 0, 2),
        new THREE.Vector3(5, 0, 3),
        new THREE.Vector3(4, 0, 4),
        new THREE.Vector3(4, 0, 5),
        new THREE.Vector3(5, 0, 6),
        new THREE.Vector3(6, 0, 6),
        new THREE.Vector3(7, 0, 7),
        new THREE.Vector3(7, 0, 9),
        new THREE.Vector3(6, 0, 10),
        new THREE.Vector3(5, 0, 11),
        new THREE.Vector3(2, 0, 11),
        new THREE.Vector3(0, 0, 10),

        new THREE.Vector3(0, 0, 2)
    ])             
    };

    this.curve = this.builder.buildCurve(this.track);

    this.app.scene.add(this.curve);
  }



  update() {}
}

export { MyContents };
