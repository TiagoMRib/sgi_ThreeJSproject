import * as THREE from 'three';
import { MyAxis } from './MyAxis.js';
import { MyNurbsBuilder } from './MyNurbsBuilder.js';
import { MyMaterials } from './MyMaterials.js';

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
        this.lightcolor = 0xffffff;
        this.lightintensity = 350

        

        this.mapSize = 4094

        // box related attributes
        this.boxMesh = null
        this.boxMeshSize = 1.0
        this.boxEnabled = true
        this.lastBoxEnabled = null
        this.boxDisplacement = new THREE.Vector3(0, 0, 2)
        //this.boxScale = new THREE.Vector3(1, 1, 2)


        // MATERIALSS
        this.materialsBuilder = new MyMaterials();


        

        // plane related attributes
        this.diffusePlaneColor = "#00ffff"
        this.specularPlaneColor = "#777777"
        this.planeShininess = 30
        this.planeMaterial = this.materialsBuilder.build_MeshPhongMaterial1(this.diffusePlaneColor , this.specularPlaneColor, 0x000000, this.planeShininess);

        let floorTexture = new THREE.TextureLoader().load('textures/floor_texture.jpg');
        floorTexture.wrapS = THREE.RepeatWrapping;
        floorTexture.wrapT = THREE.RepeatWrapping;

        this.floorMaterial = this.materialsBuilder.build_MeshPhongMaterial2(0xF6EBE6, 0xF6EBE6, 0x000000, 1, floorTexture);

        let wallTexture = new THREE.TextureLoader().load('textures/wall.jpg');
        wallTexture.wrapS = THREE.RepeatWrapping;
        wallTexture.wrapT = THREE.RepeatWrapping;

        wallTexture.repeat.set(2, 1);  // ALTER FREQUENCE HERE

        this.wallMaterial = this.materialsBuilder.build_MeshPhongMaterial2(0xffffff, 0xF6EBE6, 0x000000, 1, wallTexture);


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
        

    }

    buildFrame()
    {
        let woodTexture = new THREE.TextureLoader().load('textures/table.jpg');
        woodTexture.wrapS = THREE.RepeatWrapping;
        woodTexture.wrapT = THREE.RepeatWrapping;
        let frameMaterial = this.materialsBuilder.build_MeshPhongMaterial2(0xffffff, 0xffffff, 0x000000, 1, woodTexture);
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
        this.windowTexture = new THREE.TextureLoader().load('textures/window.jpg');
        this.windowTexture.wrapS = THREE.RepeatWrapping;
        this.windowTexture.wrapT = THREE.RepeatWrapping;
        let windowMaterial = this.materialsBuilder.build_MeshPhongMaterial2(0xFFFFFF, 0xFFFFFF, new THREE.Color("#FF5733").multiplyScalar(0.1), 10, this.windowTexture);

        let window = new THREE.PlaneGeometry( 18, 10 );
        this.windowMesh = new THREE.Mesh( window, windowMaterial ); 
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
    
    
        this.curveGeometry = new THREE.BufferGeometry().setFromPoints( sampledPoints )
    
        this.lineMaterial = this.materialsBuilder.build_LineBasicMaterial(0x013220);
    
        this.stalk = new THREE.Line( this.curveGeometry, this.lineMaterial )
    
        this.stalk.position.set(position.x,position.y,position.z)

        let center = new THREE.CircleGeometry(0.3, 32, 0, Math.PI * 2)

        let centerMaterial = this.materialsBuilder.build_MeshLambertMaterial3(0xFFFF00, THREE.FrontSide, false, 1);

        this.centerMesh = new THREE.Mesh(center, centerMaterial)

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

        let petalMaterial = this.materialsBuilder.build_MeshPhongMaterial1(0x00FFFF, 0x00FFFF, 0x000000, 10);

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

        this.petalgroup.position.set(0.6, -0.025)

        this.petalgroup.scale.set(1/40, 1/40, 1);

        this.flowerBase = new THREE.Group();

        this.flowerBase.add(this.petalgroup);
        this.flowerBase.add(this.centerMesh);
        this.flowerBase.add(this.backcenterMesh);

        this.flowerBase.rotation.y = Math.PI * 0.5
        this.flowerBase.position.set(0.6, 0, 0.6)

    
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
    
    
        this.curve1Geometry = new THREE.BufferGeometry().setFromPoints( sampledPoints )
    
        this.lineMaterial = this.materialsBuilder.build_LineBasicMaterial(0x002777);
    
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



        let paintingMaterial = this.materialsBuilder.build_MeshPhongMaterial1(0xffffff, 0xffffff, 0x000000, 10);

        let painting = new THREE.BoxGeometry( 3.2, 2.5 , 0.1);

        this.paintingMesh = new THREE.Mesh( painting, paintingMaterial );


    }

    buildPictures()
    {

        this.picture1Texture = new THREE.TextureLoader().load('textures/picture1.jpg');  
        this.picture1Texture.wrapS = THREE.RepeatWrapping;
        this.picture1Texture.wrapT = THREE.RepeatWrapping;
        let picture1Material = this.materialsBuilder.build_MeshPhongMaterial2(0xffffff, 0xffffff, 0x000000, 10, this.picture1Texture);

        this.picture2Texture = new THREE.TextureLoader().load('textures/picture2.jpg');
        this.picture2Texture.wrapS = THREE.RepeatWrapping;
        this.picture2Texture.wrapT = THREE.RepeatWrapping;
        let picture2Material = this.materialsBuilder.build_MeshPhongMaterial2(0xffffff, 0xffffff, 0x000000, 10, this.picture2Texture);

        let picture1 = new THREE.PlaneGeometry( 4, 6 );
        this.picture1Mesh = new THREE.Mesh( picture1, picture1Material ); 
        this.picture1Mesh.rotation.y = Math.PI;
        this.picture1Mesh.position.set(0,-3.25,-0.1);

        this.picture1_group = new THREE.Group();
        this.picture1_group.add(this.buildFrame());
        this.picture1_group.add(this.picture1Mesh);
        this.picture1_group.position.set( 4, 6, 22.25); 

        let picture2 = new THREE.PlaneGeometry( 4, 6 );
        this.picture2Mesh = new THREE.Mesh( picture2, picture2Material ); 
        this.picture2Mesh.rotation.y = Math.PI;
        this.picture2Mesh.position.set(0,-3.25,-0.1);

        this.picture2_group = new THREE.Group();
        this.picture2_group.add(this.buildFrame());
        this.picture2_group.add(this.picture2Mesh);
        this.picture2_group.position.set( -4, 6, 22.25);         

    }

    /**
     * builds the box mesh with material assigned
     */
    buildWalls() {    
        let floor = new THREE.PlaneGeometry( 30, 30 );
        this.floorMesh = new THREE.Mesh( floor, this.floorMaterial );
        this.floorMesh.rotation.x = -Math.PI / 2;
        this.floorMesh.position.y = -15;

        let rightWall = new THREE.PlaneGeometry( 30, 30 );
        this.rightWallMesh = new THREE.Mesh( rightWall, this.wallMaterial ); // rightWallMaterial TBD
        this.rightWallMesh.rotation.x = -0;
        this.rightWallMesh.position.x = 0;
        this.rightWallMesh.position.y = 0;
        this.rightWallMesh.position.z = -15;

        let backWall = new THREE.PlaneGeometry( 30, 30 );
        this.backWallMesh = new THREE.Mesh( backWall, this.wallMaterial ); // backWallMaterial TBD
        this.backWallMesh.rotation.y = Math.PI / 2;
        this.backWallMesh.position.x = -15;
        this.backWallMesh.position.y = 0;
        this.backWallMesh.position.z = 0;

        let leftWall = new THREE.PlaneGeometry( 30, 30 );
        this.leftWallMesh = new THREE.Mesh( leftWall, this.wallMaterial ); // leftWallMaterial TBD
        this.leftWallMesh.rotation.y = Math.PI;
        this.leftWallMesh.position.x = 0;
        this.leftWallMesh.position.y = 0;
        this.leftWallMesh.position.z = 15;       

        let frontWall = new THREE.PlaneGeometry( 30, 30 );
        this.frontWallMesh = new THREE.Mesh( frontWall, this.wallMaterial ); // frontWallMaterial TBD
        this.frontWallMesh.rotation.y = -Math.PI / 2;
        this.frontWallMesh.position.x = 15;
        this.frontWallMesh.position.y = 0;
        this.frontWallMesh.position.z = 0;

        let doorTexture = new THREE.TextureLoader().load('textures/door.jpg');
        doorTexture.wrapS = THREE.RepeatWrapping;
        doorTexture.wrapT = THREE.RepeatWrapping;

        let doorMaterial = this.materialsBuilder.build_MeshPhongMaterial2(0xF6EBE6, 0xF6EBE6, 0x000000, 1, doorTexture);

        let door = new THREE.PlaneGeometry( 10, 20 );
        this.doorMesh = new THREE.Mesh( door, doorMaterial ); // rightWallMaterial TBD
        this.doorMesh.rotation.y = -Math.PI / 2;
        this.doorMesh.position.x = 29.9;
        this.doorMesh.position.y = -5;
        this.doorMesh.position.z = 0;

        

    }

    buildTable() {

        // Create table top

        // plane related attributes
        //texture
        this.tableTexture = new THREE.TextureLoader().load('textures/table.jpg');
        this.tableTexture.wrapS = THREE.RepeatWrapping;
        this.tableTexture.wrapT = THREE.RepeatWrapping;

        // relating texture and material:
        this.tableMaterial = this.materialsBuilder.build_MeshPhongMaterial2(
            0xF6D108, "rgb(0,0,0)", "#000000", 90, this.tableTexture)


        this.table = new THREE.Group();
   
        let box = new THREE.BoxGeometry( 20, 0.5 ,10);
        let boxMesh = new THREE.Mesh( box, this.tableMaterial );

        boxMesh.position.y = 0.25;
        
        this.table.add(boxMesh);


        // Create Cylinders

        // Create Cylinders using MeshStandardMaterial
        let cylinderMaterial = this.materialsBuilder.build_MeshStandardMaterial("#C0C0C0", 1.0, 0.3)
        
        let cylinder = new THREE.CylinderGeometry(0.4, 0.4, 5);
        
        let cylinderMesh1 = new THREE.Mesh( cylinder, cylinderMaterial );
        
        cylinderMesh1.position.x = 9;
        cylinderMesh1.position.y = -2.5;
        cylinderMesh1.position.z = 4;
        this.table.add( cylinderMesh1 );

        let cylinderMesh2 = new THREE.Mesh( cylinder, cylinderMaterial );

        cylinderMesh2.position.x = -9;
        cylinderMesh2.position.y = -2.5;
        cylinderMesh2.position.z = 4;
        this.table.add( cylinderMesh2 );

        let cylinderMesh3 = new THREE.Mesh( cylinder, cylinderMaterial );

        cylinderMesh3.position.x = -9;
        cylinderMesh3.position.y = -2.5;
        cylinderMesh3.position.z = -4;
        this.table.add( cylinderMesh3 );

        let cylinderMesh4 = new THREE.Mesh( cylinder, cylinderMaterial );

        cylinderMesh4.position.x = 9;
        cylinderMesh4.position.y = -2.5;
        cylinderMesh4.position.z = -4;
        this.table.add( cylinderMesh4 );
        

    }

    buildChair() {


        let chairGroup = new THREE.Group();

        let box = new THREE.BoxGeometry( 5, 0.5 , 5);
        let sitMesh = new THREE.Mesh( box, this.tableMaterial );

        sitMesh.position.y = 0.25;

        chairGroup.add(sitMesh);

        let back = new THREE.BoxGeometry( 5, 6 , 0.5);
        let backMesh = new THREE.Mesh( back, this.tableMaterial );

        backMesh.position.set(0, 3.5 , 2.25)

        chairGroup.add(backMesh);



        // Create Cylinders

        // Create Cylinders using MeshStandardMaterial
        let cylinderMaterial = this.materialsBuilder.build_MeshStandardMaterial("#C0C0C0", 1.0, 0.3);

        
        let cylinder = new THREE.CylinderGeometry(0.2, 0.2, 3);
        
        let legMesh1 = new THREE.Mesh( cylinder, cylinderMaterial );
        
        legMesh1.position.x = 2;
        legMesh1.position.y = -1.5;
        legMesh1.position.z = 2;
        chairGroup.add( legMesh1 );

        let legMesh2 = new THREE.Mesh( cylinder, cylinderMaterial );
        legMesh2.position.x = 2;
        legMesh2.position.y = -1.5;
        legMesh2.position.z = -2;
        chairGroup.add( legMesh2 );

        let legMesh3 = new THREE.Mesh( cylinder, cylinderMaterial );
        legMesh3.position.x = -2;
        legMesh3.position.y = -1.5;
        legMesh3.position.z = 2;
        chairGroup.add( legMesh3 );

        let legMesh4 = new THREE.Mesh( cylinder, cylinderMaterial );
        legMesh4.position.x = -2;
        legMesh4.position.y = -1.5;
        legMesh4.position.z = -2;
        chairGroup.add( legMesh4 );

        return chairGroup;
        

    }

    buildChest() {

        let woodenTexture = new THREE.TextureLoader().load('textures/oldwood.jpg');
        woodenTexture.wrapS = THREE.RepeatWrapping;
        woodenTexture.wrapT = THREE.RepeatWrapping;

        let woodenMaterial = this.materialsBuilder.build_MeshPhongMaterial2(
            0x80461B, "rgb(0,0,0)", "#000000", 90, woodenTexture)
   
        let box = new THREE.BoxGeometry(8 , 4 ,4);
        let boxMesh = new THREE.Mesh( box, woodenMaterial );

        let goldenMaterial = this.materialsBuilder.build_MeshStandardMaterial(0xFFEA00, 0.2, 1)

        let div = new THREE.BoxGeometry(8 , 0.2 ,4);
        let divMesh = new THREE.Mesh( div, goldenMaterial );

        divMesh.position.y = 2.1;

        let top = new THREE.CylinderGeometry(2, 2, 8, 8, 1, false, 0, Math.PI)
        let topMesh = new THREE.Mesh( top, woodenMaterial );

        topMesh.rotation.z = Math.PI / 2;
        topMesh.position.y = 2.2;

        
        let lockTexture = new THREE.TextureLoader().load('textures/lock.jpg');

        let lockMaterial = this.materialsBuilder.build_MeshPhongMaterial2(
            0xFFEA00, 0xFFEA00, "#000000", 90, lockTexture)

        const lockbaseGeometry = new THREE.CircleGeometry(0.3, 8);
        const lockbaseMesh = new THREE.Mesh(lockbaseGeometry, lockMaterial);
        lockbaseMesh.rotation.z = 0; 
        //lockbaseMesh.rotation.x = Math.PI / 2;
        lockbaseMesh.position.set(0, 2.1, 2.01);


        let lock = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 8, 1, true, 0, 2 * Math.PI)
        let lockMesh = new THREE.Mesh( lock, goldenMaterial );

        lockMesh.rotation.x = Math.PI / 2;
        lockMesh.position.z = 2;
        lockMesh.position.y = 2.1;

        this.chest = new THREE.Group();

        this.chest.add(boxMesh);
        this.chest.add(divMesh);
        this.chest.add(topMesh);
        this.chest.add(lockMesh);
        this.chest.add(lockbaseMesh);

    }

    buildBall() {

        let footballTexture = new THREE.TextureLoader().load('textures/football.png');
        footballTexture.wrapS = THREE.RepeatWrapping;
        footballTexture.wrapT = THREE.RepeatWrapping;

        let footballMaterial = this.materialsBuilder.build_MeshPhongMaterial2(
            0xffffff, "rgb(0,0,0)", "#000000", 90, footballTexture)
   
        let football = new THREE.SphereGeometry(1, 32, 32)
        this.footballMesh = new THREE.Mesh( football, footballMaterial );

    }

    buildCake() {

        this.cakeGroup = new THREE.Group();

        // Create dish
        
        let dishMaterial = this.materialsBuilder.build_MeshPhongMaterial1(
            "#ffffda", "#000000", "#000000", 90)

        let dish = new THREE.CylinderGeometry( 3, 3 , 0.2);
        let dishMesh = new THREE.Mesh( dish, dishMaterial );

        dishMesh.position.y = -0.9;

        this.cakeGroup.add(dishMesh);


        // Create cake 

        let cakeMaterial1 = this.materialsBuilder.build_MeshPhongMaterial1(
            "#61371f", "#000000", "#000000", 90);
        let cakeMaterial2 = this.materialsBuilder.build_MeshPhongMaterial1(
            "#963A30", "#000000", "#000000", 90);
        let cakeMaterial3 =  this.materialsBuilder.build_MeshPhongMaterial1(
            "#F2AE87", "#000000", "#000000", 90);

        let cake1 = new THREE.CylinderGeometry( 2, 2 , 0.6, 32, 3, false, 0, 2 * Math.PI - Math.PI/6);
        let cake1Mesh = new THREE.Mesh( cake1, cakeMaterial1 );
        let cake2 = new THREE.CylinderGeometry( 2, 2 , 0.6, 32, 3, false, 0, 2 * Math.PI - Math.PI/6);
        let cake2Mesh = new THREE.Mesh( cake2, cakeMaterial2 );
        let cake3 = new THREE.CylinderGeometry( 2, 2 , 0.6, 32, 3, false, 0, 2 * Math.PI - Math.PI/6);
        let cake3Mesh = new THREE.Mesh( cake3, cakeMaterial3 );
        cake1Mesh.position.y = -0.47;
        cake2Mesh.position.y = 0.13;
        cake3Mesh.position.y = 0.73;

        this.cakeGroup.add(cake1Mesh);
        this.cakeGroup.add(cake2Mesh);
        this.cakeGroup.add(cake3Mesh);


        let square = new THREE.PlaneGeometry( 2, 0.6 );
        let square11Mesh = new THREE.Mesh( square, cakeMaterial1 );
        square11Mesh.position.z = 1;
        square11Mesh.position.y = -0.45;
        square11Mesh.rotation.y = -Math.PI/2;

        let square12Mesh = new THREE.Mesh( square, cakeMaterial2 );
        square12Mesh.position.z = 1;
        square12Mesh.position.y = 0.13;
        square12Mesh.rotation.y = -Math.PI/2;

        let square13Mesh = new THREE.Mesh( square, cakeMaterial3 );
        square13Mesh.position.z = 1;
        square13Mesh.position.y = 0.73;
        square13Mesh.rotation.y = -Math.PI/2;

        this.cakeGroup.add(square11Mesh);
        this.cakeGroup.add(square12Mesh);
        this.cakeGroup.add(square13Mesh);

        let square21Mesh = new THREE.Mesh( square, cakeMaterial1 );
        square21Mesh.position.x = -0.5;
        square21Mesh.position.z = 0.87;
        square21Mesh.position.y = -0.45;
        square21Mesh.rotation.y = Math.PI/2 - Math.PI/6;

        let square22Mesh = new THREE.Mesh( square, cakeMaterial2 );
        square22Mesh.position.x = -0.5;
        square22Mesh.position.z = 0.87;
        square22Mesh.position.y = 0.13;
        square22Mesh.rotation.y = Math.PI/2 - Math.PI/6;

        let square23Mesh = new THREE.Mesh( square, cakeMaterial3 );
        square23Mesh.position.x = -0.5;
        square23Mesh.position.z = 0.87;
        square23Mesh.position.y = 0.73;
        square23Mesh.rotation.y = Math.PI/2 - Math.PI/6;

        this.cakeGroup.add(square21Mesh);
        this.cakeGroup.add(square22Mesh);
        this.cakeGroup.add(square23Mesh);

        

        // Create candle

        let candleGroup = new THREE.Group();

        let cylinderMaterial = this.materialsBuilder.build_MeshPhongMaterial1(
            "#ffffff", "#000000", "#000000", 90); 
        let cylinder = new THREE.CylinderGeometry( 0.15, 0.15 , 1, 32, 3, false, 0, Math.PI * 2);
        
        let candleMesh = new THREE.Mesh( cylinder, cylinderMaterial );
        
        candleMesh.position.y = 1.52;

        candleGroup.add(candleMesh);



        // Create flame

        let flameMaterial = this.materialsBuilder.build_MeshPhongMaterial1(
            "#D00328", "#000000", "#000000", 90);

        let flame_below = new THREE.ConeGeometry( 0.13, 0.1);
        let flame_below_Mesh = new THREE.Mesh( flame_below, flameMaterial );
        flame_below_Mesh.rotation.x = Math.PI;
        flame_below_Mesh.position.y = 2.1;

        candleGroup.add(flame_below_Mesh);

        let flame_above = new THREE.ConeGeometry( 0.13, 0.27);
        let flame_above_Mesh = new THREE.Mesh( flame_above, flameMaterial );
        flame_above_Mesh.position.y = 2.285;

        candleGroup.add(flame_above_Mesh);

        let flameLight = new THREE.PointLight( 0xff9500, 5, 2, 2 );  // 0xff9500 - orange
        flameLight.position.set( 0, 2.555, 0 );

        candleGroup.add(flameLight);
        

    

        // add a point light helper for the previous point light
        //const sphereSize = 0.5;
        //this.flameLightHelper = new THREE.PointLightHelper( this.flameLight, sphereSize );

        
    
        this.cakeGroup.add(candleGroup)

        this.cakeGroup.position.set(-2, 1.5, 0);

    
    }

    buildLamp() {

        let lampMaterial = this.materialsBuilder.build_MeshPhongMaterial3(
            "#B87333", "#FFD700", "#000000", 90, THREE.DoubleSide)
        
        let lamp = new THREE.ConeGeometry( 4, 2, 32, 1, true);
        this.lamp_Mesh = new THREE.Mesh( lamp, lampMaterial );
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


    }


    buildLight()
    {

        // add an ambient light
        const ambientLight = new THREE.AmbientLight( 0x6f6f6f, 3);
        

        this.light = ambientLight;
        //this.app.scene.add( pointLightHelper );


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
        const material = this.materialsBuilder.build_LineBasicMaterial(0xff0000);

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
        

        flowerGroup.add(this.flowerBase);
        flowerGroup.add(this.stalk);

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
        wallgroup.scale.set(2, 1, 1.5);

        wallgroup.receiveShadow = true;

        const group = new THREE.Group();
        group.add(wallgroup);
        group.add(this.doorMesh);
        group.add(windowGroup);
        group.add(this.picture1_group);
        group.add(this.picture2_group);
        //group.add(this.frameGroup1);
        //group.add(this.frameGroup2);

        group.position.set(0, 10, 0);
        this.app.scene.add(group);

        this.buildCake()
        
        this.cakeGroup.rotation.y = Math.PI / 4;


        this.buildTable()
        this.buildCake()

        const tableGroup = new THREE.Group();
        tableGroup.add(this.table);
        tableGroup.add(this.cakeGroup);
        tableGroup.position.set(0, 0, 0);
        this.app.scene.add(tableGroup);

        this.chair1 = this.buildChair()
        this.chair2 = this.buildChair()

        this.chair1.position.set(0, -2, 10);
        this.chair1.rotation.y = Math.PI / 4;
        this.app.scene.add(this.chair1);

        this.chair2.position.set(0, -2, -10);
        this.chair2.rotation.y = - Math.PI;
        this.app.scene.add(this.chair2);


        this.buildLamp();
        const lampGroup = new THREE.Group();
        lampGroup.add(this.lamp_Mesh);
        lampGroup.add(this.lampLight);
        lampGroup.add(this.lampTarget);
        //lampGroup.add(this.lampLightHelper);

        lampGroup.add(this.visual);
        
        this.app.scene.add(lampGroup);

        this.buildBalloon();

        this.balloonGroup.position.set(8,10,-10);
        this.app.scene.add(this.balloonGroup);

        this.buildChest();

        this.chest.position.set(-28, -3, -10);
        this.chest.rotation.y = Math.PI / 2
        this.app.scene.add(this.chest);

        this.buildBall();

        this.footballMesh.position.set(-23, -4, 0);
        this.app.scene.add(this.footballMesh);

        this.buildPoleLamp();

        this.poleLamp.position.set(-23,-5, 4);
        this.app.scene.add(this.poleLamp);






        // --------------- Curves ----------------
        this.cubicBezierCurve = null

        // number of samples to use for the curves (not for polyline)
        this.numberOfSamples = 6

        // hull material and geometry
        this.hullMaterial = this.materialsBuilder.build_MeshBasicMaterial(0xffffff, 0.70, true)


        // journal material
        const map = new THREE.TextureLoader().load( 'textures/journal.jpg' );
        map.wrapS = map.wrapT = THREE.RepeatWrapping;
        map.anisotropy = 16;
        map.colorSpace = THREE.SRGBColorSpace;
        this.journal_material = this.materialsBuilder.build_MeshLambertMaterial4(map, THREE.DoubleSide, false, 0.90);

        //jar material
        const jar_map = new THREE.TextureLoader().load( 'textures/jar_texture.jpg' );
        jar_map.wrapS = jar_map.wrapT = THREE.RepeatWrapping;
        jar_map.anisotropy = 16;
        jar_map.colorSpace = THREE.SRGBColorSpace;
        
        this.jar_material = this.materialsBuilder.build_MeshLambertMaterial4(jar_map, THREE.DoubleSide, false, 0.90);

        this.drawJournalSurface()  



        this.drawSmallJarSurface()

        // imitação de terra para o fundo do vaso
        const circle = new THREE.CircleGeometry(1, 32);
        const terr_map = new THREE.TextureLoader().load( 'textures/terra.jpg' );
        terr_map.wrapS = terr_map.wrapT = THREE.RepeatWrapping;
        terr_map.anisotropy = 16;
        terr_map.colorSpace = THREE.SRGBColorSpace;
        this.terr_material = this.materialsBuilder.build_MeshLambertMaterial4(terr_map, THREE.FrontSide, false, 0.90);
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

    updateLightColor(color) {
        this.lightcolor = color;
        this.lampLight.color.set(color); // Update the light color
        this.visual.color.set(color);
    }
    
    updateLightIntensity(intensity) {
        this.lightintensity = intensity;
        this.lampLight.intensity = intensity; // Update the light intensity
    }

    changeTexture(textureName) {

        let path = null;
        // Replace 'yourObject' with the actual variable representing your object
        switch (textureName) {
          case 'texture1':
            path = 'textures/window.jpg'
            break;
          case 'texture2':
            path = 'textures/window2.jpg'
            break;
          case 'texture3':
            path = 'textures/window3.jpg'
            break;
          case 'texture4':
                path = 'textures/window4.jpg'
                break;
          default:
            path = 'textures/window.jpg'
            // Handle default case or do nothing
        }
        this.windowTexture = new THREE.TextureLoader().load(path);

        this.windowMesh.material = this.materialsBuilder.build_MeshPhongMaterial2(0xFFFFFF, 0xFFFFFF, 0x000000, 10, this.windowTexture);
        this.windowMesh.material.needsUpdate = true;

      }


    /**
     * updates the contents
     * this method is called from the render method of the app
     * 
     */
    update() {
        // check if box mesh needs to be updated

 
    }



}

export { MyContents };