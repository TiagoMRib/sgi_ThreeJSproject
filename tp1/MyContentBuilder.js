import * as THREE from 'three';
import { MyMaterials } from './MyMaterials.js';
import { MyNurbsBuilder } from './MyNurbsBuilder.js';



class MyContentBuilder {

    constructor(app) {

        this.app = app;
        this.materialsBuilder = new MyMaterials();
        this.builder = new MyNurbsBuilder();

        //jar material
        const jar_map = new THREE.TextureLoader().load( 'textures/jar_texture.jpg' );
        jar_map.wrapS = jar_map.wrapT = THREE.RepeatWrapping;
        jar_map.anisotropy = 16;
        jar_map.colorSpace = THREE.SRGBColorSpace;
        this.jar_material = this.materialsBuilder.build_MeshLambertMaterial4(jar_map, THREE.DoubleSide, false, 0.90);

        // journal material
        const map = new THREE.TextureLoader().load( 'textures/journal.jpg' );
        map.wrapS = map.wrapT = THREE.RepeatWrapping;
        map.anisotropy = 16;
        map.colorSpace = THREE.SRGBColorSpace;
        this.journal_material = this.materialsBuilder.build_MeshLambertMaterial4(map, THREE.DoubleSide, false, 0.90);
 

        this.big_jar_meshes = []
        this.small_jar_meshes = []




    }

    buildBalloon() {

        let sphereMaterial = this.materialsBuilder.build_MeshLambertMaterial2(0xff0000, true, 0.8);
        
        let sphere = new THREE.SphereGeometry(2);

        let sphereMesh = new THREE.Mesh(sphere, sphereMaterial);
        

        const points = [];
        points.push(new THREE.Vector3(0, 0, 0))
        for (let i = 1; i < 10; i++) {
            const x = i % 2 === 0 ? 0.5 : -0.5;   
            const y = -i;   
            const z = 0;   
            points.push(new THREE.Vector3(x, y, z));
        }
        const curve = new THREE.CatmullRomCurve3(points);

        let lineMaterial = this.materialsBuilder.build_LineBasicMaterial(0xffffff);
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

                      this.samplesV, this.journal_material)  

        mesh = new THREE.Mesh( surfaceData, this.journal_material );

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
    
        surfaceData = this.builder.build(controlPoints, orderU, orderV, this.samplesU, this.samplesV, this.jar_material);
        mesh = new THREE.Mesh(surfaceData, this.jar_material);
        mesh.scale.set(1,1.3,1);
        mesh.position.set(position.x, position.y, position.z);
        this.big_jar_meshes.push(mesh);


        // ----------------- 2nd side of jar 

        let position2 = new THREE.Vector3(1.5, 0, 0);
        mesh = new THREE.Mesh(surfaceData, this.jar_material);
        mesh.rotation.y = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(1,1.3,1);
        mesh.position.set(position2.x, position2.y, position2.z);
        this.big_jar_meshes.push(mesh);

        return this.big_jar_meshes;
        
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
    
        surfaceData = this.builder.build(controlPoints, orderU, orderV, this.samplesU, this.samplesV, this.jar_material);
        mesh = new THREE.Mesh(surfaceData, this.jar_material);
        mesh.scale.set(0.8,1,0.8);
        mesh.position.set(position.x, position.y, position.z);
        this.small_jar_meshes.push(mesh);

        // -- 2nd side of jar 

        let position2 = new THREE.Vector3(1.2, 0.5, 0); //2.2, 1.4, 2

        mesh = new THREE.Mesh(surfaceData, this.jar_material);
        mesh.rotation.y = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(0.8,1,0.8);
        mesh.position.set(position2.x, position2.y, position2.z);
        this.small_jar_meshes.push(mesh);


        // LITTLE JAR - 2

        let position3 = new THREE.Vector3(1.5, 0.5, 0);
    
        surfaceData = this.builder.build(controlPoints, orderU, orderV, this.samplesU, this.samplesV, this.jar_material);
        mesh = new THREE.Mesh(surfaceData, this.jar_material);
        mesh.scale.set(0.4,0.5,0.4);
        mesh.position.set(position3.x, position3.y, position3.z);
        this.small_jar_meshes.push(mesh);

        // --- 2nd side of jar 

        let position4 = new THREE.Vector3(2.7,0.5, 0); //2.2, 1.4, 2

        mesh = new THREE.Mesh(surfaceData, this.jar_material);
        mesh.rotation.y = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(0.4,0.5,0.4);
        mesh.position.set(position4.x, position4.y, position4.z);
        this.small_jar_meshes.push(mesh);


        return this.small_jar_meshes;
        
    }

    buildSpiralSpring() {

        const numTurns = 10;     // Number of turns in the spiral
        const height = 2.5;     // Height of the spiral
        const radius = 0.4;     // Radius of the spiral

        // Create an array to store control points for the Bezier curves
        const controlPoints = [];

        for (let i = 0; i <= numTurns * 4; i++) {
            const t = i / (numTurns * 4);
            const angle = t * (Math.PI * 2 * numTurns);  // Angle based on the number of turns

            // Parametric equations for a spiral with constant radius
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);
            const z = (height / numTurns) * t * numTurns; // calculated based on the height and the number of turns

            controlPoints.push(new THREE.Vector3(x, y, z));
        }

        let position = new THREE.Vector3(6,1,-3);
        

        // Create a geometry for the spiral using a CatmullRomCurve3
        const curve = new THREE.CatmullRomCurve3(controlPoints);
        const sampledPoints = curve.getPoints(300);  // Get more points for smoother curve

        // Create a geometry and material for the spiral spring
        const geometry = new THREE.BufferGeometry().setFromPoints(sampledPoints);
        const material = this.materialsBuilder.build_LineBasicMaterial(0xff0000);

        // Create the spiral spring object
        const spiralSpringObj = new THREE.Line(geometry, material);

        spiralSpringObj.position.set(position.x,position.y,position.z)
        spiralSpringObj.rotation.y = -Math.PI /8

        // uncomment to see the helper
        //this.drawHull(position, controlPoints, 0);

        // Add the spiral spring object to the scene
        //this.app.scene.add(spiralSpringObj);


        return spiralSpringObj;
        // plants TODO
        
    
    }

    buildLight() {
        // add an ambient light
        const ambientLight = new THREE.AmbientLight( 0x6f6f6f, 3);

        return ambientLight;
        //this.light = ambientLight;
        //this.app.scene.add( pointLightHelper );
    }

    buildPoleLamp()
    {

        let sphereMaterial = this.materialsBuilder.build_MeshPhongMaterial5(0xffff77, true, 0.8, 0xffff77);
        
        let sphere = new THREE.SphereGeometry(2);

        let sphereMesh = new THREE.Mesh(sphere, sphereMaterial);
        sphereMesh.position.y = 11

        let poleMaterial = this.materialsBuilder.build_MeshPhongMaterial1(
            "#61371f", "#000000", "#000000", 90);

        let cil1 = new THREE.CylinderGeometry(0.5, 0.05, 14);
        let cil1Mesh = new THREE.Mesh(cil1, poleMaterial);

        cil1Mesh.position.y = 5.2
        
        let cil2 = new THREE.CylinderGeometry(2, 2, 0.2);
        let cil2Mesh = new THREE.Mesh(cil2, poleMaterial);

        cil1Mesh.position.y = 2

        let lampLight = new THREE.PointLight( 0xffffff, 100, 10, 2 );
        lampLight.position.y = 11

        this.poleLamp = new THREE.Group();
        this.poleLamp.add(sphereMesh);
        this.poleLamp.add(cil1Mesh);
        this.poleLamp.add(cil2Mesh);
        this.poleLamp.add(lampLight);

        return this.poleLamp;

    }


    
}

export { MyContentBuilder };