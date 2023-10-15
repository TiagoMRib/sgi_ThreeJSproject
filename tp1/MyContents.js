import * as THREE from 'three';
import { MyAxis } from './MyAxis.js';
import { MyNurbsBuilder } from './MyNurbsBuilder.js';

import { RectAreaLightHelper } from 'three/addons/helpers/RectAreaLightHelper.js';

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

        //light related attributes
        this.light = null
        this.lightEnabled = true
        this.lastLightEnabled = null

        this.mapSize = 4094

        // box related attributes
        this.boxMesh = null
        this.boxMeshSize = 1.0
        this.boxEnabled = true
        this.lastBoxEnabled = null
        this.boxDisplacement = new THREE.Vector3(0, 0, 2)
        //this.boxScale = new THREE.Vector3(1, 1, 2)

        

        // plane related attributes
        this.diffusePlaneColor = "#00ffff"
        this.specularPlaneColor = "#777777"
        this.planeShininess = 30
        this.planeMaterial = new THREE.MeshPhongMaterial({ color: this.diffusePlaneColor, 
            specular: this.specularPlaneColor, emissive: "#000000", shininess: this.planeShininess })


        // cylinder
        // related attributes
        this.cylinderMesh = null
        this.cylinderMeshSize = 1.0
        this.cylinderEnabled = true
        this.lastCylinderEnabled = null
        this.cylinderDisplacement = new THREE.Vector3(0, 0, 2)
        //this.cylinderScale = new THREE.Vector3(1, 1, 2)

        // cone
        // related attributes
        this.coneMesh = null
        this.coneMeshSize = 1.0
        this.coneEnabled = true
        this.lastConeEnabled = null
        this.coneDisplacement = new THREE.Vector3(0, 0, 2)
        //this.coneScale = new THREE.Vector3(1, 1, 2)

        // polyhedron
        // related attributes
        this.polyMesh = null
        this.polyMeshSize = 1.0
        this.polyEnabled = true
        this.lastPolyEnabled = null
        this.polyDisplacement = new THREE.Vector3(0, 0, 2)
        //this.polyScale = new THREE.Vector3(1, 1, 2)



        this.diffuseFloorColor = "#F6EBE6"
        this.specularFloorColor = "#F6EBE6"
        this.floorShininess = 10
        this.floorMaterial = new THREE.MeshPhongMaterial({ color: this.diffuseFloorColor, 
            specular: this.diffuseFloorColor, emissive: "#000000", shininess: this.floorShininess })

        /*this.wallMaterial = new THREE.MeshPhongMaterial({ 
            color: "#0DD1D8", 
            specular: "#ffffff", 
            emissive: "#000000", 
            shininess: 0 
        })*/
        this.diffuseWallColor = "#0DD1D8";
        this.wallMaterial = new THREE.MeshLambertMaterial({ // to achieve a perfect difuse material
            color: this.diffuseWallColor
        });
            
        


        // plane related attributes
        //texture
        this.planeTexture = new THREE.TextureLoader().load('textures/feup_b.jpg');
        this.planeTexture.wrapS = THREE.RepeatWrapping;
        this.planeTexture.wrapT = THREE.RepeatWrapping;



        // curve attributes
        this.builder = new MyNurbsBuilder()
        this.small_jar_meshes = []
        this.big_jar_meshes = []

    }

    /**
     * builds the box mesh with material assigned
     */
    buildBox() {    
        let boxMaterial = new THREE.MeshPhongMaterial({ color: "#ffff77", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        // Create a Cube Mesh with basic material
        let box = new THREE.BoxGeometry( 10, 0.5 , 10);
        this.boxMesh = new THREE.Mesh( box, boxMaterial );
        
    }

    buildCylinder() {

        let boxMaterial = new THREE.MeshPhongMaterial({ color: "#ffff77", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        // Create Cylinder

        let cylinder = new THREE.CylinderGeometry(3, 3, 10, 32, 10, true, 0, Math.PI * 2);
        this.cylinderMesh = new THREE.Mesh( cylinder, boxMaterial );
        
        this.cylinderMesh.rotation.x = 0;
        this.cylinderMesh.position.z = this.cylinderDisplacement.z;

        //this.cylinderMesh.scale.z = this.cylinderScale.z;

    }

    /*buildCone() {

        let boxMaterial = new THREE.MeshPhongMaterial({ color: "#ffff77", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        // Create Cylinder

        let cone = new THREE.ConeGeometry(3, 10, 32, 10, true, 0, Math.PI * 2);
        this.coneMesh = new THREE.Mesh( cone, boxMaterial );
        
        this.coneMesh.rotation.x = 0;
        this.coneMesh.position.z = this.coneDisplacement.z;

        //this.coneMesh.scale.z = this.coneScale.z;

    }*/

    buildPolyhedron() {

        let boxMaterial = new THREE.MeshPhongMaterial({ color: "#ffff77", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        var vertices = [
            new THREE.Vector3(-1, -1, -1),
            new THREE.Vector3(1, -1, -1),
            new THREE.Vector3(1, 1, -1),
            new THREE.Vector3(-1, 1, -1),
            new THREE.Vector3(0, 0, 1) // Apex vertex
        ];

        // Define the indices of the faces
       var indices = [
        0, 1, 2,
        0, 2, 3,
        0, 1, 4,
        1, 2, 4,
        2, 3, 4,
        3, 0, 4
      ];

      let radius = 1.5;

        // Create Polyhedron

        let poly = new THREE.PolyhedronGeometry(vertices, indices, radius, 0);
        this.polyMesh = new THREE.Mesh( poly, boxMaterial );
        
        this.polyMesh.rotation.x = 0;
        this.polyMesh.position.z = this.polyDisplacement.z;

        //this.coneMesh.scale.z = this.coneScale.z;

    }

    buildBalloon()
    {

        let sphereMaterial = new THREE.MeshLambertMaterial({
            color: 0xffff77, 
            transparent: true,
            opacity: 0.8, 
            shininess: 100, 
        });
        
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

        let lineMaterial = new THREE.LineBasicMaterial( { color: 0xffffff } )
        let geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(50));
        let string = new THREE.Line( geometry, lineMaterial )
        string.position.set(0, -2, 0)

        this.balloonGroup = new THREE.Group();

        this.balloonGroup.add(sphereMesh);
        this.balloonGroup.add(string);
        this.balloonGroup.position.set(8,10,-10);
        this.app.scene.add(this.balloonGroup);



    }

    buildFrame()
    {

        let woodTexture = new THREE.TextureLoader().load('textures/table.jpg');
        woodTexture.wrapS = THREE.RepeatWrapping;
        woodTexture.wrapT = THREE.RepeatWrapping;

        let frameMaterial = new THREE.MeshPhongMaterial({ color: "#ffffff", 
        specular: "#ffffff", emissive: "#000000", shininess: 1, map: woodTexture})

        const frameGroup = new THREE.Group();

        let framepart1 = new THREE.BoxGeometry( 5, 0.5 , 0.4);
        let framepart2 = new THREE.BoxGeometry( 6, 0.5 , 0.4);

        let frame1Mesh = new THREE.Mesh( framepart1, frameMaterial );
        let frame2Mesh = new THREE.Mesh( framepart1, frameMaterial );
        frame2Mesh.position.y = -6.5;

        let frame3Mesh = new THREE.Mesh( framepart2, frameMaterial );
        frame3Mesh.position.x = -2.25
        frame3Mesh.position.y = -3.25
        frame3Mesh.rotation.z = Math.PI * 0.5


        let frame4Mesh = new THREE.Mesh( framepart2, frameMaterial );
        frame4Mesh.position.x = 2.25
        frame4Mesh.position.y = -3.25
        frame4Mesh.rotation.z = Math.PI * 0.5

        frameGroup.add(frame1Mesh)
        frameGroup.add(frame2Mesh)
        frameGroup.add(frame3Mesh)
        frameGroup.add(frame4Mesh)

        return frameGroup;

    }



    buildWindow()
    {

        this.windowTexture =
       new THREE.TextureLoader().load('textures/window.jpg');

       this.windowTexture.wrapS = THREE.RepeatWrapping;
       this.windowTexture.wrapT = THREE.RepeatWrapping;

       let windowMaterial = new THREE.MeshPhongMaterial({   ////  VER MELHOR DEPOIS
            //specular: new THREE.Color("#FFFFFF").multiplyScalar(0.5),
            emissive: new THREE.Color("#FF5733").multiplyScalar(0.1), // Reduce the emissive color intensity
             shininess: 10,
             map: this.windowTexture 
        })

        let window = new THREE.PlaneGeometry( 18, 10 );
        this.windowMesh = new THREE.Mesh( window, windowMaterial ); 
        this.windowMesh.position.x = -0;
        this.windowMesh.position.y = 3;
        this.windowMesh.position.z = -14.95;
        //this.app.scene.add( this.windowMesh );

        
        this.windowLight = new THREE.RectAreaLight(0Xff5349, 100, 12, 6)  // cant see anything
        this.windowLight.position.set( 0, 0, -14.9 );
        this.windowLight.lookAt( 0, -5, 0 ); 
        

        //const rectLightHelper = new RectAreaLightHelper( this.windowLight );
        //this.windowLight.add( rectLightHelper );

        //this.sunLight = new THREE.PointLight(0Xff5349, 80, 10, 2)
        //this.sunLight.position.set( 0, 2, -14.9 );

        


        // WINDOW FRAME
        this.windowFrame = this.buildFrame();

        this.windowFrame.scale.set(4, 11/7, 1)
        this.windowFrame.position.set(0, 8, -14.75)





    }

    buildFlower()
    {
        let points = [
    
            new THREE.Vector3( -0.6, -0.6, 0.0 ), // starting point
    
            new THREE.Vector3(    0,  0.6, 0.0 ), // control point
    
            new THREE.Vector3(  0.6, 0.6, 0.0 )  // ending point
    
        ]
    
    
        let position = new THREE.Vector3(0,0,0)
    

    
        let curve =
    
            new THREE.QuadraticBezierCurve3( points[0], points[1], points[2])
    
        // sample a number of points on the curve
    
        let sampledPoints = curve.getPoints( this.numberOfSamples );
    
    
        this.curveGeometry =
    
                new THREE.BufferGeometry().setFromPoints( sampledPoints )
    
        this.lineMaterial = new THREE.LineBasicMaterial( { color: 0x013220 } )
    
        this.stalk = new THREE.Line( this.curveGeometry, this.lineMaterial )
    
        this.stalk.position.set(position.x,position.y,position.z)

        let center = new THREE.CircleGeometry(0.3, 32, 0, Math.PI * 2)

        //let centerMaterial = new THREE.MeshPhongMaterial({
          //  color: 0xFFFF00})
        let centerMaterial = new THREE.MeshLambertMaterial( { 
                color: 0xFFFF00, 
                side: THREE.DoubleSide, 
                transparent: false, 
                opacity: 1 } );

        this.centerMesh = new THREE.Mesh(center, centerMaterial)

        this.centerMesh.position.set(0.9, 0.6, 0)

        this.backcenterMesh = new THREE.Mesh(center, this.lineMaterial)

        this.backcenterMesh.position.set(0.9, 0.6, 0)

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

        let petalMaterial = new THREE.MeshPhongMaterial({
            color: 0x00FFFF})

        let radius = 20
        let initialangle = - Math.PI / 2
        let z_pos = -0.01
        

        this.petalMesh1 = new THREE.Mesh( petalgGeometry, petalMaterial );

        this.petalMesh1.position.set(0,5,z_pos)

        this.petalMesh_1 = new THREE.Mesh( petalgGeometry, petalMaterial );
        this.petalMesh_1.rotation.y = Math.PI
        this.petalMesh_1.position.set(-0,5, -z_pos)


        this.petalMesh2 = new THREE.Mesh( petalgGeometry, petalMaterial );

        this.petalMesh2.rotation.z = 2 * Math.PI / 5
        this.petalMesh2.position.set(radius * Math.cos(initialangle + this.petalMesh2.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh2.rotation.z), z_pos)
        
        this.petalMesh_2 = new THREE.Mesh( petalgGeometry, petalMaterial );
        this.petalMesh_2.rotation.y = Math.PI
        this.petalMesh_2.rotation.z = 2 * Math.PI / 5
        this.petalMesh_2.position.set(-radius * Math.cos(initialangle + this.petalMesh2.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh2.rotation.z), -z_pos)




        this.petalMesh3 = new THREE.Mesh( petalgGeometry, petalMaterial );

        this.petalMesh3.rotation.z = 4 * Math.PI / 5
        this.petalMesh3.position.set(radius * Math.cos(initialangle + this.petalMesh3.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh3.rotation.z), z_pos)

        this.petalMesh_3 = new THREE.Mesh( petalgGeometry, petalMaterial );
        this.petalMesh_3.rotation.y = Math.PI
        this.petalMesh_3.rotation.z = 4 * Math.PI / 5
        this.petalMesh_3.position.set(-radius * Math.cos(initialangle + this.petalMesh3.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh3.rotation.z), -z_pos)
        
        

        this.petalMesh4 = new THREE.Mesh( petalgGeometry, petalMaterial );

        this.petalMesh4.rotation.z = 6 * Math.PI / 5
        this.petalMesh4.position.set(radius * Math.cos(initialangle + this.petalMesh4.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh4.rotation.z), z_pos)

        this.petalMesh_4 = new THREE.Mesh( petalgGeometry, petalMaterial );
        this.petalMesh_4.rotation.y = Math.PI
        this.petalMesh_4.rotation.z = 6 * Math.PI / 5
        this.petalMesh_4.position.set(-radius * Math.cos(initialangle + this.petalMesh4.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh4.rotation.z), -z_pos)

        
        
        this.petalMesh5 = new THREE.Mesh( petalgGeometry, petalMaterial );

        this.petalMesh5.rotation.z = -2 * Math.PI / 5
        this.petalMesh5.position.set(radius * Math.cos(initialangle + this.petalMesh5.rotation.z), 25 + radius * Math.sin(initialangle + this.petalMesh5.rotation.z), z_pos)

        this.petalMesh_5 = new THREE.Mesh( petalgGeometry, petalMaterial );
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

        this.petalgroup.position.set(0.9, -0.025)

        this.petalgroup.scale.set(1/40, 1/40, 1);
    
    }

    buildCarocha()
    {
        let points = [
    
            new THREE.Vector3( 0, 0, 0 ), // starting point
    
            new THREE.Vector3(    0,  1.2, 0 ), // control point
    
            new THREE.Vector3(  1.2, 1.2, 0 )  // ending point
    
        ]
    
    
        let curve1 =
    
            new THREE.QuadraticBezierCurve3( points[0], points[1], points[2])
    
        // sample a number of points on the curve
    
        let sampledPoints = curve1.getPoints( this.numberOfSamples );
    
    
        this.curve1Geometry =
    
                new THREE.BufferGeometry().setFromPoints( sampledPoints )
    
        this.lineMaterial = new THREE.LineBasicMaterial( { color: '#002777' } )
    
        this.line1 = new THREE.Line( this.curve1Geometry, this.lineMaterial )


        points = [
    
            new THREE.Vector3( 1.2, 1.2, 0 ), // starting point
    
            new THREE.Vector3(    1.8,  1.2, 0 ), // control point
    
            new THREE.Vector3(  1.8, 0.6, 0 )  // ending point
    
        ]
    
    
        let curve2 =
    
            new THREE.QuadraticBezierCurve3( points[0], points[1], points[2])
    
        // sample a number of points on the curve
    
        sampledPoints = curve2.getPoints( this.numberOfSamples );
    
    
        this.curve2Geometry =
    
                new THREE.BufferGeometry().setFromPoints( sampledPoints )

    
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

        let halfcirclecurve =
                 new THREE.CubicBezierCurve3(points[0], points[1], points[2], points[3])

        sampledPoints = halfcirclecurve.getPoints( 10 );
    
    
        this.halfcircleGeometry =
             
            new THREE.BufferGeometry().setFromPoints( sampledPoints )
         
             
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



        let paintingMaterial = new THREE.MeshPhongMaterial({
            color: "#ffffff" 
        })

        let painting = new THREE.BoxGeometry( 3.2, 2.5 , 0.1);

        this.paintingMesh = new THREE.Mesh( painting, paintingMaterial );


    }

    buildPictures()
    {

        this.picture1Texture =
        new THREE.TextureLoader().load('textures/picture1.jpg');  
 
        this.picture1Texture.wrapS = THREE.RepeatWrapping;
        this.picture1Texture.wrapT = THREE.RepeatWrapping;
 
        let picture1Material = new THREE.MeshPhongMaterial({
             //color: "#ffffff",
             specular: "#ffffff",
             //emissive: "#000000", shininess: 10,
              map: this.picture1Texture 
         })

        this.picture2Texture =
        new THREE.TextureLoader().load('textures/picture2.jpg');

        this.picture2Texture.wrapS = THREE.RepeatWrapping;
        this.picture2Texture.wrapT = THREE.RepeatWrapping;

        let picture2Material = new THREE.MeshPhongMaterial({
            //color: "#ffffff",
            specular: "#ffffff",
            //emissive: "#000000", shininess: 10,
            map: this.picture2Texture 
        })

        let picture1 = new THREE.PlaneGeometry( 4, 6 );
        this.picture1Mesh = new THREE.Mesh( picture1, picture1Material ); 
        this.picture1Mesh.rotation.y = Math.PI;
        this.picture1Mesh.position.set(0,-3.25,-0.1);

        this.picture1_group = new THREE.Group();
        this.picture1_group.add(this.buildFrame());
        this.picture1_group.add(this.picture1Mesh);
        this.picture1_group.position.set( 4, 6, 14.8); 

        let picture2 = new THREE.PlaneGeometry( 4, 6 );
        this.picture2Mesh = new THREE.Mesh( picture2, picture2Material ); 
        this.picture2Mesh.rotation.y = Math.PI;
        this.picture2Mesh.position.set(0,-3.25,-0.1);

        this.picture2_group = new THREE.Group();
        this.picture2_group.add(this.buildFrame());
        this.picture2_group.add(this.picture2Mesh);
        this.picture2_group.position.set( -4, 6, 14.8);         

    }

    /**
     * builds the box mesh with material assigned
     */
    buildWalls() {    
        let floor = new THREE.PlaneGeometry( 30, 30 );
        this.floorMesh = new THREE.Mesh( floor, this.floorMaterial );
        this.floorMesh.rotation.x = -Math.PI / 2;
        this.floorMesh.position.y = -15;
        //this.app.scene.add( this.floorMesh );

        let rightWall = new THREE.PlaneGeometry( 30, 30 );
        this.rightWallMesh = new THREE.Mesh( rightWall, this.wallMaterial ); // rightWallMaterial TBD
        this.rightWallMesh.rotation.x = -0;
        this.rightWallMesh.position.x = 0;
        this.rightWallMesh.position.y = 0;
        this.rightWallMesh.position.z = -15;
        //this.app.scene.add( this.rightWallMesh );

        let backWall = new THREE.PlaneGeometry( 30, 30 );
        this.backWallMesh = new THREE.Mesh( backWall, this.wallMaterial ); // backWallMaterial TBD
        this.backWallMesh.rotation.y = Math.PI / 2;
        this.backWallMesh.position.x = -15;
        this.backWallMesh.position.y = 0;
        this.backWallMesh.position.z = 0;
        //this.app.scene.add( this.backWallMesh );

        let leftWall = new THREE.PlaneGeometry( 30, 30 );
        this.leftWallMesh = new THREE.Mesh( leftWall, this.wallMaterial ); // leftWallMaterial TBD
        this.leftWallMesh.rotation.y = Math.PI;
        this.leftWallMesh.position.x = 0;
        this.leftWallMesh.position.y = 0;
        this.leftWallMesh.position.z = 15;
        //this.app.scene.add( this.leftWallMesh );        

        let frontWall = new THREE.PlaneGeometry( 30, 30 );
        this.frontWallMesh = new THREE.Mesh( frontWall, this.wallMaterial ); // frontWallMaterial TBD
        this.frontWallMesh.rotation.y = -Math.PI / 2;
        this.frontWallMesh.position.x = 15;
        this.frontWallMesh.position.y = 0;
        this.frontWallMesh.position.z = 0;
        //this.app.scene.add( this.frontWallMesh );

        

    }

    buildTable() {

        // Create table top

        // plane related attributes
        //texture
        this.tableTexture = new THREE.TextureLoader().load('textures/table.jpg');
        this.tableTexture.wrapS = THREE.RepeatWrapping;
        this.tableTexture.wrapT = THREE.RepeatWrapping;

        // material
        this.diffuseTableColor =  "#F6D108"
        this.specularTableColor = "rgb(0,0,0)"
        this.tableShininess = 90

        // relating texture and material:
        this.tableMaterial = new THREE.MeshPhongMaterial({
            color: this.diffuseTableColor,
            specular: this.specularTableColor,
            emissive: "#000000", shininess: this.tableShininess,
            map: this.tableTexture })

        let box = new THREE.BoxGeometry( 20, 0.5 , 10);
        this.boxMesh = new THREE.Mesh( box, this.tableMaterial );

        this.boxMesh.position.y = 0.25;

        this.boxMesh.castShadow = true;
        this.boxMesh.receiveShadow = true;


        // Create Cylinders

        /*let cylinderMaterial = new THREE.MeshPhongMaterial({
            color: "#C0C0C0",
            specular: "#FFFFFF",
            emissive: "#000000",
            shininess: 10
        });*/

        // Create Cylinders using MeshStandardMaterial
        let cylinderMaterial = new THREE.MeshStandardMaterial({
            color: "#C0C0C0",
            metalness: 1.0, // Set metalness to 1 for a fully metallic appearance
            roughness: 0.3 // Adjust roughness to control specular highlight size
        });
        
        let cylinder = new THREE.CylinderGeometry(0.4, 0.4, 5);
        
        this.cylinderMesh1 = new THREE.Mesh( cylinder, cylinderMaterial );
        
        this.cylinderMesh1.position.x = 9;
        this.cylinderMesh1.position.y = -2.5;
        this.cylinderMesh1.position.z = 4;
        this.app.scene.add( this.cylinderMesh1 );

        this.cylinderMesh2 = new THREE.Mesh( cylinder, cylinderMaterial );
        this.cylinderMesh2.position.x = -9;
        this.cylinderMesh2.position.y = -2.5;
        this.cylinderMesh2.position.z = 4;
        this.app.scene.add( this.cylinderMesh2 );

        this.cylinderMesh3 = new THREE.Mesh( cylinder, cylinderMaterial );
        this.cylinderMesh3.position.x = -9;
        this.cylinderMesh3.position.y = -2.5;
        this.cylinderMesh3.position.z = -4;
        this.app.scene.add( this.cylinderMesh3 );

        this.cylinderMesh4 = new THREE.Mesh( cylinder, cylinderMaterial );
        this.cylinderMesh4.position.x = 9;
        this.cylinderMesh4.position.y = -2.5;
        this.cylinderMesh4.position.z = -4;
        this.app.scene.add( this.cylinderMesh4 );
        

    }

    buildChair() {


        this.chairGroup = new THREE.Group();

        let box = new THREE.BoxGeometry( 5, 0.5 , 5);
        this.sitMesh = new THREE.Mesh( box, this.tableMaterial );

        this.sitMesh.position.y = 0.25;

        this.chairGroup.add(this.sitMesh);

        let back = new THREE.BoxGeometry( 5, 6 , 0.5);
        this.backMesh = new THREE.Mesh( back, this.tableMaterial );

        this.backMesh.position.set(0, 3.5 , 2.25)

        this.chairGroup.add(this.backMesh);



        // Create Cylinders


        // Create Cylinders using MeshStandardMaterial
        let cylinderMaterial = new THREE.MeshStandardMaterial({
            color: "#C0C0C0",
            metalness: 1.0, // Set metalness to 1 for a fully metallic appearance
            roughness: 0.3 // Adjust roughness to control specular highlight size
        });
        
        let cylinder = new THREE.CylinderGeometry(0.2, 0.2, 3);
        
        this.legMesh1 = new THREE.Mesh( cylinder, cylinderMaterial );
        
        this.legMesh1.position.x = 2;
        this.legMesh1.position.y = -1.5;
        this.legMesh1.position.z = 2;
        this.chairGroup.add( this.legMesh1 );

        this.legMesh2 = new THREE.Mesh( cylinder, cylinderMaterial );
        this.legMesh2.position.x = 2;
        this.legMesh2.position.y = -1.5;
        this.legMesh2.position.z = -2;
        this.chairGroup.add( this.legMesh2 );

        this.legMesh3 = new THREE.Mesh( cylinder, cylinderMaterial );
        this.legMesh3.position.x = -2;
        this.legMesh3.position.y = -1.5;
        this.legMesh3.position.z = 2;
        this.chairGroup.add( this.legMesh3 );

        this.legMesh4 = new THREE.Mesh( cylinder, cylinderMaterial );
        this.legMesh4.position.x = -2;
        this.legMesh4.position.y = -1.5;
        this.legMesh4.position.z = -2;
        this.chairGroup.add( this.legMesh4 );
        

    }

    buildCake() {

        // Create dish
        
        let dishMaterial = new THREE.MeshPhongMaterial({ color: "#ffffda", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        let dish = new THREE.CylinderGeometry( 3, 3 , 0.2);
        this.dishMesh = new THREE.Mesh( dish, dishMaterial );

        this.dishMesh.position.y = -0.9;


        // Create cake 

        let cakeMaterial1 = new THREE.MeshPhongMaterial({ color: "#61371f", 
        specular: "#000000", emissive: "#000000", shininess: 90 })
        let cakeMaterial2 = new THREE.MeshPhongMaterial({ color: "#963A30", 
        specular: "#000000", emissive: "#000000", shininess: 90 })
        let cakeMaterial3 = new THREE.MeshPhongMaterial({ color: "#F2AE87", 
        specular: "#000000", emissive: "#000000", shininess: 90 })

        let cake1 = new THREE.CylinderGeometry( 2, 2 , 0.6, 32, 3, false, 0, 2 * Math.PI - Math.PI/6);
        this.cake1Mesh = new THREE.Mesh( cake1, cakeMaterial1 );
        let cake2 = new THREE.CylinderGeometry( 2, 2 , 0.6, 32, 3, false, 0, 2 * Math.PI - Math.PI/6);
        this.cake2Mesh = new THREE.Mesh( cake2, cakeMaterial2 );
        let cake3 = new THREE.CylinderGeometry( 2, 2 , 0.6, 32, 3, false, 0, 2 * Math.PI - Math.PI/6);
        this.cake3Mesh = new THREE.Mesh( cake3, cakeMaterial3 );
        this.cake1Mesh.position.y = -0.47;
        this.cake2Mesh.position.y = 0.13;
        this.cake3Mesh.position.y = 0.73;


        let square = new THREE.PlaneGeometry( 2, 0.6 );
        this.square11Mesh = new THREE.Mesh( square, cakeMaterial1 );
        this.square11Mesh.position.z = 1;
        this.square11Mesh.position.y = -0.45;
        this.square11Mesh.rotation.y = -Math.PI/2;

        this.square12Mesh = new THREE.Mesh( square, cakeMaterial2 );
        this.square12Mesh.position.z = 1;
        this.square12Mesh.position.y = 0.13;
        this.square12Mesh.rotation.y = -Math.PI/2;

        this.square13Mesh = new THREE.Mesh( square, cakeMaterial3 );
        this.square13Mesh.position.z = 1;
        this.square13Mesh.position.y = 0.73;
        this.square13Mesh.rotation.y = -Math.PI/2;


        this.square21Mesh = new THREE.Mesh( square, cakeMaterial1 );
        this.square21Mesh.position.x = -0.5;
        this.square21Mesh.position.z = 0.87;
        this.square21Mesh.position.y = -0.45;
        this.square21Mesh.rotation.y = Math.PI/2 - Math.PI/6;

        this.square22Mesh = new THREE.Mesh( square, cakeMaterial2 );
        this.square22Mesh.position.x = -0.5;
        this.square22Mesh.position.z = 0.87;
        this.square22Mesh.position.y = 0.13;
        this.square22Mesh.rotation.y = Math.PI/2 - Math.PI/6;

        this.square23Mesh = new THREE.Mesh( square, cakeMaterial3 );
        this.square23Mesh.position.x = -0.5;
        this.square23Mesh.position.z = 0.87;
        this.square23Mesh.position.y = 0.73;
        this.square23Mesh.rotation.y = Math.PI/2 - Math.PI/6;

        

        // Create candle

        let cylinderMaterial = new THREE.MeshPhongMaterial({ color: "#ffffff", 
        specular: "#000000", emissive: "#000000", shininess: 90 });
        let cylinder = new THREE.CylinderGeometry( 0.15, 0.15 , 1, 32, 3, false, 0, Math.PI * 2);
        
        this.candleMesh = new THREE.Mesh( cylinder, cylinderMaterial );
        
        this.candleMesh.position.y = 1.52;



        // Create flame

        let flameMaterial = new THREE.MeshPhongMaterial({ color: "#D00328", 
        specular: "#000000", emissive: "#000000", shininess: 90 });

        let flame_below = new THREE.ConeGeometry( 0.13, 0.1);
        this.flame_below_Mesh = new THREE.Mesh( flame_below, flameMaterial );
        this.flame_below_Mesh.rotation.x = Math.PI;
        this.flame_below_Mesh.position.y = 2.1;

        let flame_above = new THREE.ConeGeometry( 0.13, 0.27);
        this.flame_above_Mesh = new THREE.Mesh( flame_above, flameMaterial );
        this.flame_above_Mesh.position.y = 2.285;

        this.flameLight = new THREE.PointLight( 0xff9500, 5, 2, 2 );  // 0xff9500 - orange
        this.flameLight.position.set( 0, 2.555, 0 );
        

    

        // add a point light helper for the previous point light
        //const sphereSize = 0.5;
        //this.flameLightHelper = new THREE.PointLightHelper( this.flameLight, sphereSize );

    
    }

    buildLamp() {

        let lampMaterial = new THREE.MeshPhongMaterial({ color: "#B87333", 
        specular: "#FFD700", emissive: "#000000", shininess: 90, side: THREE.DoubleSide });     // METALLIC

        let lamp = new THREE.ConeGeometry( 4, 2, 32, 1, true);
        this.lamp_Mesh = new THREE.Mesh( lamp, lampMaterial );
        this.lamp_Mesh.position.set(0,23,0);

        // create a target for the spotlight
        this.lampTarget = new THREE.Object3D();
        this.lampTarget.position.set(0, -10, 0); // set the position of the target



        // add a spotlight on top of the model
        this.lampLight = new THREE.SpotLight(0xffffff, 350, 0, 1/5 * Math.PI, 0.2, 2);
        this.lampLight.position.set( 0, 22, 0);

        this.lampLight.castShadow = true;

        this.lampLight.shadow.mapSize.width = this.mapSize;

        this.lampLight.shadow.mapSize.height = this.mapSize;

        this.visual = new THREE.PointLight(0xffff00, 350, 5, 2);
        this.visual.position.set( 0, 22.5, 0);

                
        
        
        // set the target of the spotlight
        this.lampLight.target = this.lampTarget;

        // add a point light helper for the previous point light
        //this.lampLightHelper = new THREE.SpotLightHelper( this.lampLight);


        //////////////// DEBUG SHADOWS

        //const cameraHelper = new THREE.CameraHelper(this.lampLight.shadow.camera);
        //this.app.scene.add(cameraHelper);


    }


    buildLight()
    {

        // add an ambient light
        const ambientLight = new THREE.AmbientLight( 0x6f6f6f, 3);
        

        this.light = ambientLight;
        //this.app.scene.add( pointLightHelper );



        

 

    }


    /**
     * initializes the contents
     */
    init() {
       
        if (this.axis === null) {
            // create and attach the axis to the scene
            this.axis = new MyAxis(this)
            //this.app.scene.add(this.axis)
        }

        this.buildLight();
        this.app.scene.add(this.light);


        this.buildFlower()

        const flowerGroup = new THREE.Group();
        flowerGroup.add(this.stalk);
        flowerGroup.add(this.centerMesh);
        flowerGroup.add(this.backcenterMesh);
        flowerGroup.add(this.petalgroup);
        flowerGroup.position.set(0.2, 3.8, 0);
        flowerGroup.rotation.z = Math.PI/4;

        this.app.scene.add(flowerGroup);


        this.buildCarocha();

        const carpaintingGroup = new THREE.Group();
        carpaintingGroup.add(this.paintingMesh)
        carpaintingGroup.add(this.carocha)
        carpaintingGroup.position.set(3, 4, 0)
        carpaintingGroup.rotation.y = Math.PI * 0.5;
        carpaintingGroup.position.set(-29.95, 12, 0)


        carpaintingGroup.scale.set(2, 2, 1)
        this.app.scene.add(carpaintingGroup);


        this.buildWalls()
        this.buildWindow()
        this.buildPictures()

        const windowGroup = new THREE.Group();
        windowGroup.add(this.windowMesh);
        windowGroup.add(this.windowLight);
        //windowGroup.add(this.sunLight);
        windowGroup.add(this.windowFrame);
        windowGroup.position.set(0, 0, 0);

        const wallgroup = new THREE.Group();
        wallgroup.add(this.backWallMesh);
        wallgroup.add(this.rightWallMesh);
        wallgroup.add(this.frontWallMesh);
        wallgroup.add(this.leftWallMesh);
        wallgroup.add(this.floorMesh);
        wallgroup.scale.set(2, 1, 1);

        wallgroup.receiveShadow = true;

        const group = new THREE.Group();
        group.add(wallgroup);
        group.add(windowGroup);
        group.add(this.picture1_group);
        group.add(this.picture2_group);
        //group.add(this.frameGroup1);
        //group.add(this.frameGroup2);

        group.position.set(0, 10, 0);
        this.app.scene.add(group);

        this.buildCake()
        const cakeGroup = new THREE.Group();
        cakeGroup.add(this.cake1Mesh);
        cakeGroup.add(this.cake2Mesh);
        cakeGroup.add(this.cake3Mesh);
        cakeGroup.add(this.square11Mesh);
        cakeGroup.add(this.square12Mesh);
        cakeGroup.add(this.square13Mesh);
        cakeGroup.add(this.square21Mesh);
        cakeGroup.add(this.square22Mesh);
        cakeGroup.add(this.square23Mesh);
        cakeGroup.add(this.candleMesh);
        cakeGroup.add(this.dishMesh);
        cakeGroup.add(this.flame_below_Mesh);
        cakeGroup.add(this.flame_above_Mesh);
        cakeGroup.add(this.flameLight);
        
        cakeGroup.position.set(0, 1.5, 0);
        cakeGroup.rotation.y = Math.PI / 4;


        this.buildTable()
        this.buildCake()

        const tableGroup = new THREE.Group();
        tableGroup.add(this.cylinderMesh1);
        tableGroup.add(this.cylinderMesh2);
        tableGroup.add(this.cylinderMesh3);
        tableGroup.add(this.cylinderMesh4);
        tableGroup.add(this.boxMesh);
        tableGroup.add(cakeGroup);
        tableGroup.position.set(0, 0, 0);
        this.app.scene.add(tableGroup);

        this.buildChair()

        this.chairGroup.position.set(0, -2, 10);
        this.chairGroup.rotation.y = Math.PI / 4;
        this.app.scene.add(this.chairGroup);


        this.buildLamp();
        const lampGroup = new THREE.Group();
        lampGroup.add(this.lamp_Mesh);
        lampGroup.add(this.lampLight);
        lampGroup.add(this.lampTarget);
        lampGroup.add(this.lampLightHelper);

        lampGroup.add(this.visual);
        
        this.app.scene.add(lampGroup);

        this.buildBalloon();



        // --------------- Curves ----------------
        this.cubicBezierCurve = null

        // number of samples to use for the curves (not for polyline)
        this.numberOfSamples = 6

        // hull material and geometry
        this.hullMaterial = new THREE.MeshBasicMaterial( {color: 0xffffff,
                    opacity: 0.70, transparent: true} );


        // journal material
        const map = new THREE.TextureLoader().load( 'textures/journal.jpg' );
        map.wrapS = map.wrapT = THREE.RepeatWrapping;
        map.anisotropy = 16;
        map.colorSpace = THREE.SRGBColorSpace;
        this.journal_material = new THREE.MeshLambertMaterial( { map: map, side: THREE.DoubleSide, transparent: false, opacity: 0.90 } );

        //jar material
        const jar_map = new THREE.TextureLoader().load( 'textures/jar_texture.jpg' );
        jar_map.wrapS = jar_map.wrapT = THREE.RepeatWrapping;
        jar_map.anisotropy = 16;
        jar_map.colorSpace = THREE.SRGBColorSpace;
        this.jar_material = new THREE.MeshLambertMaterial( { 
            map: jar_map, 
            side: THREE.DoubleSide, 
            transparent: false, 
            opacity: 0.90 } );


        this.drawJournalSurface()  

        this.drawSmallJarSurface()

        // imitação de terra para o fundo do vaso
        const circle = new THREE.CircleGeometry(1, 32);
        const terr_map = new THREE.TextureLoader().load( 'textures/terra.jpg' );
        terr_map.wrapS = terr_map.wrapT = THREE.RepeatWrapping;
        terr_map.anisotropy = 16;
        terr_map.colorSpace = THREE.SRGBColorSpace;
        this.terr_material = new THREE.MeshLambertMaterial( { 
            map: terr_map, 
            side: THREE.FrontSide, 
            transparent: false, 
            opacity: 0.90 } );
        const terr_circleMesh = new THREE.Mesh(circle, this.terr_material);
        terr_circleMesh.rotation.x = -Math.PI/2;
        terr_circleMesh.position.set(0,2,0);

        const jar_circleMesh = new THREE.Mesh(circle, this.jar_material);
        jar_circleMesh.rotation.x = -Math.PI/2;
        jar_circleMesh.scale.set(0.3,0.3,1);
        jar_circleMesh.position.set(2.1,0.6,0);

        const small_jar_group = new THREE.Group();
        small_jar_group.add(terr_circleMesh);
        small_jar_group.add(jar_circleMesh);
        this.small_jar_meshes.forEach(element => {
            small_jar_group.add(element);
        });
        small_jar_group.add(flowerGroup);
        small_jar_group.position.set(6, 0, 2);
        small_jar_group.rotation.y = Math.PI/6;
        this.app.scene.add(small_jar_group);

        this.drawBigJarSurface()
        const big_jar_group = new THREE.Group();
        this.big_jar_meshes.forEach(element => {
            big_jar_group.add(element);
        });
        big_jar_group.position.set(-27, -5, 12);
        big_jar_group.scale.set(2, 2.1, 2);

        this.app.scene.add(big_jar_group);



        this.app.scene.traverse(function (object) {
            if (object instanceof THREE.Mesh) {
              object.castShadow = true;
              object.receiveShadow = true;
            }
          })

        // curve recomputation
        this.recompute();

    }

    // Deletes the contents of the line if it exists and recreates them
    recompute() {
        if (this.cubicBezierCurve !== null) 
            this.app.scene.remove(this.cubicBezierCurve)

        if (this.small_jar_meshes !== null) {
            for (let i=0; i<this.small_jar_meshes.length; i++) {
                // remove all meshes from the scene
                this.app.scene.remove(this.small_jar_meshes[i])
            }
            this.small_jar_meshes = [] // empty the array  
        }
        if (this.big_jar_meshes !== null) {
            for (let i=0; i<this.big_jar_meshes.length; i++) {
                // remove all meshes from the scene
                this.app.scene.remove(this.big_jar_meshes[i])
            }
            this.big_jar_meshes = [] // empty the array  
        }

        this.initSpiralSpring()
        this.drawJournalSurface()
        this.drawSmallJarSurface()
        this.drawBigJarSurface()


    }

    drawHull(position, points, rotation_x) {
        const geometry = new THREE.BufferGeometry().setFromPoints( points );
        let line = new THREE.Line( geometry, this.hullMaterial );

        // set initial position
        line.position.set(position.x,position.y,position.z)
        line.rotation.x = rotation_x

        this.app.scene.add( line );
    }

    initSpiralSpring() {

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
        const material = new THREE.LineBasicMaterial({ color: 0xff0000 });

        // Create the spiral spring object
        const spiralSpringObj = new THREE.Line(geometry, material);

        spiralSpringObj.position.set(position.x,position.y,position.z)
        spiralSpringObj.rotation.y = -Math.PI /8

        // uncomment to see the helper
        //this.drawHull(position, controlPoints, 0);

        // Add the spiral spring object to the scene
        this.app.scene.add(spiralSpringObj);


        // plants TODO
        
    
    }

    drawJournalSurface() {  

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

        this.app.scene.add( mesh )

    }

    drawSmallJarSurface() {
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
    
        //mesh.rotation.x = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(0.8,1,0.8);
        mesh.position.set(position.x, position.y, position.z);
    
        //this.app.scene.add(mesh);
        this.small_jar_meshes.push(mesh);

        // -- 2nd side of jar 

        let position2 = new THREE.Vector3(1.2, 0.5, 0); //2.2, 1.4, 2

        mesh = new THREE.Mesh(surfaceData, this.jar_material);
    
        mesh.rotation.y = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(0.8,1,0.8);
        mesh.position.set(position2.x, position2.y, position2.z);
    
        //this.app.scene.add(mesh);
        this.small_jar_meshes.push(mesh);


        // LITTLE JAR - 2

        let position3 = new THREE.Vector3(1.5, 0.5, 0);
    
        surfaceData = this.builder.build(controlPoints, orderU, orderV, this.samplesU, this.samplesV, this.jar_material);
    
        mesh = new THREE.Mesh(surfaceData, this.jar_material);
    
        //mesh.rotation.x = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(0.4,0.5,0.4);
        mesh.position.set(position3.x, position3.y, position3.z);
    
        //this.app.scene.add(mesh);
        this.small_jar_meshes.push(mesh);

        // --- 2nd side of jar 

        let position4 = new THREE.Vector3(2.7,0.5, 0); //2.2, 1.4, 2

        mesh = new THREE.Mesh(surfaceData, this.jar_material);
    
        mesh.rotation.y = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(0.4,0.5,0.4);

        mesh.position.set(position4.x, position4.y, position4.z);
    
        //this.app.scene.add(mesh);
        this.small_jar_meshes.push(mesh);


        
    }

    drawBigJarSurface() {
        // Declare local variables
        let controlPoints;
        let surfaceData;
        let mesh;
        let orderU = 3;
        let orderV = 4;
    
       
        controlPoints = [
            [
                [1, 0, 0, 1],
                [0, 1, 0, 1],
                [0, 1, 0, 1],
                [1, 1, 0, 1/3],
                [1, 3, 0, 1]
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
                [2, 0, 0, 1],
                [3, 1, 0, 1],
                [3, 1, 0, 1],
                [2, 1, 0, 1/3],
                [2, 3, 0, 1]
            ]
        ];
        
        // Big Jar 1
    
        let position = new THREE.Vector3(-1.5, 0, 0);
    
        surfaceData = this.builder.build(controlPoints, orderU, orderV, this.samplesU, this.samplesV, this.jar_material);
    
        mesh = new THREE.Mesh(surfaceData, this.jar_material);
    
        //mesh.rotation.x = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(1,1.3,1);
        mesh.position.set(position.x, position.y, position.z);
    
        //this.app.scene.add(mesh);
        this.big_jar_meshes.push(mesh);

        // ----------------- 2nd side of jar 

        let position2 = new THREE.Vector3(1.5, 0, 0);

        mesh = new THREE.Mesh(surfaceData, this.jar_material);
    
        mesh.rotation.y = Math.PI;  // Rotate to form a semi-sphere
        mesh.scale.set(1,1.3,1);
        mesh.position.set(position2.x, position2.y, position2.z);
    
        //this.app.scene.add(mesh);
        this.big_jar_meshes.push(mesh);
        
    }

    
    
    /**
     * updates the diffuse plane color and the material
     * @param {THREE.Color} value 
     */
    updateDiffusePlaneColor(value) {
        this.diffusePlaneColor = value
        this.planeMaterial.color.set(this.diffusePlaneColor)
    }
    /**
     * updates the specular plane color and the material
     * @param {THREE.Color} value 
     */
    updateSpecularPlaneColor(value) {
        this.specularPlaneColor = value
        this.planeMaterial.specular.set(this.specularPlaneColor)
    }
    /**
     * updates the plane shininess and the material
     * @param {number} value 
     */
    updatePlaneShininess(value) {
        this.planeShininess = value
        this.planeMaterial.shininess = this.planeShininess
    }





    

    
    /**
     * rebuilds the box mesh if required
     * this method is called from the gui interface
     */
    rebuildBox() {
        // remove boxMesh if exists
        if (this.boxMesh !== undefined && this.boxMesh !== null) {  
            this.app.scene.remove(this.boxMesh)
        }
        this.buildBox();
        this.lastBoxEnabled = null
    }
    
    /**
     * updates the box mesh if required
     * this method is called from the render method of the app
     * updates are trigered by boxEnabled property changes
     */
    updateBoxIfRequired() {
        if (this.boxEnabled !== this.lastBoxEnabled) {
            this.lastBoxEnabled = this.boxEnabled
            if (this.boxEnabled) {
                this.app.scene.add(this.boxMesh)
            }
            else {
                this.app.scene.remove(this.boxMesh)
            }
        }
    }


    rebuildCylinder() {
        // remove cylinderMesh if exists
        if (this.cylinderMesh !== undefined && this.cylinderMesh !== null) {  
            this.app.scene.remove(this.cylinderMesh)
        }
        this.buildCylinder();
        this.lastCylinderEnabled = null
    }
    
    /**
     * updates the box mesh if required
     * this method is called from the render method of the app
     * updates are trigered by boxEnabled property changes
     */
    updateCylinderIfRequired() {
        if (this.cylinderEnabled !== this.lastCylinderEnabled) {
            this.lastCylinderEnabled = this.cylinderEnabled
            if (this.cylinderEnabled) {
                this.app.scene.add(this.cylinderMesh)
            }
            else {
                this.app.scene.remove(this.cylinderMesh)
            }
        }
    }


    rebuildCone() {
        // remove cylinderMesh if exists
        if (this.coneMesh !== undefined && this.coneMesh !== null) {  
            this.app.scene.remove(this.coneMesh)
        }
        this.buildCone();
        this.lastConeEnabled = null
    }
    
    /**
     * updates the box mesh if required
     * this method is called from the render method of the app
     * updates are trigered by boxEnabled property changes
     */
    updateConeIfRequired() {
        if (this.coneEnabled !== this.lastConeEnabled) {
            this.lastConeEnabled = this.coneEnabled
            if (this.coneEnabled) {
                this.app.scene.add(this.coneMesh)
            }
            else {
                this.app.scene.remove(this.coneMesh)
            }
        }
    }


    rebuildPoly() {
        // remove cylinderMesh if exists
        if (this.polyMesh !== undefined && this.polyMesh !== null) {  
            this.app.scene.remove(this.polyMesh)
        }
        this.buildPoly();
        this.lastPolyEnabled = null
    }
    
    /**
     * updates the box mesh if required
     * this method is called from the render method of the app
     * updates are trigered by boxEnabled property changes
     */
    updatePolyIfRequired() {
        if (this.polyEnabled !== this.lastPolyEnabled) {
            this.lastPolyEnabled = this.polyEnabled
            if (this.polyEnabled) {
                this.app.scene.add(this.polyMesh)
            }
            else {
                this.app.scene.remove(this.polyMesh)
            }
        }
    }

    /**
     * updates the contents
     * this method is called from the render method of the app
     * 
     */
    update() {
        // check if box mesh needs to be updated

        /*
        this.updateBoxIfRequired()
        this.updateCylinderIfRequired()
        this.updateConeIfRequired()
        this.updatePolyIfRequired()

        */

 
    }



}

export { MyContents };