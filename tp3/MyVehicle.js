import * as THREE from 'three';
import {MyContentBuilder} from './MyContentBuilder.js';
import { BVHNode, buildBVH, traverseBVH } from './BVHNode.js';
import { MyFileReader } from './parser/MyFileReader.js';


/**
 *  This class contains the contents of out application
 */
class MyVehicle  {

    /**
       constructs the object
       @param {MyApp} app The application object
    */ 
    constructor(app) {
        this.app = app
        this.builder = new MyContentBuilder(this.app);
        this.mesh = null;
        this.collisionBox = null;

        this.angle = 0;
        this.vel = 0;
        this.speedFactor = 0.1;

        this.pivotPoint = new THREE.Vector3(0.5, -0.5, 0.5);
        this.reader = new MyFileReader(app, this, this.onSceneLoaded);


        this.init();
    }

    /**
     * initializes the contents
     */
    init() {

        this.planeCar = {
            width: 0.7,
            geometry: new THREE.PlaneGeometry(0.7, 1.4), 
            rotation: [-Math.PI/2, 0, 0], 
            color: 0x5C85BB,
            mesh: null
        }

        this.car1 = {
            width: 0.7,
            geometry: null, // tem muitas, por isso depois ver se compensa fazer desta maneira
            rotation: null, 
            color: null, // tem muitas
            mesh: null
        }

    }

    buildPlaneCar() {

        let carGroup = new THREE.Group();

        var bodyGeometry = this.planeCar.geometry;
        var bodyMaterial = new THREE.MeshPhongMaterial({ color: this.planeCar.color });
        var planeCarMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
        planeCarMesh.rotation.set(this.planeCar.rotation[0], this.planeCar.rotation[1], this.planeCar.rotation[2]);
       
        carGroup.add(planeCarMesh);
        this.planeCar.mesh = carGroup;
        this.app.scene.add(carGroup);

        return this.planeCar;
    }

    output(obj, indent = 0) {
        console.log("" + new Array(indent * 4).join(' ') + " - " + obj.type + " " + (obj.id !== undefined ? "'" + obj.id + "'" : ""))
    }

    /**
     * Called when the scene xml file load is complete
     * @param {MySceneData} data the entire scene data object
     */
    onSceneLoaded(data) {
        console.info("scene data loaded " + data + ". visit MySceneData javascript class to check contents for each data item.")
        this.onAfterSceneLoadedAndBeforeRender(data);
    }

    buildPrimitive(child, material)
    {
        console.log("subtype: ", child.subtype )
        if (child.subtype == "rectangle")
        {
            let xy1 = child.representations[0].xy1
            let xy2 = child.representations[0].xy2
            let parts_x = child.representations[0].parts_x
            let parts_y = child.representations[0].parts_y
            let rectTest = this.builder.buildRectangle(xy1, xy2, parts_x, parts_y, material);
            return rectTest;
        }
        if (child.subtype == "cylinder")
        {
            console.log("cylinder...");
            console.log(child);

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

        }
        if (child.subtype == "box")
        {
            let box_group = this.builder.buildBox(child, material);
            return box_group;

        }
        if (child.subtype == "sphere")
        {
            let radius = child.representations[0].radius;
            let slices = child.representations[0].slices;
            let stacks = child.representations[0].stacks;
            let thetaStart = child.representations[0].thetastart;
            let thetalength = child.representations[0].thetalength;
            let phiStart = child.representations[0].phistart;
            let philength = child.representations[0].philength;
            

            let sphereTest = this.builder.buildSphere(radius, slices, stacks, thetaStart,thetalength,phiStart,philength, material);
            return sphereTest;

        }

        if (child.subtype == "triangle")
        {

            let xy1 = child.representations[0].xyz1
            let xy2 = child.representations[0].xyz2
            let xy3 = child.representations[0].xyz3

            let triangle = this.builder.buildTriangle(xy1, xy2, xy3, material);
            return triangle;

        }
        if (child.subtype == "polygon")
        {
            let radius = child.representations[0].radius;
            let stacks = child.representations[0].stacks;
            let slices = child.representations[0].slices;
            let color_c = child.representations[0].color_c;
            let color_p = child.representations[0].color_p;

            let polygon = this.builder.buildPolygon(radius, stacks, slices, color_c, color_p, material);

            //console.log("polygon:", polygon)
            return polygon;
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

    changeMaterial(){

        if (this.group != null) {
            this.group.traverse((child) => {
                if (child instanceof THREE.Mesh) {
                    child.material.wireframe = this.wireframemode;
                }
            });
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

        let alltexturesArray = Object.values(this.textures);
        
        let material = this.builder.buildMaterial(object_material, object_texture, alltexturesArray);

        material.wireframe = this.wireframemode;

        return material;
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

        //console.log("node: ", node.id)
        //console.log("node", node)
        //console.log("node cast: ", node.castShadows)
        //console.log("node receive: ", node.receiveShadows)


        let nodeGroup = new THREE.Group();

        let castShadows = node.castShadows;
        let receiveShadows = node.receiveShadows;


        for (let i=0; i< node.children.length; i++) {
            
            let child = node.children[i]

            //console.log("TYPE: ", child.type )

            
            if (child.type === "primitive") {
                //console.log("" + new Array(2 * 4).join(' ') + " - " + child.type + " with "  + child.representations.length + " " + child.subtype + " representation(s)")
                
                if (child.subtype === "nurbs") {
                    //console.log("" + new Array(3 * 4).join(' ') + " - " + child.representations[0].controlpoints.length + " control points")
                    
                    let nurbMesh = this.buildNurbs(child, material);
                    //console.log("It's a nurb:")
                    //console.log(nurbMesh)
                    //console.log(material)

                    nurbMesh.castShadow = castShadows;
                    nurbMesh.receiveShadow = receiveShadows;

                    nodeGroup.add(nurbMesh);
                }
                else {

                    let mesh = this.buildPrimitive(child, material);

                    mesh.castShadow = castShadows;
                    mesh.receiveShadow = receiveShadows;
                    
                    nodeGroup.add(mesh);
                }

            }
            else if (child.type == "pointlight" || child.type == "spotlight" || child.type == "directionallight"){
                
                let light = this.builder.buildLight(child);

                nodeGroup.add(light);
            
            }
            else if (child.type == "lod"){

                for (var key in this.lods) {
                    
                    if (this.lods[key].id == child.id) {

                        let lodGroup = this.lodExplorer(this.lods[key], material, castShadows, receiveShadows);   
                        
                        lodGroup.castShadow = castShadows;
                        lodGroup.receiveShadow = receiveShadows;

                        nodeGroup.add(lodGroup);
                    }
                }                   

            }
            else {

                child.castShadows = castShadows;
                child.receiveShadows = receiveShadows;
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
            //console.log("enters here")
            nodeGroup.castShadow = Boolean(node.castshadows)
        }
        if (node.receiveshadows)
        {
            nodeGroup.receiveShadow = Boolean(node.receiveshadows);
            //console.log("receiveShadow ", nodeGroup.receiveShadow);
        }

        return nodeGroup;

    }

    lodExplorer(lod, fatherMaterial=this.defaultMaterial, castShadows, receiveShadows) {

        let material;

        if (lod.materialIds !== undefined && lod.materialIds !== null && lod.materialIds.length > 0) {
            // If node.material is defined, use it
            material = this.getMaterial(lod.materialIds);
        } else {
            // If node.material is null or undefined, use fatherMaterial
            material = fatherMaterial;
        }

        const lodGroup = new THREE.LOD();

        for (let i=0; i< lod.children.length; i++) {
            
            let child = lod.children[i];

            child.node.castShadows = castShadows;
            child.node.receiveShadows = receiveShadows;

            let primitive = this.nodeExplorer(child.node, material);

            lodGroup.addLevel(primitive, child.mindist);

        }

        return lodGroup;

    }

    onAfterSceneLoadedAndBeforeRender(data) {

        //console.log("onAfterSceneLoadedAndBeforeRender")
       
        // refer to descriptors in class MySceneData.js
        // to see the data structure for each item

        this.output(data.options)
        //console.log("textures:")
        //console.log(data.textures)
        for (var key in data.textures) {
            let texture = data.textures[key]
            // Texture keys: id,filepath,isVideo,magFilter,minFilter,mipmaps,anisotropy,type,custom
            //this.output(texture, 1)
        }

        this.textures = data.textures;        

        //console.log("lights:")
        for (var key in data.lights) {
            let light = data.lights[key]

            //console.log("LIGHT", light)
            this.output(light, 1)
        }
        //console.log(data.lights)

        //console.log("materials:")
        //console.log(data.materials)
        for (var key in data.materials) {
            let material = data.materials[key]
            //Material keys: id,color,specular,emissive,shininess,wireframe,shading,textureref,texlength_s,texlength_t,twosided,bump_ref,bump_scale,type,custom
            
            //this.output(material, 1)
        }

        this.materials = data.materials;

        
        //console.log("cameras:")

        var keys = Object.keys(data.cameras);
        keys.sort(); // Assuming keys are strings, this will sort them in lexicographical order

        for (var i = 0; i < keys.length; i++) {
            var key = keys[i];
            let camera = data.cameras[key]
            console.log("CAMERA KEY: " + key)

            //console.log("camera:", Object.keys(camera))
            //this.output(camera, 1)
            //console.log("camera:", camera.type)

            //let cameraObj = this.builder.buildCamera(camera);
            //console.log("cameraObj:", cameraObj)
            //this.cameras.push(cameraObj);
        }

        //console.log("Content cams:", this.cameras)

        //this.app.addCameras(this.cameras);




        let rootGroup = new THREE.Group();
        console.log("Data " + Object.keys(data))

        for (var key in data.textures) {
            let texture = data.textures[key]
            
        }


        // comment skybox for now:
        //let skybox_group = this.builder.buildSkyBox(data.skyboxes.default, this.scene_path);
        //rootGroup.add(skybox_group);


        //this.output(data.logs)
        //console.log("lods:")
        for (var key in data.lods) {
            let lod = data.lods[key]
            //console.log(lod)
        }

        this.lods = data.lods;
        //console.log(this.lods)


        for (var key in data.nodes) {

            let node = data.nodes[key];

            if (node.id == data.rootId) {
                this.group = this.nodeExplorer(node);
                rootGroup.add(this.group);
                //this.vehicle.mesh = this.nodeExplorer(node);
            }
            
        }

        console.log("End of onAfterSceneLoadedAndBeforeRender")


        // black car
        //this.app.scene.add(rootGroup);

        this.mesh = rootGroup;


        //return this.mesh;


    }
    

    loadCar(scene_path){
        this.reader.open(scene_path); 


        // add a collision car box 
        let boxGeometry = new THREE.BoxGeometry(0.735, 0.65, 1.4);
        let boxMaterial = new THREE.MeshPhongMaterial({ color: 0x5C85BB, transparent: true, opacity: 0 });
        let boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);

        boxMesh.geometry.computeBoundingBox();
        this.collisionBox = new THREE.Box3();
        this.collisionBox.copy( boxMesh.geometry.boundingBox ).applyMatrix4( boxMesh.matrixWorld );
        
        this.mesh.add(boxMesh);

        this.app.scene.add(this.mesh)

    }

    buildCar1() {
        
        let carGroup = new THREE.Group();
        
        // Car body
        let bodyGeometry = new THREE.BoxGeometry(2, 0.7, 4);
        let bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x5C85BB });
        let bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);

        bodyMesh.geometry.computeBoundingBox();
        this.collisionBox = new THREE.Box3();
        this.collisionBox.copy( bodyMesh.geometry.boundingBox ).applyMatrix4( bodyMesh.matrixWorld );

        
        carGroup.add(bodyMesh);
        
        // Car roof
        var roofGeometry = new THREE.BoxGeometry(1.5, 0.5, 2);
        var roofMaterial = new THREE.MeshPhongMaterial({
            color: 0x3377aa,
            specular: 0x3366aa,
            emissive: 0x000000});
        var roofMesh = new THREE.Mesh(roofGeometry, roofMaterial);
        roofMesh.position.set(0, 0.6, -0.5);
        carGroup.add(roofMesh);
        
        // Car wheels
        var wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 16);
        var wheelMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
        var rightWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        var leftWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        
        rightWheel.position.set(-1, -0.5, 0.5);
        rightWheel.rotation.z = Math.PI / 2;
        leftWheel.position.set(1, -0.5, 0.5);
        leftWheel.rotation.z = Math.PI / 2;

        this.pivotPoint = new THREE.Vector3(0.5, -0.5, 0.5);

        let frontGroup = new THREE.Group();
        frontGroup.add(rightWheel);
        frontGroup.add(leftWheel);
        frontGroup.position.set(0, 0, 0.75);


        let backGroup = frontGroup.clone();
        backGroup.position.set(0, 0, -2);
        
        carGroup.add(frontGroup);
        carGroup.add(backGroup);

        carGroup.scale.set(0.35, 0.35, 0.35);

        
        this.mesh = carGroup;

        this.mesh.position.set(8, 0.4, 5);

        this.app.scene.add(carGroup);

        
        return this.mesh;
    }

    buildCar2() {
    
    let carGroup = new THREE.Group();
    
    // Car body
    let bodyGeometry = new THREE.BoxGeometry(2, 1.3, 4);
    let bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x003F22 });
    let bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);

    bodyMesh.geometry.computeBoundingBox();
    this.collisionBox = new THREE.Box3();
    this.collisionBox.copy( bodyMesh.geometry.boundingBox ).applyMatrix4( bodyMesh.matrixWorld );

    
    carGroup.add(bodyMesh);
    
    // Car roof
    var roofGeometry = new THREE.BoxGeometry(2, 0.8, 2.5);
    var roofMaterial = new THREE.MeshPhongMaterial({
        color: 0x003F22,
        specular: 0x003F22,
        emissive: 0x000000});
    var roofMesh = new THREE.Mesh(roofGeometry, roofMaterial);
    roofMesh.position.set(0, 1, -0.8);
    carGroup.add(roofMesh);
    
    // Car wheels
    var wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 16);
    var wheelMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
    var rightWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    var leftWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    
    rightWheel.position.set(-1, -0.5, 0.5);
    rightWheel.rotation.z = Math.PI / 2;
    leftWheel.position.set(1, -0.5, 0.5);
    leftWheel.rotation.z = Math.PI / 2;

    let frontGroup = new THREE.Group();
    frontGroup.add(rightWheel);
    frontGroup.add(leftWheel);
    frontGroup.position.set(0, 0, 0.75);


    let backGroup = frontGroup.clone();
    backGroup.position.set(0, 0, -1.7);
    
    carGroup.add(frontGroup);
    carGroup.add(backGroup);

    carGroup.scale.set(0.35, 0.35, 0.35);

    
    this.mesh = carGroup;

    this.app.scene.add(carGroup);

    

    return this.mesh;
    }



    checkCollision(bvh) {

        return traverseBVH(bvh, this.collisionBox)
    }



    update(deltaTime) {
        let xMove = this.vel * deltaTime * 0.01 * Math.sin(this.angle) * (this.speedFactor + 0.1);
        let zMove = this.vel * deltaTime * 0.01 * Math.cos(this.angle) * (this.speedFactor + 0.1);

        if (isNaN(xMove) || isNaN(zMove)) {
            console.error("NaN detected in calculations. Check values:", this.vel, deltaTime, this.angle, this.speedFactor);
        } else {
            // Update the position based on the car's orientation
            this.mesh.position.x += xMove;
            this.pivotPoint.x += xMove;
            this.mesh.position.z += zMove;
            this.pivotPoint.z += zMove;

            console.log("Position updated: ", xMove, zMove);
        }

        if (this.vel > 0) this.vel -= 0.4;

    }

    turn(v){
        this.angle += v*Math.PI*(this.speedFactor+0.1);

        this.mesh.rotation.y = this.angle;
      }
        
    accelarate(v){
        this.vel += v;
    }

        brake(){
            this.vel = 0;
        }
    



}
export {MyVehicle};