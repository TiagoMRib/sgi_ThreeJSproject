import * as THREE from 'three';
import * as materialsBuilderTHREE from 'three';
import { MyMaterials } from './MyMaterials.js';
import { MyNurbsBuilder } from './MyNurbsBuilder.js';



class MyContentBuilder {

    constructor(app) {

        this.app = app;
        this.materialsBuilder = new MyMaterials();
        this.builder = new MyNurbsBuilder();

        this.big_jar_meshes = [];
        this.small_jar_meshes = [];

        //light related attributes
        this.mapSize = 4094;
        this.lightcolor = 0xffffff;
        this.lightintensity = 350;
        this.power = 'On';

    }

    getLineMaterial(color) {
        return this.materialsBuilder.build_LineBasicMaterial(color);
    }

    buildLamp() {

        let lamp = new THREE.ConeGeometry( 4, 2, 32, 1, true);
        this.lamp_Mesh = new THREE.Mesh( lamp, this.materialsBuilder.lampMaterial );
        this.lamp_Mesh.position.set(0,23,0);

        // create a target for the spotlight
        this.lampTarget = new THREE.Object3D();
        this.lampTarget.position.set(0, -10, 0); // set the position of the target


        // add a spotlight on top of the model
        this.lampLight = new THREE.SpotLight(this.lightcolor, this.lightintensity, 0, 1/5 * Math.PI, 0.2, 2);
        this.lampLight.position.set( 0, 22, 0);
        this.lampLight.castShadow = true;
        this.lampLight.shadow.mapSize.width = this.mapSize;
        this.lampLight.shadow.mapSize.height = this.mapSize;

        this.visual = new THREE.PointLight(this.lightcolor, this.lightintensity, 5, 2);
        this.visual.position.set( 0, 22.5, 0);

                
        // set the target of the spotlight
        this.lampLight.target = this.lampTarget;

        // add a point light helper for the previous point light
        //this.lampLightHelper = new THREE.SpotLightHelper( this.lampLight);


        //////////////// DEBUG SHADOWS
        //const cameraHelper = new THREE.CameraHelper(this.lampLight.shadow.camera);
        //this.app.scene.add(cameraHelper);

        const lampGroup = new THREE.Group();
        lampGroup.add(this.lamp_Mesh);
        lampGroup.add(this.lampLight);
        lampGroup.add(this.lampTarget);
        //lampGroup.add(this.lampLightHelper);
        lampGroup.add(this.visual);

        return lampGroup;

    }

    buildBalloon() {
        
        let sphere = new THREE.SphereGeometry(2);
        let sphereMesh = new THREE.Mesh(sphere, this.materialsBuilder.balloonMaterial);

        const points = [];
        points.push(new THREE.Vector3(0, 0, 0))
        for (let i = 1; i < 10; i++) {
            const x = i % 2 === 0 ? 0.5 : -0.5;   
            const y = -i;   
            const z = 0;   
            points.push(new THREE.Vector3(x, y, z));
        }
        const curve = new THREE.CatmullRomCurve3(points);

        let lineMaterial = this.getLineMaterial(0x808080);
        let geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(50));
        let string = new THREE.Line( geometry, lineMaterial )
        string.position.set(0, -2, 0)

        this.balloonGroup = new THREE.Group();

        this.balloonGroup.add(sphereMesh);
        this.balloonGroup.add(string);

        return this.balloonGroup;
        
    }

    buildJournalSurface() {  

        // declare local variables
        let controlPoints;
        let surfaceData;
        let mesh;
        let orderU = 2
        let orderV = 2


        controlPoints =

        [   // U = 0

            [ // V = 0..2;

                [ 0.5, 1.2, 3, 1 ],

                [ 1, 1, 1.5, 1 ],

                [ 0.5, 1.2, 0, 1 ],

            ],

        // U = 1

            [ // V = 0..2

                [ 1, 0, 3, 1 ],

                [ 1, 0.5, 1.5, 1 ],

                [ 1, 0, 0, 1 ],

            ],
        //U = 2

            [ // V = 0..2

                [ 1.5, 1.2, 3, 1 ],

                [ 1, 1, 1.5, 1 ],

                [ 1.5, 1.2, 0, 1 ],

            ]
        ]

        let position = new THREE.Vector3(-8,-0.4,2);
    

        surfaceData = this.builder.build(controlPoints,

                      orderU, orderV, this.samplesU,

                      this.samplesV, this.materialsBuilder.journal_material)  

        mesh = new THREE.Mesh( surfaceData, this.materialsBuilder.journal_material );
        
        console.log("It's a nurb:")
        console.log(mesh)

        mesh.rotation.x = 0
        mesh.rotation.y = Math.PI / 6
        mesh.rotation.z = 0

        mesh.scale.set( 1.5,1.5,1.5 )        
        mesh.position.set( position.x,position.y,position.z )

        return mesh;

    }

    buildBigJarSurface() {
        // Declare local variables
        let controlPoints;
        let surfaceData;
        let mesh;
        let orderU = 3;
        let orderV = 4;

        controlPoints = [
            [
                [1, 0, 0, 1  ],
                [0, 1, 0, 1  ],
                [0, 1, 0, 1  ],
                [1, 1, 0, 1/3],
                [1, 3, 0, 1  ]
            ],
            [
                [1, 0, -0.7, 1],
                [0, 1, -2,   1],
                [0, 1, -2,   1],
                [1, 1, -1,   1],
                [1, 3, -0.7, 1]
            ],
            [
                [2, 0, -0.7, 1],
                [3, 1, -2,   1],
                [3, 1, -2,   1],
                [2, 1, -1,   1],
                [2, 3, -0.7, 1]
            ],
            [
                [2, 0, 0, 1  ],
                [3, 1, 0, 1  ],
                [3, 1, 0, 1  ],
                [2, 1, 0, 1/3],
                [2, 3, 0, 1  ]
            ]
        ];
        

        // Big Jar 1
    
        let position = new THREE.Vector3(-1.5, 0, 0);
    
        surfaceData = this.builder.build(controlPoints, orderU, orderV, this.samplesU, this.samplesV, this.materialsBuilder.jar_material);
        mesh = new THREE.Mesh(surfaceData, this.materialsBuilder.bigJarMaterial);
        mesh.scale.set(1,1.3,1);
        mesh.position.set(position.x, position.y, position.z);
        this.big_jar_meshes.push(mesh);


        // ----------------- 2nd side of jar 

        let position2 = new THREE.Vector3(1.5, 0, 0);
        mesh = new THREE.Mesh(surfaceData, this.materialsBuilder.bigJarMaterial);
        mesh.rotation.y = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(1,1.3,1);
        mesh.position.set(position2.x, position2.y, position2.z);
        this.big_jar_meshes.push(mesh);

        const big_jar_group = new THREE.Group();
        this.big_jar_meshes.forEach(element => {
            big_jar_group.add(element);
        });


        let decorPlants = this.buildDecorPlants();
        big_jar_group.add(decorPlants);

        big_jar_group.position.set(27, -5, 18);
        big_jar_group.scale.set(2, 2.1, 2);

        return big_jar_group;
        
    }

    buildSmallJarSurface() {
        // Declare local variables
        let controlPoints;
        let surfaceData;
        let mesh;
        let orderU = 3;
        let orderV = 6;
    
       
        controlPoints = [
            [
                [1, 0, 0, 1],
                [0, 0.5, 0, 1],
                [0, 1, 0, 1],
                [0, 1.5, 0, 1],
                [0.5, 1.5, 0, 1/9],
                [1, 3, 0, 1/3],
                [0.8, 3.5, 0, 1/9]
            ],
            [
                [1, 0, -0.7, 1],
                [0, 0.5, -2,   1],
                [0, 1, -2,   1],
                [0, 1.5, -2,   1],
                [0.5, 1.5, -1.4,   1/9],
                [1, 3, -0.7, 1/3],
                [0.8, 3.5, -1, 1/9]
            ],
            [
                [2, 0, -0.7, 1],
                [3, 0.5, -2,   1],
                [3, 1, -2,   1],
                [3, 1.5, -2,   1],
                [2.5, 1.5, -1.4,   1/9],
                [2, 3, -0.7, 1/3],
                [2.2, 3.5, -1, 1/9]
            ],
            [
                [2, 0, 0, 1],
                [3, 0.5, 0, 1],
                [3, 1, 0, 1],
                [3, 1.5, 0, 1],
                [2.5, 1.5, 0, 1/9],
                [2, 3, 0, 1/3],
                [2.2, 3.5, 0, 1/9]
            ]
        ];
        
    
        // LITTLE JAR - 1

        let position = new THREE.Vector3(-1.2, 0.5, 0);
    
        surfaceData = this.builder.build(controlPoints, orderU, orderV, this.samplesU, this.samplesV, this.materialsBuilder.jar_material);
        mesh = new THREE.Mesh(surfaceData, this.materialsBuilder.jar_material);
        mesh.scale.set(0.8,1,0.8);
        mesh.position.set(position.x, position.y, position.z);
        this.small_jar_meshes.push(mesh);

        // -- 2nd side of jar 

        let position2 = new THREE.Vector3(1.2, 0.5, 0); //2.2, 1.4, 2

        mesh = new THREE.Mesh(surfaceData, this.materialsBuilder.jar_material);
        mesh.rotation.y = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(0.8,1,0.8);
        mesh.position.set(position2.x, position2.y, position2.z);
        this.small_jar_meshes.push(mesh);


        // LITTLE JAR - 2

        let position3 = new THREE.Vector3(1.5, 0.5, 0);
    
        surfaceData = this.builder.build(controlPoints, orderU, orderV, this.samplesU, this.samplesV, this.materialsBuilder.jar_material);
        mesh = new THREE.Mesh(surfaceData, this.materialsBuilder.jar_material);
        mesh.scale.set(0.4,0.5,0.4);
        mesh.position.set(position3.x, position3.y, position3.z);
        this.small_jar_meshes.push(mesh);

        // --- 2nd side of jar 

        let position4 = new THREE.Vector3(2.7,0.5, 0); //2.2, 1.4, 2

        mesh = new THREE.Mesh(surfaceData, this.materialsBuilder.jar_material);
        mesh.rotation.y = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(0.4,0.5,0.4);
        mesh.position.set(position4.x, position4.y, position4.z);
        this.small_jar_meshes.push(mesh);



        const circle = new THREE.CircleGeometry(1, 32);
        const terr_circleMesh = new THREE.Mesh(circle, this.materialsBuilder.terr_material);
        terr_circleMesh.rotation.x = -Math.PI/2;
        terr_circleMesh.position.set(0,2,0);
        this.small_jar_meshes.push(terr_circleMesh);

        const jar_circleMesh = new THREE.Mesh(circle, this.materialsBuilder.jar_material);
        jar_circleMesh.rotation.x = -Math.PI/2;
        jar_circleMesh.scale.set(0.3,0.3,1);
        jar_circleMesh.position.set(2.1,0.6,0);
        this.small_jar_meshes.push(jar_circleMesh);


        const small_jar_group = new THREE.Group();
        this.small_jar_meshes.forEach(element => {
            small_jar_group.add(element);
        });        
        small_jar_group.position.set(6, 0, 2);
        small_jar_group.rotation.y = Math.PI/6;

        return small_jar_group;
        
    }


    buildSpiral() {

        let level = 0;     
        const radius = 0.5;                 // Radius of the spiral
        const max_height = 3;               // Height of the spiral
        const numTurns = 10;                // Number of turns in the spiral
        const height_inc = max_height/numTurns;
        const points_inc = height_inc/4;

        let controlPoints = []

        while (level < max_height){
            controlPoints.push(new THREE.Vector3(0,       level               , radius ));
            controlPoints.push(new THREE.Vector3(-radius, level + points_inc  , 0      ));
            controlPoints.push(new THREE.Vector3(0,       level + points_inc*2, -radius));
            controlPoints.push(new THREE.Vector3(radius,  level + points_inc*3, 0      ));

            level = level + height_inc;
        }


        let position = new THREE.Vector3(4,1,0);
        

        // Create a geometry for the spiral using a CatmullRomCurve3
        const curve = new THREE.CatmullRomCurve3(controlPoints);
        const sampledPoints = curve.getPoints(500);  // Get more points for smoother curve

        // Create a TubeGeometry using the CatmullCurve3
        const tubeGeometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sampledPoints), 500, 0.02, 8, false);

        // Create the spiral spring object
        const spiralSpringMesh = new THREE.Mesh(tubeGeometry, this.materialsBuilder.springMaterial);

        spiralSpringMesh.position.set(position.x,position.y,position.z)
        spiralSpringMesh.rotation.x = -Math.PI/2;
        spiralSpringMesh.rotation.z = -Math.PI/8;

        return spiralSpringMesh;

    }

    buildDecorPlants() {

        let level = 0;     
        const radius = 0.1;                 // Radius of the spiral
        const max_height = 7;               // Height of the spiral
        const numTurns = 10;                // Number of turns in the spiral
        const height_inc = max_height/numTurns;
        const points_inc = height_inc/4;

        let controlPoints = []

        while (level < max_height){
            controlPoints.push(new THREE.Vector3(0,       level               , radius ));
            controlPoints.push(new THREE.Vector3(-radius, level + points_inc  , 0      ));
            controlPoints.push(new THREE.Vector3(0,       level + points_inc*2, -radius));
            controlPoints.push(new THREE.Vector3(radius,  level + points_inc*3, 0      ));

            level = level + height_inc;
        }


        // Create a geometry for the spiral using a CatmullRomCurve3
        const curve = new THREE.CatmullRomCurve3(controlPoints);
        const sampledPoints = curve.getPoints(500);  // Get more points for smoother curve

        // Create a TubeGeometry using the CatmullCurve3
        const tubeGeometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sampledPoints), 500, 0.02, 8, false);

        let decorPlantGroup = new THREE.Group();

        let spiralSpringMesh1 = null;
        let spiralSpringMesh2 = null;
        let spiralSpringMesh3 = null;
        let spiralSpringMesh4 = null;

        // Create the spiral spring object
        spiralSpringMesh1 = new THREE.Mesh(tubeGeometry, this.materialsBuilder.decorPlantsMaterial);
        spiralSpringMesh1.rotation.x = -Math.PI/30;
        spiralSpringMesh1.rotation.z = -Math.PI/30;
        spiralSpringMesh1.position.set(-0.2, 0, 0.2);
        decorPlantGroup.add(spiralSpringMesh1);

        spiralSpringMesh2 = new THREE.Mesh(tubeGeometry, this.materialsBuilder.decorPlantsMaterial);
        spiralSpringMesh2.rotation.x = Math.PI/30;
        spiralSpringMesh2.rotation.z = Math.PI/30;
        spiralSpringMesh2.position.set(0.2, 0, -0.2);
        decorPlantGroup.add(spiralSpringMesh2);

        spiralSpringMesh3 = new THREE.Mesh(tubeGeometry, this.materialsBuilder.decorPlantsMaterial);
        spiralSpringMesh3.rotation.x = -Math.PI/30;
        spiralSpringMesh3.rotation.z = Math.PI/30;
        spiralSpringMesh3.position.set(0.2, 0, 0.2);
        decorPlantGroup.add(spiralSpringMesh3);

        spiralSpringMesh4 = new THREE.Mesh(tubeGeometry, this.materialsBuilder.decorPlantsMaterial);
        spiralSpringMesh4.rotation.x = Math.PI/30;
        spiralSpringMesh4.rotation.z = -Math.PI/30;
        spiralSpringMesh4.position.set(-0.2, 0, -0.2);
        decorPlantGroup.add(spiralSpringMesh4);


        return decorPlantGroup;

    }

    buildLight() {
        // add an ambient light
        const ambientLight = new THREE.AmbientLight( 0x6f6f6f, 3);

        return ambientLight;
        //this.light = ambientLight;
        //this.app.scene.add( pointLightHelper );
    }

    buildPoleLamp() {

        let sphere = new THREE.SphereGeometry(2);

        this.sphereLampMesh = new THREE.Mesh(sphere, this.materialsBuilder.poleLampMaterial);
        this.sphereLampMesh.position.y = 11

        let cil1 = new THREE.CylinderGeometry(0.5, 0.05, 14);
        let cil1Mesh = new THREE.Mesh(cil1, this.materialsBuilder.poleMaterial);

        cil1Mesh.position.y = 5.2
        
        let cil2 = new THREE.CylinderGeometry(2, 2, 0.2);
        let cil2Mesh = new THREE.Mesh(cil2, this.materialsBuilder.poleMaterial);

        cil1Mesh.position.y = 2

        this.floorLampLight = new THREE.PointLight( 0xffffff, 100, 10, 2 );
        this.floorLampLight.position.y = 11;

        this.poleLamp = new THREE.Group();
        this.poleLamp.add(this.sphereLampMesh);
        this.poleLamp.add(cil1Mesh);
        this.poleLamp.add(cil2Mesh);
        this.poleLamp.add(this.floorLampLight);

        return this.poleLamp;

    }

    buildDish() {

        let dish = new THREE.CylinderGeometry( 3, 3 , 0.2);
        let dishMesh = new THREE.Mesh( dish, this.materialsBuilder.dishMaterial );

        dishMesh.position.y = -0.9;

        return dishMesh
    }

    buildCandle() {

        let candleGroup = new THREE.Group();

        let cylinder = new THREE.CylinderGeometry( 0.15, 0.15 , 1, 32, 3, false, 0, Math.PI * 2);
        let candleMesh = new THREE.Mesh( cylinder, this.materialsBuilder.candleMaterial );
        candleMesh.position.y = 1.52;

        candleGroup.add(candleMesh);


        // Create flame
        let flame_below = new THREE.ConeGeometry( 0.13, 0.1);
        let flame_below_Mesh = new THREE.Mesh( flame_below, this.materialsBuilder.flameMaterial );
        flame_below_Mesh.rotation.x = Math.PI;
        flame_below_Mesh.position.y = 2.1;

        candleGroup.add(flame_below_Mesh);

        let flame_above = new THREE.ConeGeometry( 0.13, 0.27);
        let flame_above_Mesh = new THREE.Mesh( flame_above, this.materialsBuilder.flameMaterial );
        flame_above_Mesh.position.y = 2.285;

        candleGroup.add(flame_above_Mesh);

        let flameLight = new THREE.PointLight( 0xff9500, 5, 2, 2 );  // 0xff9500 - orange
        flameLight.position.set( 0, 2.555, 0 );

        candleGroup.add(flameLight);

        return candleGroup;
    }

    buildCake() {

        let cakeGroup = new THREE.Group();

        // Create dish
        let dishMesh = this.buildDish();
        cakeGroup.add(dishMesh);


        // Create cake 
        let cake1 = new THREE.CylinderGeometry( 2, 2 , 0.6, 32, 3, false, 0, 2 * Math.PI - Math.PI/6);
        let cake1Mesh = new THREE.Mesh( cake1, this.materialsBuilder.cakeMaterial1 );
        let cake2 = new THREE.CylinderGeometry( 2, 2 , 0.6, 32, 3, false, 0, 2 * Math.PI - Math.PI/6);
        let cake2Mesh = new THREE.Mesh( cake2, this.materialsBuilder.cakeMaterial2 );
        let cake3 = new THREE.CylinderGeometry( 2, 2 , 0.6, 32, 3, false, 0, 2 * Math.PI - Math.PI/6);
        let cake3Mesh = new THREE.Mesh( cake3, this.materialsBuilder.cakeMaterial3 );
        cake1Mesh.position.y = -0.47;
        cake2Mesh.position.y = 0.13;
        cake3Mesh.position.y = 0.73;

        cakeGroup.add(cake1Mesh);
        cakeGroup.add(cake2Mesh);
        cakeGroup.add(cake3Mesh);


        let square = new THREE.PlaneGeometry( 2, 0.6 );
        let square11Mesh = new THREE.Mesh( square, this.materialsBuilder.cakeMaterial1 );
        square11Mesh.position.z = 1;
        square11Mesh.position.y = -0.45;
        square11Mesh.rotation.y = -Math.PI/2;

        let square12Mesh = new THREE.Mesh( square, this.materialsBuilder.cakeMaterial2 );
        square12Mesh.position.z = 1;
        square12Mesh.position.y = 0.13;
        square12Mesh.rotation.y = -Math.PI/2;

        let square13Mesh = new THREE.Mesh( square, this.materialsBuilder.cakeMaterial3 );
        square13Mesh.position.z = 1;
        square13Mesh.position.y = 0.73;
        square13Mesh.rotation.y = -Math.PI/2;

        cakeGroup.add(square11Mesh);
        cakeGroup.add(square12Mesh);
        cakeGroup.add(square13Mesh);

        let square21Mesh = new THREE.Mesh( square, this.materialsBuilder.cakeMaterial1 );
        square21Mesh.position.x = -0.5;
        square21Mesh.position.z = 0.87;
        square21Mesh.position.y = -0.45;
        square21Mesh.rotation.y = Math.PI/2 - Math.PI/6;

        let square22Mesh = new THREE.Mesh( square, this.materialsBuilder.cakeMaterial2 );
        square22Mesh.position.x = -0.5;
        square22Mesh.position.z = 0.87;
        square22Mesh.position.y = 0.13;
        square22Mesh.rotation.y = Math.PI/2 - Math.PI/6;

        let square23Mesh = new THREE.Mesh( square, this.materialsBuilder.cakeMaterial3 );
        square23Mesh.position.x = -0.5;
        square23Mesh.position.z = 0.87;
        square23Mesh.position.y = 0.73;
        square23Mesh.rotation.y = Math.PI/2 - Math.PI/6;

        cakeGroup.add(square21Mesh);
        cakeGroup.add(square22Mesh);
        cakeGroup.add(square23Mesh);

        // Create candle
        let candleGroup = this.buildCandle();
        cakeGroup.add(candleGroup);
        
        // add a point light helper for the previous point light
        //const sphereSize = 0.5;
        //this.flameLightHelper = new THREE.PointLightHelper( this.flameLight, sphereSize );

        cakeGroup.position.set(-2, 1.5, 0);

        return cakeGroup;

    }

    buildBall() {

        let football = new THREE.SphereGeometry(1.5, 32, 32)
        this.footballMesh = new THREE.Mesh( football, this.materialsBuilder.footballMaterial );

        return this.footballMesh;
    }

    buildChest() {
   
        let box = new THREE.BoxGeometry(8 , 4 ,4);
        let boxMesh = new THREE.Mesh( box, this.materialsBuilder.oldWoodMaterial );

        let div = new THREE.BoxGeometry(8 , 0.2 ,4);
        let divMesh = new THREE.Mesh( div, this.materialsBuilder.goldenMaterial );

        divMesh.position.y = 2.1;

        let top = new THREE.CylinderGeometry(2, 2, 8, 8, 1, false, 0, Math.PI)
        let topMesh = new THREE.Mesh( top, this.materialsBuilder.oldWoodMaterial );

        topMesh.rotation.z = Math.PI / 2;
        topMesh.position.y = 2.2;

        const lockbaseGeometry = new THREE.CircleGeometry(0.3, 8);
        const lockbaseMesh = new THREE.Mesh(lockbaseGeometry, this.materialsBuilder.lockMaterial);
        lockbaseMesh.rotation.z = 0; 
        //lockbaseMesh.rotation.x = Math.PI / 2;
        lockbaseMesh.position.set(0, 2.1, 2.01);


        let lock = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 8, 1, true, 0, 2 * Math.PI)
        let lockMesh = new THREE.Mesh( lock, this.materialsBuilder.goldenMaterial );

        lockMesh.rotation.x = Math.PI / 2;
        lockMesh.position.z = 2;
        lockMesh.position.y = 2.1;

        this.chest = new THREE.Group();

        this.chest.add(boxMesh);
        this.chest.add(divMesh);
        this.chest.add(topMesh);
        this.chest.add(lockMesh);
        this.chest.add(lockbaseMesh);

        return this.chest;

    }

    buildChair() {

        let chairGroup = new THREE.Group();

        let box = new THREE.BoxGeometry( 5, 0.5 , 5);
        let sitMesh = new THREE.Mesh( box, this.materialsBuilder.woodMaterial );
        sitMesh.position.y = 0.25;

        chairGroup.add(sitMesh);

        let back = new THREE.BoxGeometry( 5, 6 , 0.5);
        let backMesh = new THREE.Mesh( back, this.materialsBuilder.woodMaterial );
        backMesh.position.set(0, 3.5 , 2.25)

        chairGroup.add(backMesh);

        // Create Cylinders
        let cylinder = new THREE.CylinderGeometry(0.2, 0.2, 3);
        
        let legMesh1 = new THREE.Mesh( cylinder, this.materialsBuilder.cylindersMaterial );
        legMesh1.position.x = 2;
        legMesh1.position.y = -1.5;
        legMesh1.position.z = 2;
        chairGroup.add( legMesh1 );

        let legMesh2 = new THREE.Mesh( cylinder, this.materialsBuilder.cylindersMaterial );
        legMesh2.position.x = 2;
        legMesh2.position.y = -1.5;
        legMesh2.position.z = -2;
        chairGroup.add( legMesh2 );

        let legMesh3 = new THREE.Mesh( cylinder, this.materialsBuilder.cylindersMaterial );
        legMesh3.position.x = -2;
        legMesh3.position.y = -1.5;
        legMesh3.position.z = 2;
        chairGroup.add( legMesh3 );

        let legMesh4 = new THREE.Mesh( cylinder, this.materialsBuilder.cylindersMaterial );
        legMesh4.position.x = -2;
        legMesh4.position.y = -1.5;
        legMesh4.position.z = -2;
        chairGroup.add( legMesh4 );

        return chairGroup;

    }

    buildTable() {

        this.table = new THREE.Group();

        // Create table top

        let box = new THREE.BoxGeometry( 20, 0.5 ,10);
        let boxMesh = new THREE.Mesh( box, this.materialsBuilder.woodMaterial );
        boxMesh.position.y = 0.25;
        this.table.add(boxMesh);


        // Create Cylinders
        let cylinder = new THREE.CylinderGeometry(0.4, 0.4, 5);
        
        let cylinderMesh1 = new THREE.Mesh( cylinder, this.materialsBuilder.cylindersMaterial );
        cylinderMesh1.position.x = 9;
        cylinderMesh1.position.y = -2.5;
        cylinderMesh1.position.z = 4;
        this.table.add( cylinderMesh1 );

        let cylinderMesh2 = new THREE.Mesh( cylinder, this.materialsBuilder.cylindersMaterial );
        cylinderMesh2.position.x = -9;
        cylinderMesh2.position.y = -2.5;
        cylinderMesh2.position.z = 4;
        this.table.add( cylinderMesh2 );

        let cylinderMesh3 = new THREE.Mesh( cylinder, this.materialsBuilder.cylindersMaterial );
        cylinderMesh3.position.x = -9;
        cylinderMesh3.position.y = -2.5;
        cylinderMesh3.position.z = -4;
        this.table.add( cylinderMesh3 );

        let cylinderMesh4 = new THREE.Mesh( cylinder, this.materialsBuilder.cylindersMaterial );
        cylinderMesh4.position.x = 9;
        cylinderMesh4.position.y = -2.5;
        cylinderMesh4.position.z = -4;
        this.table.add( cylinderMesh4 );
        
        return this.table;

    }

    buildWalls() {  
        
        const wallgroup = new THREE.Group();
        
        let floor = new THREE.PlaneGeometry( 30, 30 );
        this.floorMesh = new THREE.Mesh( floor, this.materialsBuilder.floorMaterial );
        this.floorMesh.rotation.x = -Math.PI / 2;
        this.floorMesh.position.y = -15;
        wallgroup.add(this.floorMesh);

        let rightWall = new THREE.PlaneGeometry( 30, 30 );
        this.rightWallMesh = new THREE.Mesh( rightWall, this.materialsBuilder.wallMaterial ); // rightWallMaterial TBD
        this.rightWallMesh.rotation.x = -0;
        this.rightWallMesh.position.x = 0;
        this.rightWallMesh.position.y = 0;
        this.rightWallMesh.position.z = -15;
        wallgroup.add(this.rightWallMesh);

        let backWall = new THREE.PlaneGeometry( 30, 30 );
        this.backWallMesh = new THREE.Mesh( backWall, this.materialsBuilder.wallMaterial ); // backWallMaterial TBD
        this.backWallMesh.rotation.y = Math.PI / 2;
        this.backWallMesh.position.x = -15;
        this.backWallMesh.position.y = 0;
        this.backWallMesh.position.z = 0;
        wallgroup.add(this.backWallMesh);

        let leftWall = new THREE.PlaneGeometry( 30, 30 );
        this.leftWallMesh = new THREE.Mesh( leftWall, this.materialsBuilder.wallMaterial ); // leftWallMaterial TBD
        this.leftWallMesh.rotation.y = Math.PI;
        this.leftWallMesh.position.x = 0;
        this.leftWallMesh.position.y = 0;
        this.leftWallMesh.position.z = 15;  
        wallgroup.add(this.leftWallMesh);

        let frontWall = new THREE.PlaneGeometry( 30, 30 );
        this.frontWallMesh = new THREE.Mesh( frontWall, this.materialsBuilder.wallMaterial ); // frontWallMaterial TBD
        this.frontWallMesh.rotation.y = -Math.PI / 2;
        this.frontWallMesh.position.x = 15;
        this.frontWallMesh.position.y = 0;
        this.frontWallMesh.position.z = 0;
        wallgroup.add(this.frontWallMesh);

        wallgroup.scale.set(2, 1, 1.5);
        wallgroup.receiveShadow = true;

        return wallgroup;       

    }

    buildFrame() {
        
        const frameGroup = new THREE.Group();

        let framepart1 = new THREE.BoxGeometry( 5, 0.5 , 0.4);
        let framepart2 = new THREE.BoxGeometry( 6, 0.5 , 0.4);

        let frame1Mesh = new THREE.Mesh( framepart1, this.materialsBuilder.frameMaterial );
        let frame2Mesh = new THREE.Mesh( framepart1, this.materialsBuilder.frameMaterial );
        frame2Mesh.position.y = -6.5;

        let frame3Mesh = new THREE.Mesh( framepart2, this.materialsBuilder.frameMaterial );
        frame3Mesh.position.x = -2.25
        frame3Mesh.position.y = -3.25
        frame3Mesh.rotation.z = Math.PI * 0.5


        let frame4Mesh = new THREE.Mesh( framepart2, this.materialsBuilder.frameMaterial );
        frame4Mesh.position.x = 2.25
        frame4Mesh.position.y = -3.25
        frame4Mesh.rotation.z = Math.PI * 0.5

        frameGroup.add(frame1Mesh)
        frameGroup.add(frame2Mesh)
        frameGroup.add(frame3Mesh)
        frameGroup.add(frame4Mesh)

        return frameGroup;

    }

    buildPictures() {

        let picture1 = new THREE.PlaneGeometry( 4, 6 );
        this.picture1Mesh = new THREE.Mesh( picture1, this.materialsBuilder.picture1Material ); 
        this.picture1Mesh.rotation.y = Math.PI;
        this.picture1Mesh.position.set(0,-3.25,-0.1);

        this.picture1_group = new THREE.Group();
        this.picture1_group.add(this.buildFrame());
        this.picture1_group.add(this.picture1Mesh);
        this.picture1_group.position.set( 4, 6, 22.25); 

        let picture2 = new THREE.PlaneGeometry( 4, 6 );
        this.picture2Mesh = new THREE.Mesh( picture2, this.materialsBuilder.picture2Material ); 
        this.picture2Mesh.rotation.y = Math.PI;
        this.picture2Mesh.position.set(0,-3.25,-0.1);

        this.picture2_group = new THREE.Group();
        this.picture2_group.add(this.buildFrame());
        this.picture2_group.add(this.picture2Mesh);
        this.picture2_group.position.set( -4, 6, 22.25);  
        
        const picturesGroup = new THREE.Group();
        picturesGroup.add(this.picture1_group);
        picturesGroup.add(this.picture2_group);

        return picturesGroup;

        

    }

    buildDoor() {

        let door = new THREE.BoxGeometry( 10, 20, 0.5 );
        this.doorMesh = new THREE.Mesh( door, this.materialsBuilder.doorMaterial ); // rightWallMaterial TBD
        this.doorMesh.rotation.y = -Math.PI / 2;
        this.doorMesh.position.x = 29.9;
        this.doorMesh.position.y = -5;
        this.doorMesh.position.z = 0;

        return this.doorMesh;

    }

    buildCarBackground() {

        let painting = new THREE.BoxGeometry( 3.2, 2.5 , 0.1);
        this.paintingMesh = new THREE.Mesh( painting, this.materialsBuilder.carBackgroundMaterial );

        const carpaintingGroup = new THREE.Group();
        carpaintingGroup.add(this.paintingMesh);
        carpaintingGroup.add(this.carocha);
        carpaintingGroup.position.set(3, 4, 0);
        carpaintingGroup.rotation.y = Math.PI * 0.5;
        carpaintingGroup.position.set(-29.95, 12, 0);

        carpaintingGroup.scale.set(2, 2, 1);

        return carpaintingGroup;
    }

    buildCarocha() {

        let points = [
    
            new THREE.Vector3( 0, 0, 0 ), // starting point
    
            new THREE.Vector3(    0,  1.2, 0 ), // control point
    
            new THREE.Vector3(  1.2, 1.2, 0 )  // ending point
    
        ]
    
    
        let curve1 = new THREE.QuadraticBezierCurve3( points[0], points[1], points[2])
    
        // sample a number of points on the curve
        let sampledPoints = curve1.getPoints( this.numberOfSamples );
        this.curve1Geometry = new THREE.BufferGeometry().setFromPoints( sampledPoints )
        this.lineMaterial = this.getLineMaterial(0x002777);
        this.line1 = new THREE.Line( this.curve1Geometry, this.lineMaterial )

        points = [
    
            new THREE.Vector3( 1.2, 1.2, 0 ), // starting point
    
            new THREE.Vector3(    1.8,  1.2, 0 ), // control point
    
            new THREE.Vector3(  1.8, 0.6, 0 )  // ending point
    
        ]
        
        let curve2 = new THREE.QuadraticBezierCurve3( points[0], points[1], points[2])
    
        // sample a number of points on the curve
        sampledPoints = curve2.getPoints( this.numberOfSamples );
    
        this.curve2Geometry = new THREE.BufferGeometry().setFromPoints( sampledPoints )

        this.line2 = new THREE.Line( this.curve2Geometry, this.lineMaterial )
        this.line3 = new THREE.Line( this.curve2Geometry, this.lineMaterial )
        this.line3.position.set(0.6, -0.6, 0)

        /*

        xValueInset = Diameter * 0.05 = 0.02
        yValueOffset = radius * 4.0 / 3.0 = 0.16 / 3

       P0 = (0,0)
       P1 = (xValueInset, yValueOffset)
       P2 = (Diameter - xValueInset, yValueOffset)
       P3 = (Diameter, 0)

        */


        points = [
    
            new THREE.Vector3( 0, 0, 0 ), // starting point

            new THREE.Vector3( 0.02,  0.4 * 4/3, 0 ), // control point
    
            new THREE.Vector3(    0.78,  0.4 * 4/3 , 0 ), // control point
    
            new THREE.Vector3(  0.8, 0, 0 )  // ending point
    
        ]

        let halfcirclecurve = new THREE.CubicBezierCurve3(points[0], points[1], points[2], points[3])
        sampledPoints = halfcirclecurve.getPoints( 10 );
    
        this.halfcircleGeometry = new THREE.BufferGeometry().setFromPoints( sampledPoints )
         
             
        this.wheel1 = new THREE.Line( this.halfcircleGeometry, this.lineMaterial )
        this.wheel2 = new THREE.Line( this.halfcircleGeometry, this.lineMaterial )
        this.wheel2.position.set(1.6, 0, 0)

        this.carocha = new THREE.Group();

        this.carocha.add(this.line1)
        this.carocha.add(this.line2)
        this.carocha.add(this.line3)
        this.carocha.add(this.wheel1)
        this.carocha.add(this.wheel2)
        this.carocha.position.set(-1.2, -0.6, 0.15)

        let carpaintingGroup = this.buildCarBackground();

        return carpaintingGroup;

    }

    buildFlower() {
        
        let points = [
    
            new THREE.Vector3( -0.6, -0.6, 0.0 ), // starting point
    
            new THREE.Vector3(    0,  0.6, 0.0 ), // control point
    
            new THREE.Vector3(  0.6, 0.6, 0.0 )  // ending point
    
        ]
    
    
        let position = new THREE.Vector3(0,0,0)
    

    
        let curve = new THREE.QuadraticBezierCurve3( points[0], points[1], points[2])
    
        // sample a number of points on the curve
    
        let sampledPoints = curve.getPoints( this.numberOfSamples );
    
    
        this.curveGeometry = new THREE.BufferGeometry().setFromPoints( sampledPoints )
    
        this.lineMaterial = this.getLineMaterial(0x013220);
    
        this.stalk = new THREE.Line( this.curveGeometry, this.lineMaterial )
    
        this.stalk.position.set(position.x,position.y,position.z)

        let center = new THREE.CircleGeometry(0.3, 32, 0, Math.PI * 2)

        this.centerMesh = new THREE.Mesh(center, this.materialsBuilder.centerMaterial)

        this.centerMesh.position.set(0.6, 0.6, 0)

        this.backcenterMesh = new THREE.Mesh(center, this.lineMaterial)

        this.backcenterMesh.position.set(0.6, 0.6, 0)

        this.backcenterMesh.rotation.y = Math.PI

        const petalShape = new THREE.Shape();

        petalShape.moveTo(0, 0); //start point - vale do coração

        // NEEDS TO BE BIG SO SHAPE STAYS RIGHT
        petalShape.bezierCurveTo(0, 0, -1, -5, -5, -5); // starts in the previous point and goes to (-5, -5) with control points (0,0) and (-1, -5)
        petalShape.bezierCurveTo(-11, -5, -11, 2, -11, 2); 
        petalShape.bezierCurveTo(-11, 6, -8, 10.4, 0, 14); // bico do coração
        petalShape.bezierCurveTo(7, 10.4, 11, 6, 11, 2); 
        petalShape.bezierCurveTo(11, 2, 11, -5, 5, -5); 
        petalShape.bezierCurveTo(2, -5, 0, 0, 0, 0); 

        const petalgGeometry = new THREE.ShapeGeometry( petalShape );


        let radius = 20
        let initialangle = - Math.PI / 2
        let z_pos = -0.01
        

        this.petalMesh1 = new THREE.Mesh( petalgGeometry, this.materialsBuilder.petalMaterial );

        this.petalMesh1.position.set(0,5,z_pos)

        this.petalMesh_1 = new THREE.Mesh( petalgGeometry, this.materialsBuilder.petalMaterial );
        this.petalMesh_1.rotation.y = Math.PI
        this.petalMesh_1.position.set(-0,5, -z_pos)


        this.petalMesh2 = new THREE.Mesh( petalgGeometry, this.materialsBuilder.petalMaterial );

        this.petalMesh2.rotation.z = 2 * Math.PI / 5
        this.petalMesh2.position.set(radius * Math.cos(initialangle + this.petalMesh2.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh2.rotation.z), z_pos)
        
        this.petalMesh_2 = new THREE.Mesh( petalgGeometry, this.materialsBuilder.petalMaterial );
        this.petalMesh_2.rotation.y = Math.PI
        this.petalMesh_2.rotation.z = 2 * Math.PI / 5
        this.petalMesh_2.position.set(-radius * Math.cos(initialangle + this.petalMesh2.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh2.rotation.z), -z_pos)




        this.petalMesh3 = new THREE.Mesh( petalgGeometry, this.materialsBuilder.petalMaterial );

        this.petalMesh3.rotation.z = 4 * Math.PI / 5
        this.petalMesh3.position.set(radius * Math.cos(initialangle + this.petalMesh3.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh3.rotation.z), z_pos)

        this.petalMesh_3 = new THREE.Mesh( petalgGeometry, this.materialsBuilder.petalMaterial );
        this.petalMesh_3.rotation.y = Math.PI
        this.petalMesh_3.rotation.z = 4 * Math.PI / 5
        this.petalMesh_3.position.set(-radius * Math.cos(initialangle + this.petalMesh3.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh3.rotation.z), -z_pos)
        
        

        this.petalMesh4 = new THREE.Mesh( petalgGeometry, this.materialsBuilder.petalMaterial );

        this.petalMesh4.rotation.z = 6 * Math.PI / 5
        this.petalMesh4.position.set(radius * Math.cos(initialangle + this.petalMesh4.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh4.rotation.z), z_pos)

        this.petalMesh_4 = new THREE.Mesh( petalgGeometry, this.materialsBuilder.petalMaterial );
        this.petalMesh_4.rotation.y = Math.PI
        this.petalMesh_4.rotation.z = 6 * Math.PI / 5
        this.petalMesh_4.position.set(-radius * Math.cos(initialangle + this.petalMesh4.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh4.rotation.z), -z_pos)

        
        
        this.petalMesh5 = new THREE.Mesh( petalgGeometry, this.materialsBuilder.petalMaterial );

        this.petalMesh5.rotation.z = -2 * Math.PI / 5
        this.petalMesh5.position.set(radius * Math.cos(initialangle + this.petalMesh5.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh5.rotation.z), z_pos)

        this.petalMesh_5 = new THREE.Mesh( petalgGeometry, this.materialsBuilder.petalMaterial );
        this.petalMesh_5.rotation.y = Math.PI
        this.petalMesh_5.rotation.z = -2 * Math.PI / 5
        this.petalMesh_5.position.set(-radius * Math.cos(initialangle + this.petalMesh5.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh5.rotation.z), -z_pos)
        
        


        this.petalgroup = new THREE.Group();

        this.petalgroup.add(this.petalMesh1);
        this.petalgroup.add(this.petalMesh2);
        this.petalgroup.add(this.petalMesh3);
        this.petalgroup.add(this.petalMesh4);
        this.petalgroup.add(this.petalMesh5);

        //BACK
        this.petalgroup.add(this.petalMesh_1);
        this.petalgroup.add(this.petalMesh_2);
        this.petalgroup.add(this.petalMesh_3);
        this.petalgroup.add(this.petalMesh_4);
        this.petalgroup.add(this.petalMesh_5);

        this.petalgroup.position.set(0.6, -0.025)

        this.petalgroup.scale.set(1/40, 1/40, 1);

        this.flowerBase = new THREE.Group();

        this.flowerBase.add(this.petalgroup);
        this.flowerBase.add(this.centerMesh);
        this.flowerBase.add(this.backcenterMesh);

        this.flowerBase.rotation.y = Math.PI * 0.5
        this.flowerBase.position.set(0.6, 0, 0.6)


        const flowerGroup = new THREE.Group();
        flowerGroup.add(this.flowerBase);
        flowerGroup.add(this.stalk);
        flowerGroup.position.set(0.2, 3.8, 0);
        flowerGroup.rotation.z = Math.PI/4;

        return flowerGroup;
    
    }

    buildWindow() {

        let window = new THREE.PlaneGeometry( 18, 10 );
        this.windowMesh = new THREE.Mesh( window, this.materialsBuilder.windowMaterial ); 
        this.windowMesh.position.x = -0;
        this.windowMesh.position.y = 3;
        this.windowMesh.position.z = -22.25;
        
        this.windowLight = new THREE.RectAreaLight(0Xffffff, 100, 12, 6)  // cant see anything
        this.windowLight.position.set( 0, 0, -22.25 );
        this.windowLight.lookAt( 0, 0, 0 ); 
        
        //const rectLightHelper = new RectAreaLightHelper( this.windowLight );
        //this.windowLight.add( rectLightHelper );
        //this.sunLight = new THREE.PointLight(0Xff5349, 80, 10, 2)
        //this.sunLight.position.set( 0, 2, -14.9 );

        // WINDOW FRAME
        this.windowFrame = this.buildFrame();
        this.windowFrame.scale.set(4, 11/7, 1)
        this.windowFrame.position.set(0, 8, -22.2)

        //const directionalLight = new THREE.DirectionalLight( 0xffffff, 0.5 );
        //directionalLight.position.set(0, 0, -25)
        //this.app.scene.add( directionalLight );


        const windowGroup = new THREE.Group();
        windowGroup.add(this.windowMesh);
        windowGroup.add(this.windowLight);
        //windowGroup.add(this.sunLight);
        windowGroup.add(this.windowFrame);
        windowGroup.position.set(0, 0, 0);

        return windowGroup;

    }

}

export { MyContentBuilder };