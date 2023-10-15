import { GUI } from 'three/addons/libs/lil-gui.module.min.js';
import { MyApp } from './MyApp.js';
import { MyContents } from './MyContents.js';

/**
    This class customizes the gui interface for the app
*/
class MyGuiInterface  {

    /**
     * 
     * @param {MyApp} app The application object 
     */
    constructor(app) {
        this.app = app
        this.datgui =  new GUI();
        this.contents = null
    }

    /**
     * Set the contents object
     * @param {MyContents} contents the contents objects 
     */
    setContents(contents) {
        this.contents = contents
    }

    /**
     * Initialize the gui interface
     */
    init() {
        /*
        // add a folder to the gui interface for the box
        const boxFolder = this.datgui.addFolder( 'Box' );
        // note that we are using a property from the contents object 
        boxFolder.add(this.contents, 'boxMeshSize', 0, 10).name("size").onChange( () => { this.contents.rebuildBox() } );
        boxFolder.add(this.contents, 'boxEnabled', true).name("enabled");
        boxFolder.add(this.contents.boxDisplacement, 'x', -5, 5)
        boxFolder.add(this.contents.boxDisplacement, 'y', -5, 5)
        boxFolder.add(this.contents.boxDisplacement, 'z', -5, 5)
        boxFolder.open()
        
        const data = {  
            'diffuse color': this.contents.diffusePlaneColor,
            'specular color': this.contents.specularPlaneColor,
        };

        // add a folder to the gui interface for the cylinder
        const cylinderFolder = this.datgui.addFolder( 'cylinder' );
        // note that we are using a property from the contents object 
        cylinderFolder.add(this.contents, 'cylinderMeshSize', 0, 10).name("size").onChange( () => { this.contents.rebuildCylinder() } );
        cylinderFolder.add(this.contents, 'cylinderEnabled', true).name("enabled");
        cylinderFolder.add(this.contents.cylinderDisplacement, 'x', -5, 5)
        cylinderFolder.add(this.contents.cylinderDisplacement, 'y', -5, 5)
        cylinderFolder.add(this.contents.cylinderDisplacement, 'z', -5, 5)
        cylinderFolder.open()
        
        const cydata = {  
            'diffuse color': this.contents.diffusePlaneColor,
            'specular color': this.contents.specularPlaneColor,
        };

        // add a folder to the gui interface for the cone
        const coneFolder = this.datgui.addFolder( 'cone' );
        // note that we are using a property from the contents object 
        coneFolder.add(this.contents, 'coneMeshSize', 0, 10).name("size").onChange( () => { this.contents.rebuildCone() } );
        coneFolder.add(this.contents, 'coneEnabled', true).name("enabled");
        coneFolder.add(this.contents.coneDisplacement, 'x', -5, 5)
        coneFolder.add(this.contents.coneDisplacement, 'y', -5, 5)
        coneFolder.add(this.contents.coneDisplacement, 'z', -5, 5)
        coneFolder.open()
        
        const conedata = {  
            'diffuse color': this.contents.diffusePlaneColor,
            'specular color': this.contents.specularPlaneColor,
        };

        // add a folder to the gui interface for the polythingy
        const polyFolder = this.datgui.addFolder( 'poly' );
        // note that we are using a property from the contents object 
        polyFolder.add(this.contents, 'polyMeshSize', 0, 10).name("size").onChange( () => { this.contents.rebuildPoly() } );
        polyFolder.add(this.contents, 'polyEnabled', true).name("enabled");
        polyFolder.add(this.contents.polyDisplacement, 'x', -5, 5)
        polyFolder.add(this.contents.polyDisplacement, 'y', -5, 5)
        polyFolder.add(this.contents.polyDisplacement, 'z', -5, 5)
        polyFolder.open()
        
        const polydata = {  
            'diffuse color': this.contents.diffusePlaneColor,
            'specular color': this.contents.specularPlaneColor,
        };

        // adds a folder to the gui interface for the plane
        const planeFolder = this.datgui.addFolder( 'Plane' );
        planeFolder.addColor( data, 'diffuse color' ).onChange( (value) => { this.contents.updateDiffusePlaneColor(value) } );
        planeFolder.addColor( data, 'specular color' ).onChange( (value) => { this.contents.updateSpecularPlaneColor(value) } );
        planeFolder.add(this.contents, 'planeShininess', 0, 1000).name("shininess").onChange( (value) => { this.contents.updatePlaneShininess(value) } );
        planeFolder.open();

        */
        const lightdata = {  
            'Color': this.contents.lightcolor,
            'Intensity': this.contents.lightintensity
        }

        

        // adds a folder to the gui interface for the spotlight
        const lightFolder = this.datgui.addFolder( 'Light' );
        lightFolder.addColor( lightdata, 'Color' ).onChange( (value) => { this.contents.updateLightColor(value) } );
        lightFolder.add(lightdata, 'Intensity', 0, 1000).onChange( (value) => { this.contents.updateLightIntensity(value) } );


        lightFolder.open();

    

        const textureOptions = {
            'Beach': 'texture1',
            'Desert': 'texture2',
            'Tundra': 'texture3',
            'City': 'texture4'
          };

        

          const textureFolder = this.datgui.addFolder('Texture Options');

          textureFolder.add(textureOptions, 'selectedTexture', textureOptions).onChange((value) => { this.contents.changeTexture(value)});


        textureFolder.open();




        // adds a folder to the gui interface for the camera
        const cameraFolder = this.datgui.addFolder('Camera')
        cameraFolder.add(this.app, 'activeCameraName', [ 'Perspective', 'Alt Perspective', 'Left', 'Right', 'Top', 'Front', 'Back' ] ).name("active camera");
        // note that we are using a property from the app 
        cameraFolder.add(this.app.activeCamera.position, 'x', 0, 10).name("x coord")
        cameraFolder.open()
    }
}

export { MyGuiInterface };