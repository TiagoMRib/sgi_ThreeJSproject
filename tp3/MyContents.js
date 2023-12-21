import * as THREE from 'three';
import { MyAxis } from './MyAxis.js';
import { MyFileReader } from './parser/MyFileReader.js';
import { MyContentBuilder } from './MyContentBuilder.js';
import { MyTrack } from './MyTrack.js';
import { MyReader } from './MyReader.js';
import { BVHNode, buildBVH, traverseBVH } from './BVHNode.js';
import { MyPowerUp, MyPowerUpObject } from './MyPowerUp.js';
import { MyObstacle, MyObstacleObject } from './MyObstacle.js';
import { MyVehicle } from './MyVehicle.js';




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
        this.track = new MyTrack(this.app);
        this.gameReader = new MyReader(this.app);
        this.bhvRoot = null;
        this.bvsRootPowerUps = null;


        this.cameras = [];
        this.group = null;

        this.reader = new MyFileReader(app, this, this.onSceneLoaded);
        //this.scene_path = "scenes/demo/demo.xml";
        this.scene_path = "scenes/t01g03/SGI_TP3_XML_T01_G03.xml";
        //this.scene_path = "scenes/SGI_TP2_XML_T07_G07_V02/SGI_TP2_XML_T07_G07_V02.xml";
		
        //this.reader.open(this.scene_path); 


        this.defaultMaterial = new THREE.MeshLambertMaterial({
            color: 0xdddbcc,
            emissive: "#000000" })

		this.lightIds = ["spotlight", "pointlight", "directionallight"]
        this.materials = null;
        this.textures = null;
        this.cameras = null;
        this.logs = null;        
        this.wireframemode = false;

        // HERE FOR TESTING ONLY DPS VER COM O Q A BARABARA TÁ A FAZER
        this.vehicle = new MyVehicle(app);



        // box related attributes
        this.boxMesh = null;

        // plane related attributes
        this.diffusePlaneColor = "#00ffff";
        this.specularPlaneColor = "#777777";
        this.planeShininess = 30;
        

    
        // initialize vars
        this.show_picker = false;
        this.animationPaused = true; // start with animation paused
        //this.counter = 0;
        this.activePowerUp = null;
        this.activeObstacle = null;


        this.timeDisplayElement = document.getElementById('timeDisplay');
        this.userInputTextArea = document.getElementById('timeInput');
        this.goBTN = document.getElementById('goBTN');
        this.goBTN.addEventListener('click', () => this.pressButton());
        this.superSpeedPicker = document.getElementById('superSpeedPicker');
        this.ghostPowerAlert = document.getElementById('ghostPowerAlert');
        this.lowSpeedAlert = document.getElementById('lowSpeedAlert');
        this.darkDriveAlert = document.getElementById('darkDriveAlert');


        this.collisionCooldown = 0;

        this.lightIntensity = 5;


        this.validSpeedInput = false;
        this.total_time = null;
        this.isAnyPowerUpActive = false;
        this.isAnyObstacleActive = false;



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


        // DEBUG LIGHT
        this.light = new THREE.PointLight(0xffffff, 100, 100);
        this.light.position.set(0, 10, 0);
        //this.app.scene.add(this.light);

        //this.light2 = this.light.clone();
        //this.light2.position.set(-10, 10, 20);
        //this.app.scene.add(this.light2);


        // Ambient light for base visibility
        const ambientLight = new THREE.AmbientLight(0x404040);
        this.app.scene.add(ambientLight);

        // Directional light for additional lighting
        this.directionalLight = new THREE.DirectionalLight(0xffffff, this.lightIntensity);
        this.directionalLight.position.set(1, 1, 1).normalize();
        this.app.scene.add(this.directionalLight);

        // Create a directional light with an initial position
        this.pointingCarLight = new THREE.PointLight(0x00ff00, 0, 1.5);
        this.pointingCarLight.position.set(1, 1, 1)
        this.app.scene.add(this.pointingCarLight);



        //////////////////////////////// DEBUG OBJECTS ///////////////////////

        this.gameReader.init();

        //this.car = this.gameReader.car_elements.mesh;        
        this.track = this.gameReader.track;
        this.routePoints = this.gameReader.routePoints;
        this.obstacle_elements = this.gameReader.obstacle_elements;
        this.powerUps_elements = this.gameReader.powerUps_elements;

        console.log("--> this.powerUps_elements");
        console.log(this.powerUps_elements);

        console.log("--> this.obstacle_elements");
        console.log(this.obstacle_elements);

        //this.vehicle.buildCar2();
        
        // Call the function to create the car picker
        this.createCarPicker();

        //this.animatePath();


        //////////////////// DEBUG COLLISIONS /////////////////////

        this.collisionCooldown = 0; // start untouchable so it doesnt crash right in the beginning

        /*
        console.log("this.obstacle_elements", this.obstacle_elements)

        this.obstacle_objects = this.obstacle_elements.obstaclesPoints.map((element) => { 
            let obstacle = new MyObstacleObject(this.app);
            obstacle.buildObstacle(element);
            return obstacle;
        });

        console.log("this.obstacle_objects", this.obstacle_objects)

        this.bvhRoot = buildBVH(this.obstacle_objects, 100);

        console.log("this.powerup_elements", this.powerUps_elements)

        this.power_up_objects = this.powerUps_elements.powerUpsPoints.map((element) => { 
            let powerUp = new MyPowerUpObject(this.app);
            powerUp.buildPowerUp(element);
            return powerUp;
        });

        console.log("this.power_up_objects", this.power_up_objects);

        this.bvsRootPowerUps = buildBVH(this.power_up_objects, 100); */

        // Combine obstacle and power-up arrays
        const allObjectsArray = [
            ...this.obstacle_elements.obstaclesPoints.map(element => {
                let obstacle = new MyObstacleObject(this.app);
                obstacle.buildObstacle(element);
                return obstacle;
            }),
            ...this.powerUps_elements.powerUpsPoints.map(element => {
                let powerUp = new MyPowerUpObject(this.app);
                powerUp.buildPowerUp(element);
                return powerUp;
            })
        ];

        console.log("Combined Objects Array:", allObjectsArray);

        this.bvhRoot = buildBVH(allObjectsArray, 60);

    }


    createCarPicker() {

        // just an example 4 now
        this.cars = [
            { name: 'Ocean Car', image: './scenes/t01g03/textures/car1.jpg' },
            { name: 'Military Jeep', image: './scenes/t01g03/textures/car2.jpg' },
            { name: 'Car 3', image: './scenes/t01g03/textures/powerUp.jpg' },
            // Add more cars as needed
        ];

        const carPicker = document.getElementById('carOptionsContainer');

        this.cars.forEach((car, index) => {
            const carOption = document.createElement('div');
            carOption.className = 'carOption';
            carOption.innerHTML = `
                <img src="${car.image}" alt="${car.name}" width="100">
                <p>${car.name}</p>`;
            
            // Add a click event listener to handle car selection
            carOption.addEventListener('click', () => this.selectCar(index));
    
            carPicker.appendChild(carOption);
        });
    }

    selectCar(index) {
        const selectedCar = this.cars[index];
        console.log(`You selected ${selectedCar.name}!`);

        switch (selectedCar.name) {
            case "Ocean Car":
                this.vehicle.buildCar1();
                break;
            case "Military Jeep":
                this.vehicle.buildCar2();
                break;
        
            default:
                this.vehicle.buildCar1();
                break;
        }

        // Hide the car picker after a car is selected
        const carPicker = document.getElementById('carPicker');
        carPicker.style.display = 'none';

        this.animationPaused = false;
        this.animatePath();

    }

    pressButton() {

        if (this.validSpeedInput) {
            this.superSpeedPicker.style.display = 'none';
            this.animationPaused = false;
            this.show_picker = false;
            this.userInputTextArea.value = "";
        }
    }

    handleSpeedInput() {

        this.superSpeedPicker.style.display = 'block';

        // Get user input from the text area
        let userInput = this.userInputTextArea.value;
        console.log("userInput: ", userInput)
        
        if (userInput > 0 && userInput <= 30){
            this.validSpeedInput = true;
            this.total_time = userInput;

        }
        else {
            this.validSpeedInput = false;
            this.total_time = null;
        }

    }


    /*
    *
    * Setup plane
    *
    */
    buildPicker() {
    
        if (this.show_picker) { 
            //console.log("SHOWING")        
            if (this.activePowerUp == "superSpeed"){
                // Stop the animation
                this.mixerPause = true;
                this.animationPaused = true;
                this.handleSpeedInput();
                
            }
            else if (this.activePowerUp == "ghostPower"){
                this.lowSpeedAlert.style.display = 'none';
                this.darkDriveAlert.style.display = 'none';
                this.ghostPowerAlert.style.display = 'block';
                this.total_time = 10; // pre defined 10 seconds for now

                // Hide the element after 2 seconds
                setTimeout(() => {
                    this.ghostPowerAlert.style.display = 'none';
                }, 3000); // 2000 milliseconds = 2 seconds
                this.show_picker = false;
            }
            else if (this.activeObstacle == "lowSpeed"){
                this.lowSpeedAlert.style.display = 'block';
                this.total_time = 5; // pre defined 5 seconds for now

                // Hide the element after 2 seconds
                setTimeout(() => {
                    this.lowSpeedAlert.style.display = 'none';
                }, 3000); // 2000 milliseconds = 2 seconds
                this.show_picker = false;

            }
            else if (this.activeObstacle == "darkDrive"){
                this.darkDriveAlert.style.display = 'block';
                this.total_time = 5; // pre defined 5 seconds for now

                // Update the directional light intensity
                this.directionalLight.intensity = 0.01;   
                this.pointingCarLight.intensity = 5;             

                // Hide the element after 2 seconds
                setTimeout(() => {
                    this.darkDriveAlert.style.display = 'none';
                    this.directionalLight.intensity = 5;
                    this.pointingCarLight.intensity = 0;  
                }, 2000); // 2000 milliseconds = 2 seconds
                this.show_picker = false;
                
            }
        }
        else {

            //console.log("NOT SHOWING")
            this.superSpeedPicker.style.display = 'none';
        }
        
    }

    /* // not in use for now
    resetCameraFocus(){

        const newCameraPosition = new THREE.Vector3(10, 10, 3);
        
        // Set the camera position
        this.app.getActiveCamera().position.copy(newCameraPosition);
        this.app.getActiveCamera().lookAt( new THREE.Vector3(0, 0, 0));
    }

    focusCameraOnObject(object) {

        // Set the new camera position and target based on the clicked object
        const newCameraPosition = new THREE.Vector3(0, 0, 50);
    
    
        
        // Set the camera position
        this.app.getActiveCamera().position.copy(newCameraPosition);
        //console.log("> newCameraPosition:");
        //console.log(this.app.getActiveCamera().position);
    
        // Set the camera orientation to look at the object        
        // Set the camera orientation to look at the object        
        this.app.getActiveCamera().lookAt(object.position);

    }
    */
        

    animatePath() {

        /////////////////////////// ANIMATION DRAFT ////////////////////////////

        this.clock = new THREE.Clock();

        this.mixerTime = 0
        this.mixerPause = false;

        this.enableAnimationPosition = true;
        this.animationMaxDuration = 24; //seconds -> vai depender da rota do carro autonomo escolhido

        const calculateAngle = (currentPoint, nextPoint) => {
            //console.log("currentPoint", currentPoint)
            //console.log("nextPoint", nextPoint)
            const direction = new THREE.Vector3().subVectors(nextPoint, currentPoint).normalize();
            const angle = Math.atan2(direction.x, direction.z); // Assuming the y-axis is the vertical axis
            return angle;
        };

        //visual debuging the path and the controls points
        this.debugKeyFrames();


        
        const numPoints = this.routePoints.length;

        //console.log("this track path", this.routePoints);
        
        // Check if there are enough points for calculation
        if (numPoints < 2) {
            console.error("Not enough points for calculation");
        } else {
            // Create position keyframe track
            const positionKF = new THREE.VectorKeyframeTrack('.position', Array.from({ length: numPoints }, (_, index) => index),
                this.routePoints.flatMap(point => [point.x, point.y, point.z]),
                THREE.InterpolateSmooth
            );
        
            // Create quaternion keyframe track
            const yAxis = new THREE.Vector3(0, 1, 0);
            const quaternionKeyframes = this.routePoints.slice(0).map((currentPoint, index, array) => {

                let nextPoint = array[index + 1];
                if (index === numPoints - 1) 
                    nextPoint = array[1];
                const angle = calculateAngle(currentPoint, nextPoint);
                return new THREE.Quaternion().setFromAxisAngle(yAxis, angle).toArray();
            }).flat();

            //console.log("GOT QUATERNION KEYFRAMES", quaternionKeyframes)
        
        
            // Assign quaternion keyframes to values property
            const quaternionKF = new THREE.QuaternionKeyframeTrack('.quaternion', Array.from({ length: numPoints }, (_, index) => index), quaternionKeyframes);
            const positionClip = new THREE.AnimationClip('positionAnimation', this.animationMaxDuration, [positionKF]);
            const rotationClip = new THREE.AnimationClip('rotationAnimation', this.animationMaxDuration, [quaternionKF]);
            // Create an AnimationMixer
            //console.log("O Car", this.car)
            console.log("O vehic", this.vehicle.mesh)
            this.mixer = new THREE.AnimationMixer(this.vehicle.mesh);
        
            // Create AnimationActions for each clip
            const positionAction = this.mixer.clipAction(positionClip);
            const rotationAction = this.mixer.clipAction(rotationClip);

            positionAction.loop = THREE.LoopRepeat; // or THREE.LoopPingPong for a back-and-forth motion
            rotationAction.loop = THREE.LoopRepeat; // or THREE.LoopPingPong for a back-and-forth rotation

        
            // Play both animations
            positionAction.play();
            rotationAction.play();

            const update = () => {
                this.delta  = this.clock.getDelta();this.vehicle
            
                // Update the mixer with the time delta
                //this.mixer.update(this.delta);
                if (!this.animationPaused) {



                    // Compute the bounding box based on the car's geometry
                    const carBoundingBox = new THREE.Box3().setFromObject(this.vehicle.mesh);

                    // Update collision box based on the computed bounding box
                    this.vehicle.collisionBox.max.copy(carBoundingBox.max);
                    this.vehicle.collisionBox.min.copy(carBoundingBox.min);
                    // Update the mixer and check for collisions with obstacles
                    this.mixer.update(this.delta);
                }
            
                // Check if the animation has completed a full loop
                if (this.mixer.time >= this.animationMaxDuration) {
                    // Reset the clock to continue the animation
                    this.clock.start();
                }
            
                // Request the next animation frame
                requestAnimationFrame(update);
            };


            update();
        }

    }

    /**
     * Build control points and a visual path for debug
     */
    debugKeyFrames() {

        let spline = new THREE.CatmullRomCurve3([...this.routePoints])

        // Setup visual control points

        for (let i = 0; i < this.routePoints.length; i++) {
            const geometry = new THREE.SphereGeometry(1, 32, 32)
            const material = new THREE.MeshBasicMaterial({ color: 0xffffff })
            const sphere = new THREE.Mesh(geometry, material)
            sphere.scale.set(0.1, 0.1, 0.1)
            sphere.position.set(... this.routePoints[i])

            //this.app.scene.add(sphere)
        }

        const tubeGeometry = new THREE.TubeGeometry(spline, 100, 0.05, 10, false)
        const tubeMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 })
        const tubeMesh = new THREE.Mesh(tubeGeometry, tubeMaterial)

        //this.app.scene.add(tubeMesh)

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

        //console.log("SCENE KEYS ", data.fog)

        this.app.scene.fog = new THREE.Fog(data.fog.color, data.fog.near, data.fog.far);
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

                    if (node.id == "rectangle0.1") {
                        //console.log("videoMate => ", material)
                    }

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

            let cameraObj = this.builder.buildCamera(camera);
            //console.log("cameraObj:", cameraObj)
            this.cameras.push(cameraObj);
        }

        console.log("Content cams:", this.cameras)

        this.app.addCameras(this.cameras);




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
            }
            
        }

        this.app.scene.add(rootGroup);

        //console.log("End of onAfterSceneLoadedAndBeforeRender")

    }
    

    getCurrentCarPosition() {
        return this.vehicle.mesh.position.clone();
    }
    

    update() {
        //this.counter += 1;
        //console.log('this.show_picker:', this.show_picker);  // Add this line
        //console.log(this.vehicle.mesh)

        

        if (this.vehicle.mesh != null){
            // Update the directional light position to follow the car
            this.pointingCarLight.position.copy(this.vehicle.mesh.position);

            this.delta = this.clock.getDelta();
            if ((this.collisionCooldown > 0)){ // && !this.activePowerUp) { //RESOLVI COM ISTO &&.. MAS NAO SEI SE ESTRAGA ALGO
                this.collisionCooldown -= this.delta;

                //console.log("collisionCooldown: ", this.collisionCooldown)
                // If cooldown is still active, skip collision checking
                //return;
            }
        }
        

        if (!this.animationPaused) {
            // Update the mixer and check for collisions with obstacles
            this.mixer.update(this.delta);
        }


        // Get the time passed since the last frame
        const now = Date.now();
        const deltaTimeInSeconds = (now - this.lastFrameTime) / 1000; // Convert to seconds
        this.lastFrameTime = now;

        
        if ((this.isAnyPowerUpActive || this.isAnyObstacleActive) && !this.show_picker) {
            //console.log("Power Up active")
            if (this.total_time > 0){
                // Update the speed time
                this.total_time -= deltaTimeInSeconds;
                // Display the remaining time
                this.timeDisplayElement.textContent = `Time left: ${Math.max(0, Math.ceil(this.total_time))} seconds`;
            }
            else {
                console.log("OVER")
                if (this.isAnyPowerUpActive){
                    this.isAnyPowerUpActive = false;
                    this.activePowerUp = null;
                }
                else {
                    this.isAnyObstacleActive = false;
                    this.activeObstacle = null;
                }
                
                this.timeDisplayElement.textContent = "";
            }
        }
    
        // Get the current position of the car
        //const carPosition = this.getCurrentCarPosition();
    
        // Check for collisions with obstacles
        /* if (this.counter > 75) {
            this.checkCollisions(carPosition);
        }*/

        if (this.vehicle.mesh != null){
            let collision = this.vehicle.checkCollision(this.bvhRoot)
            if ((collision && this.collisionCooldown <= 0) || collision == "ghostPower") {
                console.log("COLLISION TYPE: ", collision)


                //this.timeDisplayElement.textContent = `There was collision ${collision}`;

                if ((collision == "lowSpeed" || collision == "darkDrive") && !this.isAnyPowerUpActive && !this.isAnyObstacleActive) { // is an obstacle             
                    this.collisionCooldown = 0.05; // change this value to adjust the cooldown time
                    //console.log("CRAAAAAAAAAAAAAASH");
                    
                    this.isAnyObstacleActive = true;
                    this.activeObstacle = collision;
                    this.show_picker = true; 
                    //this.timeDisplayElement.textContent = "Crash";

                    //let new_car = this.vehicle.mesh.clone();
                    //this.app.scene.add(new_car);
                }
                // é um powerUp
                else if ((collision == "superSpeed" && !this.isAnyPowerUpActive && !this.isAnyObstacleActive) ||
                        (collision == "ghostPower" && !this.isAnyPowerUpActive)){ //ghost power overcomes any obstacle penalty

                    this.isAnyObstacleActive = false;

                    //console.log("powerUp collision", collision)
                    this.collisionCooldown = 0.05; // change this value to adjust the cooldown time
        
                    //let new_car = this.vehicle.mesh.clone();
                    //this.app.scene.add(new_car);
        
                    this.isAnyPowerUpActive = true;
                    this.activePowerUp = collision;
                    this.show_picker = true;                
                }
            }
        }
        
        this.buildPicker();           
    
    }
    
    /*
    // not in use anymore
    checkCollisions(carPosition) {

        const carWidth = this.gameReader.car_elements.width;
        const obstacleWidth = this.obstacle_elements.width;


        // Iterate through your obstacles and check for collisions
        for (let i = 0; i < this.obstacle_elements.obstaclesPoints.length; i++) {
            const obstacle = this.obstacle_elements.obstaclesPoints[i];
            const obstaclePosition = obstacle.position;

            // Assuming a simple collision check using distance
            const distance = carPosition.distanceTo(obstaclePosition);

            // Adjust the threshold based on the car's width
            if (distance < (carWidth/2 + obstacleWidth)) {
                // Collision detected, handle accordingly
                console.log("Collision with obstacle!");
                //this.show_picker = false;
            }
     
        }

        if (!this.isAnyPowerUpActive) {
             // Iterate through your powerUps and check for collisions
            for (let i = 0; i < this.powerUps_elements.powerUpsPoints.length; i++) {
                const powerUp = this.powerUps_elements.powerUpsPoints[i];

                const powerUpWidth = powerUp.width;
                const powerUpPosition = powerUp.position;

                // Assuming a simple collision check using distance
                const distance = carPosition.distanceTo(powerUpPosition);

        
                if (distance < (carWidth/2 + powerUpWidth)) {
                    this.isAnyPowerUpActive = true;
                    this.activePowerUp = powerUp;
                    // Collision detected, handle accordingly
                    //console.log("Collision with powerUp!");
                    
                    this.show_picker = true;
                }
            }
        }

    }*/
    
}
export { MyContents };
