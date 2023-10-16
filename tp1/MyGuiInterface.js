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
        
        const lightdata = {  
            'Color': this.contents.lightcolor,
            'Intensity': this.contents.lightintensity
        }

        const lightFolder = this.datgui.addFolder( 'Light' );
        lightFolder.addColor( lightdata, 'Color' ).onChange( (value) => { this.contents.updateLightColor(value) } );
        lightFolder.add(lightdata, 'Intensity', 0, 1000).onChange( (value) => { this.contents.updateLightIntensity(value) } );
        lightFolder.open();


        const textureData = {
            'Selected Texture': this.contents.selectedTexturee
          };
        const texturesModes = ['Beach', 'Desert', 'Tundra', 'City'];

        // Set a default value for selectedTexture
        // textureOptions.selectedTexture = 'texture1';
        const textureFolder = this.datgui.addFolder('Texture Options');
        const textureFolderController = textureFolder.add(textureData, 'Selected Texture', texturesModes);
        textureFolderController.onChange((value) => { this.contents.changeTexture(value) });
        textureFolder.open();


        const cameraFolder = this.datgui.addFolder('Camera')
        cameraFolder.add(this.app, 'activeCameraName', [ 'Perspective', 'Alt Perspective', 'Left', 'Right', 'Top', 'Front', 'Back' ] ).name("active camera");
        cameraFolder.add(this.app.activeCamera.position, 'x', -30, 20).name("x coord")
        cameraFolder.open()
    }
}

export { MyGuiInterface };