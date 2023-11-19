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
        this.cameras = [];

        this.reader = new MyFileReader(app, this, this.onSceneLoaded);
		this.reader.open("scenes/demo/demo.xml"); 
        //this.reader.open("scenes/SGI_TP2_XML_T08_G04_v01/SGI_TP2_XML_T08_G04_v01.xml");
        //this.reader.open("scenes/t01g03/SGI_TP2_XML_T01_G03.xml");
        //this.reader.open("scenes/SGI_TP2_XML_T03_G03_v01/SGI_TP2_XML_T03_G03_v01.xml");
        //this.reader.open("scenes/SGI_TP2_XML_T02_G08_v01/demo.xml");
        //this.reader.open("scenes/SGI_TP2_XML_T07_G05_v01/SGI_TP2_XML_T07_G05_v01.xml");


        console.log("MyContents constructor", this.cameras)
        


        this.defaultMaterial = new THREE.MeshLambertMaterial({
            color: 0xdddbcc,
            emissive: "#000000" })

		this.lightIds = ["spotlight", "pointlight", "directionallight"]
        this.materials = null;
        this.textures = null;
        this.cameras = null;
        this.logs = null;        

    }

    /**
     * initializes the contents
     */
    init() {
        // create once 
        if (this.axis === null) {
            // create and attach the axis to the scene
            this.axis = new MyAxis(this)
            //this.app.scene.add(this.axis)
        }

        

        //let ambLight = new THREE.AmbientLight(0x000000, 25);
        //this.app.scene.add(ambLight);
    }

    getCameras() {
        return this.cameras;
    }


    /**
     * Called when the scene xml file load is complete
     * @param {MySceneData} data the entire scene data object
     */
    onSceneLoaded(data) {
        console.info("scene data loaded " + data + ". visit MySceneData javascript class to check contents for each data item.")
        this.onAfterSceneLoadedAndBeforeRender(data);

        const backgroundColor = new THREE.Color(data.options.backgroundColor);
        //this.app.scene.background = backgroundColor;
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

            const [x1, y1, z1] = xyz1;
            const [x2, y2, z2] = xyz2;

            let lenght = x2 - x1;
            let width = z2 - z1;
            let height = y2 - y1;

            /*console.log("--> ###")
            console.log(lenght)
            console.log(width)
            console.log(height)*/


            let parts_x = child.representations[0].parts_x
            let parts_y = child.representations[0].parts_y
            let parts_z = child.representations[0].parts_z


            let rect_group = new THREE.Group();

            let back_rect = new THREE.PlaneGeometry(lenght, height, parts_x, parts_y);
            let back_rect_mesh = new THREE.Mesh(back_rect, material);
            back_rect_mesh.position.set(x1+(x2-x1)/2,y1+(y2-y1)/2,z1);
            back_rect_mesh.rotation.set(0,Math.PI,0);
            rect_group.add(back_rect_mesh);
            
            let front_rect = new THREE.PlaneGeometry(lenght, height, parts_x, parts_y);
            let front_rect_mesh = new THREE.Mesh(front_rect, material);
            front_rect_mesh.position.set(x1+(x2-x1)/2,y1+(y2-y1)/2,z2);
            rect_group.add(front_rect_mesh);
            

            let bottom_rect = new THREE.PlaneGeometry(lenght, width, parts_x, parts_z);
            let bottom_rect_mesh = new THREE.Mesh(bottom_rect, material);
            bottom_rect_mesh.position.set(x1+(x2-x1)/2,y1,0);
            bottom_rect_mesh.rotation.set(Math.PI/2,0,0);
            rect_group.add(bottom_rect_mesh);
            
            let top_rect = new THREE.PlaneGeometry(lenght, width, parts_x, parts_z);
            let top_rect_mesh = new THREE.Mesh(top_rect, material);
            top_rect_mesh.position.set(x1+(x2-x1)/2,y2,0);
            top_rect_mesh.rotation.set(-Math.PI/2,0,0);
            rect_group.add(top_rect_mesh);
            

            let left_rect = new THREE.PlaneGeometry(width, height, parts_z, parts_y);
            let left_rect_mesh = new THREE.Mesh(left_rect, material);
            left_rect_mesh.position.set(x1,y1+(y2-y1)/2,0);
            left_rect_mesh.rotation.set(0,-Math.PI/2,0);
            rect_group.add(left_rect_mesh);
            
            let right_rect = new THREE.PlaneGeometry(width, height, parts_z, parts_y);
            let right_rect_mesh = new THREE.Mesh(right_rect, material);
            right_rect_mesh.position.set(x2,y1+(y2-y1)/2,0);
            right_rect_mesh.rotation.set(0,Math.PI/2,0);
            rect_group.add(right_rect_mesh);


            return rect_group;
            //this.app.scene.add(boxTest);

        }
        if (child.subtype == "triangle")
        {

            let xy1 = child.representations[0].xyz1
            let xy2 = child.representations[0].xyz2
            let xy3 = child.representations[0].xyz3

            let triangle = this.builder.buildTriangle(xy1, xy2, xy3, material);
            return triangle;

        }
    }

    buildNurbs(child, material){

        //console.log("Nurb " + Object.keys(child.representations[0]));
        //degree_u,degree_v,parts_u,parts_v,distance,type,controlpoints

        let controlpoints = child.representations[0].controlpoints;

        let degree_u = child.representations[0].degree_u;
        let degree_v = child.representations[0].degree_v;

        let parts_u = child.representations[0].parts_u;
        let parts_v = child.representations[0].parts_v;

        let distance = child.representations[0].distance;
        let type = child.representations[0].type;

        let nurbsTest = this.builder.buildNurbs(controlpoints, degree_u, degree_v, parts_u, parts_v, material, distance, type);

        return nurbsTest;

    }

    build_LOD() {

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
        //console.log("exploration of node -> " + node.id)


        let nodeGroup = new THREE.Group();


        for (let i=0; i< node.children.length; i++) {
            
            let child = node.children[i]
            /*if (child.id == undefined){
                console.log("type:"+ child.type)
            }else {
                console.log("id:"+ child.id)
            }*/

            
            if (child.type === "primitive") {
                //console.log("" + new Array(2 * 4).join(' ') + " - " + child.type + " with "  + child.representations.length + " " + child.subtype + " representation(s)")
                
                if (child.subtype === "nurbs") {
                    //console.log("" + new Array(3 * 4).join(' ') + " - " + child.representations[0].controlpoints.length + " control points")
                    
                    let nurbMesh = this.buildNurbs(child, material);
                    console.log("It's a nurb:")
                    console.log(nurbMesh)
                    //console.log(material)

                    nodeGroup.add(nurbMesh);
                }
                else {

                    let mesh = this.buildPrimitive(child, material);
                    
                    nodeGroup.add(mesh);

                }

            }
            else if (child.type == "pointlight" || child.type == "spotlight" || child.type == "directionallight"){
                
                let light = this.builder.buildLight(child);

                nodeGroup.add(light);
             
            }
            else {
                
                let childGroup = this.nodeExplorer(child, material);

                nodeGroup.add(childGroup);

            }
            
        }

        for (let i=0; i< node.transformations.length; i++) {

            if (node.transformations[i].type === 'T') {
                let [x, y, z] = node.transformations[i].translate;
                nodeGroup.position.x += x;
                nodeGroup.position.y += y;
                nodeGroup.position.z += z;

            }
            if (node.transformations[i].type === 'S') {
                let [x, y, z] = node.transformations[i].scale;

                nodeGroup.scale.x *= x;
                nodeGroup.scale.y *= y;
                nodeGroup.scale.z *= z;
            }
            if (node.transformations[i].type === 'R') {                        
                let [x, y, z] = node.transformations[i].rotation; 
                nodeGroup.rotation.x = x * (Math.PI / 180); // degreesToRadians
                nodeGroup.rotation.y = y * (Math.PI / 180);
                nodeGroup.rotation.z = z * (Math.PI / 180);
            }
        }
        

        if (node.hasOwnProperty("castshadows"))
        {
            console.log("enters here")
            nodeGroup.castShadow = Boolean(node.castshadows)
        }
        if (node.receiveshadows)
        {
            nodeGroup.receiveShadow = Boolean(node.receiveshadows);
            console.log("receiveShadow ", nodeGroup.receiveShadow);
        }

        return nodeGroup;

    }

    lodExplorer(lod) {

        const lodGroup = new THREE.LOD();

        for (let i=0; i< lod.children.length; i++) {
            
            let child = lod.children[i];

            let primitive = this.nodeExplorer(child.node);

            lodGroup.addLevel(primitive, child.mindist);

        }

        return lodGroup;

    }

    onAfterSceneLoadedAndBeforeRender(data) {

        console.log("onAfterSceneLoadedAndBeforeRender")
       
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

        //console.log("materials:")
        for (var key in data.materials) {
            let material = data.materials[key]
            //Material keys: id,color,specular,emissive,shininess,wireframe,shading,textureref,texlength_s,texlength_t,twosided,bump_ref,bump_scale,type,custom
            
            this.output(material, 1)
        }

        this.materials = data.materials;

        
        //console.log("cameras:")

        
        for (var key in data.cameras) {
            let camera = data.cameras[key]

            console.log("camera:", Object.keys(camera))
            this.output(camera, 1)
            console.log("camera:", camera.type)

            let cameraObj = this.builder.buildCamera(camera);
            console.log("cameraObj:", cameraObj)
            this.cameras.push(cameraObj);
        }

        console.log("Content cams:", this.cameras)

        this.app.addCameras(this.cameras);

        let rootGroup = new THREE.Group();
        console.log("Data " + Object.keys(data))

        //this.output(data.logs)
        console.log("lods:")
        for (var key in data.lods) {
            let lod = data.lods[key]
            //console.log(lod)
        }

        this.lods = data.lods;
        console.log(this.lods)


        for (var key in data.lods) {

            let lod = data.lods[key];

            let lodGroup = this.lodExplorer(lod);
            console.log("$ lodGroup")

            console.log(lodGroup)

            
            rootGroup.add(lodGroup);
        
        }

        

        for (var key in data.nodes) {

            let node = data.nodes[key];

            if (node.id == data.rootId) {
                let group = this.nodeExplorer(node);
                rootGroup.add(group);
            }
            
        }

        this.app.scene.add(rootGroup);

        console.log("End of onAfterSceneLoadedAndBeforeRender")

    }

    update() {



        
    }
}

export { MyContents };