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

        this.defaultMaterial = new THREE.MeshLambertMaterial({
            color: 0xdddbcc,
            emissive: "#000000" })

		this.lightIds = ["spotlight", "pointlight", "directionallight"]
        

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
    
    buildPrimitive(child)
    {
        if (child.subtype == "rectangle")
        {

            let xy1 = child.representations[0].xy1
            let xy2 = child.representations[0].xy2
            let parts_x = child.representations[0].parts_x
            let parts_y = child.representations[0].parts_y
            let rectTest = this.builder.buildRectangle(xy1, xy2, parts_x, parts_y, this.defaultMaterial);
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

            let cylTest = this.builder.buildCylinder(base, top, height, slices, stacks, thetastart, thetalength, capsclose, this.defaultMaterial);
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

            let boxTest = this.builder.buildRectangle(xyz1, xyz2, parts_x, parts_y, parts_z, this.defaultMaterial);
            return boxTest;
            //this.app.scene.add(boxTest);

        }
    }


    nodeExplorer(node)
    {
        //this.output(node, 1)

        //let transformation = node.transformation
        //if( transformation != undefined) console.log(">>",transformation)

        console.log("Node keys: " + Object.keys(node))


        // Exploration of node;

        let nodeGroup = new THREE.Group();

        for (let i=0; i< node.children.length; i++) {
            
            let child = node.children[i]
            console.log("id:"+ child.id)

            
            if (child.type === "primitive") {
                console.log("" + new Array(2 * 4).join(' ') + " - " + child.type + " with "  + child.representations.length + " " + child.subtype + " representation(s)")
                
                if (child.subtype === "nurbs") {
                    console.log("" + new Array(3 * 4).join(' ') + " - " + child.representations[0].controlpoints.length + " control points")
                    return nodeGroup;
                }

                
                let mesh = this.buildPrimitive(child);

                nodeGroup.add(mesh);

                //return nodeGroup;
            }
            else if (child.type == "pointlight" || child.type == "spotlight" || child.type == "directionallight"){
                
                let light = this.builder.buildLight(child);
                nodeGroup.add(light);

                //return nodeGroup;                
            }
            else {
                console.log("Its a node")
                this.output(child, 2)
                console.log(child.id )
                
                let childGroup = this.nodeExplorer(child);
                nodeGroup.add(childGroup);

            }

            
        }

        console.log("Transformations:" + node.transformations.length)

        for (let i=0; i< node.transformations.length; i++) {
            console.log(node.transformations[i].type)
            
            if (node.transformations[i].type === 'T') {
                let [x, y, z] = node.transformations[i].translate;
                console.log("Traslation:")
                console.log(x)
                console.log(y)
                console.log(z)
                //nodeGroup.position.set(x, y, z);

                nodeGroup.translateX(x);
                nodeGroup.translateY(y);
                nodeGroup.translateZ(z);
            }
            if (node.transformations[i].type === 'S') {
                let [x, y, z] = node.transformations[i].scale;
                console.log("Scale:")
                console.log(x)
                console.log(y)
                console.log(z)
                //nodeGroup.scale.set(x, y, z);

                nodeGroup.scale.setX(x);
                nodeGroup.scale.setY(y);
                nodeGroup.scale.setZ(z);
            }
            if (node.transformations[i].type === 'R') {                        
                let [x, y, z] = node.transformations[i].rotation; // [0, 180, 0] - TODO
                console.log("Rotation:")
                console.log(x)
                console.log(y)
                console.log(z)
                //nodeGroup.rotation.set(x, y, z);

                nodeGroup.rotateX(x);
                nodeGroup.rotateY(y);
                nodeGroup.rotateZ(z);
            }

        }

        return nodeGroup;

    }

    onAfterSceneLoadedAndBeforeRender(data) {
       
        // refer to descriptors in class MySceneData.js
        // to see the data structure for each item

        this.output(data.options)
        console.log("textures:")
        for (var key in data.textures) {
            let texture = data.textures[key]
            console.log("Texture: " + texture.id)
            console.log("Texture: " + Object.keys(texture))
            this.output(texture, 1)
        }

        console.log("lights:")
        for (var key in data.lights) {
            let light = data.lights[key]
            this.output(light, 1)
        }

        console.log("materials:")
        for (var key in data.materials) {
            let material = data.materials[key]
            console.log("materal: " + material.id)
            console.log("material: " + Object.keys(material))
            this.output(material, 1)
        }

        console.log("cameras:")
        for (var key in data.cameras) {
            let camera = data.cameras[key]
            this.output(camera, 1)
        }

        console.log("nodes:")

        let rootGroup = new THREE.Group();
        console.log("Data " + Object.keys(data))
        for (var key in data.nodes) {

            let node = data.nodes[key]

            console.log("Root node " + Object.keys(node))
            console.log("Root node mat" + node.materialIds)

            let group = this.nodeExplorer(node)
            rootGroup.add(group);
            
        }

        this.app.scene.add(rootGroup);

    }

    update() {
        
    }
}

export { MyContents };