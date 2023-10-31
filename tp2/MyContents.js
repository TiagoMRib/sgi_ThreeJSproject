import * as THREE from 'three';
import { MyAxis } from './MyAxis.js';
import { MyFileReader } from './parser/MyFileReader.js';
import {MyContentBuilder} from './MyContentBuilder.js';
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
        this.builder = new MyContentBuilder(this.app);

        this.reader = new MyFileReader(app, this, this.onSceneLoaded);
		this.reader.open("scenes/demo/demo.xml"); 
        //this.reader.open("scenes/SGI_TP2_XML_T08_G04_v01/SGI_TP2_XML_T08_G04_v01.xml");

        this.defaultMaterial = new THREE.MeshLambertMaterial({
            color: 0xdddbcc,
            emissive: "#000000" })

		this.lightIds = ["spotlight", "pointlight", "directionallight"]
        this.materials = null;
        this.textures = null;
        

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

        

        //let ambLight = new THREE.AmbientLight(0x000000, 25);
        //this.app.scene.add(ambLight);
    }

    /**
     * Called when the scene xml file load is complete
     * @param {MySceneData} data the entire scene data object
     */
    onSceneLoaded(data) {
        console.info("scene data loaded " + data + ". visit MySceneData javascript class to check contents for each data item.")
        this.onAfterSceneLoadedAndBeforeRender(data);

        const backgroundColor = new THREE.Color(data.options.backgroundColor);
        this.app.scene.background = backgroundColor;
    }

    output(obj, indent = 0) {
        console.log("" + new Array(indent * 4).join(' ') + " - " + obj.type + " " + (obj.id !== undefined ? "'" + obj.id + "'" : ""))
    }
    
    buildPrimitive(child, material)
    {
        if (child.subtype == "rectangle")
        {

            let xy1 = child.representations[0].xy1
            let xy2 = child.representations[0].xy2
            let parts_x = child.representations[0].parts_x
            let parts_y = child.representations[0].parts_y
            let rectTest = this.builder.buildRectangle(xy1, xy2, parts_x, parts_y, material);
            return rectTest;
            //this.app.scene.add(rectTest);
        }
        if (child.subtype == "cylinder")
        {
            let base = child.representations[0].base;
            let top = child.representations[0].top;
            let height = child.representations[0].height;
            let slices = child.representations[0].slices;
            let stacks = child.representations[0].stacks;
            let thetastart = child.representations[0].thetastart;
            let thetalength = child.representations[0].thetalength;
            let capsclose = child.representations[0].capsclose;

            let cylTest = this.builder.buildCylinder(base, top, height, slices, stacks, thetastart, thetalength, capsclose, material);
            return cylTest;
            //this.app.scene.add(cylTest);

        }
        if (child.subtype == "box")
        {
            let xyz1 = child.representations[0].xyz1
            let xyz2 = child.representations[0].xyz2
            let parts_x = child.representations[0].parts_x
            let parts_y = child.representations[0].parts_y
            let parts_z = child.representations[0].parts_z

            let boxTest = this.builder.buildRectangle(xyz1, xyz2, parts_x, parts_y, parts_z, material);
            return boxTest;
            //this.app.scene.add(boxTest);

        }
    }

    getMaterial(materialId) {
        let object_material = null;
        let object_texture = null;
    
        const materialArray = Object.values(this.materials);
    
        for (const material of materialArray) {
            if (material.id == materialId) {
                object_material = material;
                break;
            }
        }
    
        if (object_material && object_material.textureref != null) {

            const textureArray = Object.values(this.textures);
    
            for (const texture of textureArray) {
                if (texture.id == object_material.textureref) {
                    object_texture = texture;
                    break;
                }
            }
        }

        if (object_material == null) {
            console.log("Material not found. Using default material.");
            object_material = this.defaultMaterial;
        }
    
        return this.builder.buildMaterial(object_material, object_texture);
    }
    


    nodeExplorer(node, fatherMaterial = this.defaultMaterial)
    {
        
        let material;

        if (node.materialIds !== undefined && node.materialIds !== null && node.materialIds.length > 0) {
            // If node.material is defined, use it
            material = this.getMaterial(node.materialIds);
        } else {
            // If node.material is null or undefined, use fatherMaterial
            material = fatherMaterial;
        }


        // Exploration of node;
        console.log("exploration of node -> " + node.id)

        let nodeGroup = new THREE.Group();

        for (let i=0; i< node.children.length; i++) {
            
            let child = node.children[i]
            if (child.id == undefined){
                console.log("type:"+ child.type)
            }else {
                console.log("id:"+ child.id)
            }

            
            if (child.type === "primitive") {
                //console.log("" + new Array(2 * 4).join(' ') + " - " + child.type + " with "  + child.representations.length + " " + child.subtype + " representation(s)")
                
                if (child.subtype === "nurbs") {
                    //console.log("" + new Array(3 * 4).join(' ') + " - " + child.representations[0].controlpoints.length + " control points")
                    //return nodeGroup;
                }
                else {

                    let mesh = this.buildPrimitive(child, material);

                    //console.log(" --- primitive parent node:")
                    //console.log(node)
    
                    /*if (node.transformations.length > 0) {
                        console.log("     [transformation to primitive] ")
                    }*/
                    
    
                    for (let i=0; i< node.transformations.length; i++) {
                        console.log(node.transformations[i])
                
                        if (node.transformations[i].type === 'T') {
                            let [x, y, z] = node.transformations[i].translate;
                            mesh.position.x += x;
                            mesh.position.y += y;
                            mesh.position.z += z;
                        }
                        if (node.transformations[i].type === 'S') {
                            let [x, y, z] = node.transformations[i].scale;
    
                            mesh.scale.setX(x);
                            mesh.scale.setY(y);
                            mesh.scale.setZ(z);
                        }
                        if (node.transformations[i].type === 'R') {                        
                            let [x, y, z] = node.transformations[i].rotation; 
                            mesh.rotation.x = x * (Math.PI / 180); // degreesToRadians
                            mesh.rotation.y = y * (Math.PI / 180);
                            mesh.rotation.z = z * (Math.PI / 180);
                        }
                    }

                    nodeGroup.add(mesh);

                }


                //return nodeGroup;
            }
            else if (child.type == "pointlight" || child.type == "spotlight" || child.type == "directionallight"){
                
                let light = this.builder.buildLight(child);
                nodeGroup.add(light);

                //return nodeGroup;                
            }
            else {
                
                let childGroup = this.nodeExplorer(child, material);
                
                /*if (node.transformations.length != 0){
                    console.log(" --- childnode parent node:")
                    console.log(node)
                }*/

                for (let i=0; i< node.transformations.length; i++) {
                    console.log(node.transformations[i])
            
                    if (node.transformations[i].type === 'T') {
                        let [x, y, z] = node.transformations[i].translate;
                        childGroup.position.x += x;
                        childGroup.position.y += y;
                        childGroup.position.z += z;
                    }
                    if (node.transformations[i].type === 'S') {
                        let [x, y, z] = node.transformations[i].scale;

                        childGroup.scale.setX(x);
                        childGroup.scale.setY(y);
                        childGroup.scale.setZ(z);
                    }
                    if (node.transformations[i].type === 'R') {                        
                        let [x, y, z] = node.transformations[i].rotation; 
                        childGroup.rotation.x = x * (Math.PI / 180); // degreesToRadians
                        childGroup.rotation.y = y * (Math.PI / 180);
                        childGroup.rotation.z = z * (Math.PI / 180);
                    }
                }

                nodeGroup.add(childGroup);

            }
            
        }

        return nodeGroup;

    }

    onAfterSceneLoadedAndBeforeRender(data) {
       
        // refer to descriptors in class MySceneData.js
        // to see the data structure for each item

        this.output(data.options)
        //console.log("textures:")
        for (var key in data.textures) {
            let texture = data.textures[key]
            // Texture keys: id,filepath,isVideo,magFilter,minFilter,mipmaps,anisotropy,type,custom
            this.output(texture, 1)
        }

        this.textures = data.textures;

        //console.log("lights:")
        for (var key in data.lights) {
            let light = data.lights[key]
            this.output(light, 1)
        }

        console.log("materials:")
        for (var key in data.materials) {
            let material = data.materials[key]
            //Material keys: id,color,specular,emissive,shininess,wireframe,shading,textureref,texlength_s,texlength_t,twosided,bump_ref,bump_scale,type,custom
            
            this.output(material, 1)
        }

        this.materials = data.materials;

        //console.log("cameras:")
        for (var key in data.cameras) {
            let camera = data.cameras[key]
            this.output(camera, 1)
        }

        //console.log("nodes:")

        let rootGroup = new THREE.Group();
        //console.log("Data " + Object.keys(data))
        for (var key in data.nodes) {

            let node = data.nodes[key]
            if (node.id == data.rootId) {
                let group = this.nodeExplorer(node)
                rootGroup.add(group);
            }
            
        }

        this.app.scene.add(rootGroup);

    }

    update() {
        
    }
}

export { MyContents };