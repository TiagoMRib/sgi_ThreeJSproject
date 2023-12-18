import * as THREE from 'three';

/**
 *  This class contains the contents of out application
 */
class MyPickerInit  {

    /**
       constructs the object
       @param {MyApp} app The application object
    */ 
    constructor(app) {
        this.app = app;
    }

    /**
     * initializes the contents
     */
    init() {  

    }

    setPickerMaterials() {
        // POWER UP MATERIALS
        this.backgroundMaterial = new THREE.MeshBasicMaterial({ color: 0xEFC050 });
        
        const speedTitleTex = new THREE.TextureLoader().load("./scenes/t01g03/textures/speedTitle.png");
        this.speedTitleMaterial = new THREE.MeshBasicMaterial({ map: speedTitleTex, transparent: true });

        //const ghostTitleTex = new THREE.TextureLoader().load("./scenes/t01g03/textures/speedTitle.png");
        //this.ghostTitleMaterial = new THREE.MeshBasicMaterial({ map: ghostTitleTex, transparent: true });

        const speedUpTex = new THREE.TextureLoader().load("./scenes/t01g03/textures/speed.png");
        this.speedUpMaterial = new THREE.MeshBasicMaterial({ map: speedUpTex });

        const ghostPowerTex = new THREE.TextureLoader().load("./scenes/t01g03/textures/ghost.jpg");
        this.ghostPowerMaterial = new THREE.MeshBasicMaterial({ map: ghostPowerTex });

        const speedLabelTex = new THREE.TextureLoader().load("./scenes/t01g03/textures/textAreaLabel.png");
        this.speedLabelMaterial = new THREE.MeshBasicMaterial({ map: speedLabelTex, transparent: true });

        const speedTimeRangeTex = new THREE.TextureLoader().load("./scenes/t01g03/textures/timeRange.png");
        this.speedTimeRangeMaterial = new THREE.MeshBasicMaterial({ map: speedTimeRangeTex, transparent: true });
    }

    createPickerGroups() {

        this.setPickerMaterials();

        // MESHES
        let background = new THREE.PlaneGeometry(8, 5);
        let background1Mesh = new THREE.Mesh(background, this.backgroundMaterial);
        background1Mesh.name = "mySpeedPowerUpBackground"
        background1Mesh.position.z = 45;
        let background2Mesh = new THREE.Mesh(background, this.backgroundMaterial);
        background2Mesh.position.z = 45;

        let title = new THREE.PlaneGeometry(7, 3);
        let title1Mesh = new THREE.Mesh(title, this.speedTitleMaterial);
        title1Mesh.position.y = 1.2;
        title1Mesh.position.z = 45.1;

        let plane1 = new THREE.PlaneGeometry(1.6, 1.6);
        let plane1Mesh = new THREE.Mesh(plane1, this.speedUpMaterial);
        plane1Mesh.name = "speedUp";
        plane1Mesh.position.x = 1.3;
        plane1Mesh.position.y = -0.9;
        plane1Mesh.position.z = 45.1;

        let plane2 = new THREE.PlaneGeometry(2.3, 2.3);
        let plane2Mesh = new THREE.Mesh(plane2, this.ghostPowerMaterial);
        plane2Mesh.name = "ghostPower";
        plane2Mesh.position.y = -0.7;
        plane2Mesh.position.z = 45.1;

        let timeLable = new THREE.PlaneGeometry(1, 0.4);
        let timeLabelMesh = new THREE.Mesh(timeLable, this.speedLabelMaterial);
        timeLabelMesh.position.x = -1.8;
        timeLabelMesh.position.y = -0.35;
        timeLabelMesh.position.z = 45.1;

        let timeRange = new THREE.PlaneGeometry(1.3, 0.4);
        let timeRangeMesh = new THREE.Mesh(timeRange, this.speedTimeRangeMaterial);
        timeRangeMesh.position.y = 0.7;
        timeRangeMesh.position.z = 45.1;


        // GROUPS
        let speedPowerUpGroup = new THREE.Group();
        speedPowerUpGroup.add(background1Mesh);
        speedPowerUpGroup.add(title1Mesh);
        speedPowerUpGroup.add(plane1Mesh);
        speedPowerUpGroup.add(timeLabelMesh);
        speedPowerUpGroup.add(timeRangeMesh);

        let ghostPowerUpGroup = new THREE.Group();
        ghostPowerUpGroup.add(background2Mesh);
        //ghostPowerUpGroup.add(title2Mesh);
        ghostPowerUpGroup.add(plane2Mesh);


        let groupsDict = {
            superSpeed: speedPowerUpGroup,
            ghostPower: ghostPowerUpGroup
        }

        return groupsDict;

    }




   
}
export {MyPickerInit};