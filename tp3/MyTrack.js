import * as THREE from 'three';
import {MyContentBuilder} from './MyContentBuilder.js';
/**
 *  This class contains the contents of out application
 */
class MyTrack  {

    /**
       constructs the object
       @param {MyApp} app The application object
    */ 
    constructor(app) {
        this.app = app
        this.builder = new MyContentBuilder(this.app);

        this.path = [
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
      ]
    }

    /**
     * initializes the contents
     */
    init() {

        

    }

    buildCurve(track, material) {
        let materials = this.createCurveMaterialsTextures(material);
        return this.createCurveObjects(track, materials);
      }

    createCurveMaterialsTextures(material) {
        
        let wireframeMaterial = new THREE.MeshBasicMaterial({
            color: 0x0000ff,
            opacity: 0.3,
            wireframe: true,
            transparent: true,
        });

        let lineMaterial = new THREE.LineBasicMaterial({ color: 0xff0000 });

        return { material: material, wireframeMaterial: wireframeMaterial, lineMaterial: lineMaterial};
    }

    createCurveObjects(track, materials) {
        let geometry = new THREE.TubeGeometry(
          track.path, //curve
          track.segments,
          track.width,
          3,
          track.closedCurve
        );

        let mesh = new THREE.Mesh(geometry, materials.material);
        let wireframe = new THREE.Mesh(geometry, materials.wireframeMaterial);
    
        let sampledPoints = track.path.getPoints(track.segments);
        let bGeometry = new THREE.BufferGeometry().setFromPoints(sampledPoints);
    
        // Create the final object to add to the scene
        let curve_line_obj = new THREE.Line(bGeometry, materials.lineMaterial);
    
        let curve = new THREE.Group();
    
        mesh.visible = track.showMesh;
        wireframe.visible = track.showWireframe;
        curve_line_obj.visible = track.showLine;
    
        curve.add(mesh);
        curve.add(wireframe);
        curve.add(curve_line_obj);
    
        curve.scale.set(track.scale[0], track.scale[1], track.scale[2]);
        curve.rotateZ(Math.PI)


        return curve
        
      }

    buildTrack() {
        this.track = {
            segments: 100,
            width: 1,
            scale: [2,0.1,2], 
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

        const trackTex = new THREE.TextureLoader().load("./scenes/t01g03/textures/track.jpg");
        let trackMaterial = new THREE.MeshBasicMaterial({ map: trackTex });
        trackMaterial.map.repeat.set(6, 3);
        trackMaterial.map.wrapS = THREE.RepeatWrapping;
        trackMaterial.map.wrapT = THREE.RepeatWrapping;        
      
        this.curve = this.buildCurve(this.track, trackMaterial);
    
        this.app.scene.add(this.curve);
    }

}
export {MyTrack};
