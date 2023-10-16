import * as THREE from 'three';

class MyMaterials {

    constructor() {

        // INIT ALL THE MATERIALS

        // balloon and Springs material
        this.balloonMaterial = this.build_MeshLambertMaterial2(0xff0000, true, 0.8);
        this.springMaterial = this.build_MeshLambertMaterial2(0xff0000, true, 0.8);
        this.decorPlantsMaterial = this.build_MeshLambertMaterial2(0x4E2C18, true, 0.8);



        //jar materials
        const jar_map = new THREE.TextureLoader().load( 'textures/jar_texture.jpg' );
        jar_map.wrapS = jar_map.wrapT = THREE.RepeatWrapping;
        jar_map.anisotropy = 16;
        jar_map.colorSpace = THREE.SRGBColorSpace;
        this.jar_material = this.build_MeshLambertMaterial4(jar_map, THREE.DoubleSide, false, 0.90);
        
        this.bigJarTexture = new THREE.TextureLoader().load('textures/big_jar_texture.jpg');
        this.bigJarTexture.wrapS = THREE.MirroredRepeatWrapping;
        this.bigJarTexture.wrapT = THREE.MirroredRepeatWrapping;

        this.bigJarMaterial = new THREE.MeshLambertMaterial({
            color: 0xdddbcc,
            side: THREE.DoubleSide,
            emissive: "#000000",
            map: this.bigJarTexture })

        let planeSizeU = 3;
        let planeSizeV = 4;
        let planeUVRate = planeSizeV / planeSizeU;

        let bigJarTextureUVRate = 3000 / 3000; // image dimensions
        let bigJarTextureRepeatU = 1;
        let bigJarTextureRepeatV = bigJarTextureRepeatU * planeUVRate * bigJarTextureUVRate;

        this.bigJarTexture.repeat.set(bigJarTextureRepeatU, bigJarTextureRepeatV );


        // journal material
        const map = new THREE.TextureLoader().load( 'textures/journal.jpg' );
        map.wrapS = map.wrapT = THREE.RepeatWrapping;
        map.anisotropy = 16;
        map.colorSpace = THREE.SRGBColorSpace;
        this.journal_material = this.build_MeshLambertMaterial4(map, THREE.DoubleSide, false, 0.90);
 
        // table material
        this.woodTexture = new THREE.TextureLoader().load('textures/table.jpg');
        this.woodTexture.wrapS = THREE.RepeatWrapping;
        this.woodTexture.wrapT = THREE.RepeatWrapping;
        this.woodMaterial = this.build_MeshPhongMaterial2(
            0xF6D108, "rgb(0,0,0)", "#000000", 90, this.woodTexture)

        // floor material
        let floorTexture = new THREE.TextureLoader().load('textures/floor_texture.jpg');
        floorTexture.wrapS = THREE.RepeatWrapping;
        floorTexture.wrapT = THREE.RepeatWrapping;
        this.floorMaterial = this.build_MeshPhongMaterial2(0xF6EBE6, 0xF6EBE6, 0x000000, 1, floorTexture);

        // wall material
        let wallTexture = new THREE.TextureLoader().load('textures/wall.jpg');
        wallTexture.wrapS = THREE.RepeatWrapping;
        wallTexture.wrapT = THREE.RepeatWrapping;
        wallTexture.repeat.set(2, 1);  // ALTER FREQUENCE HERE
        this.wallMaterial = this.build_MeshPhongMaterial2(0xffffff, 0xF6EBE6, 0x000000, 1, wallTexture);

        // door material
        let doorTexture = new THREE.TextureLoader().load('textures/door.jpg');
        doorTexture.wrapS = THREE.RepeatWrapping;
        doorTexture.wrapT = THREE.RepeatWrapping;
        this.doorMaterial = this.build_MeshPhongMaterial2(0xF6EBE6, 0xF6EBE6, 0x000000, 1, doorTexture);

        // imitação de terra para o fundo do vaso
        const terr_map = new THREE.TextureLoader().load( 'textures/terra.jpg' );
        terr_map.wrapS = terr_map.wrapT = THREE.RepeatWrapping;
        terr_map.anisotropy = 16;
        terr_map.colorSpace = THREE.SRGBColorSpace;
        this.terr_material = this.build_MeshLambertMaterial4(terr_map, THREE.FrontSide, false, 0.90);

        // window material 
        this.windowTexture = new THREE.TextureLoader().load('textures/window.jpg');
        this.windowTexture.wrapS = THREE.RepeatWrapping;
        this.windowTexture.wrapT = THREE.RepeatWrapping;
        this.windowMaterial = this.build_MeshPhongMaterial2(
            0xFFFFFF, 0xFFFFFF, 0x000000, 10, this.windowTexture);
    
        // lamp material
        this.lampMaterial = this.build_MeshPhongMaterial3(
            "#B87333", "#FFD700", "#000000", 90, THREE.DoubleSide)

        // pole lamp material
        this.poleLampMaterial = this.build_MeshPhongMaterial5(0xffff77, true, 0.8, 0xffff77);

        // pole material
        this.poleMaterial = this.build_MeshPhongMaterial1(
            "#61371f", "#000000", "#000000", 90);
        
        // dish material
        this.dishMaterial = this.build_MeshPhongMaterial1(
            "#ffffda", "#000000", "#000000", 90)

        // candle material
        this.candleMaterial = this.build_MeshPhongMaterial1(
            "#ffffff", "#000000", "#000000", 90); 

        // flame material
        this.flameMaterial = this.build_MeshPhongMaterial1(
            "#D00328", "#000000", "#000000", 90);

        // cake materials
        this.cakeMaterial1 = this.build_MeshPhongMaterial1(
            "#61371f", "#000000", "#000000", 90);
        this.cakeMaterial2 = this.build_MeshPhongMaterial1(
            "#963A30", "#000000", "#000000", 90);
        this.cakeMaterial3 =  this.build_MeshPhongMaterial1(
            "#F2AE87", "#000000", "#000000", 90);

        // football material
        let footballTexture = new THREE.TextureLoader().load('textures/football.png');
        footballTexture.wrapS = THREE.RepeatWrapping;
        footballTexture.wrapT = THREE.RepeatWrapping;
        this.footballMaterial = this.build_MeshPhongMaterial2(
            0xffffff, "rgb(0,0,0)", "#000000", 90, footballTexture)
   
        // chest materials
        let woodenTexture = new THREE.TextureLoader().load('textures/oldwood.jpg');
        woodenTexture.wrapS = THREE.RepeatWrapping;
        woodenTexture.wrapT = THREE.RepeatWrapping;
        this.oldWoodMaterial = this.build_MeshPhongMaterial2(
            0x80461B, "rgb(0,0,0)", "#000000", 90, woodenTexture)
        this.goldenMaterial = this.build_MeshStandardMaterial(0xFFEA00, 0.2, 1)
        let lockTexture = new THREE.TextureLoader().load('textures/lock.jpg');
        this.lockMaterial = this.build_MeshPhongMaterial2(
            0xFFEA00, 0xFFEA00, "#000000", 90, lockTexture)

        // chair and table cylinders material
        this.cylindersMaterial = this.build_MeshStandardMaterial("#C0C0C0", 1.0, 0.3);

        // frame material
        this.frameMaterial = this.build_MeshPhongMaterial2(0xffffff, 0xffffff, 0x000000, 1, this.woodTexture);

        // pictures materials
        this.picture1Texture = new THREE.TextureLoader().load('textures/picture1.jpg');  
        this.picture1Texture.wrapS = THREE.RepeatWrapping;
        this.picture1Texture.wrapT = THREE.RepeatWrapping;
        this.picture1Material = this.build_MeshPhongMaterial2(0xffffff, 0xffffff, 0x000000, 10, this.picture1Texture);
        this.picture2Texture = new THREE.TextureLoader().load('textures/picture2.jpg');
        this.picture2Texture.wrapS = THREE.RepeatWrapping;
        this.picture2Texture.wrapT = THREE.RepeatWrapping;
        this.picture2Material = this.build_MeshPhongMaterial2(0xffffff, 0xffffff, 0x000000, 10, this.picture2Texture);
        
        // car background material
        this.carBackgroundMaterial = this.build_MeshPhongMaterial1(0xffffff, 0xffffff, 0x000000, 10);

        // flower materials
        this.centerMaterial = this.build_MeshLambertMaterial3(0xFFFF00, THREE.FrontSide, false, 1);
        this.petalMaterial = this.build_MeshPhongMaterial1(0x00FFFF, 0x00FFFF, 0x000000, 10);
        
    }


    // -------------- build_LineBasicMaterial ----------------

    build_LineBasicMaterial(color){
        let lineMaterial = new THREE.LineBasicMaterial( {
             color: color } )
        return lineMaterial;
    }


    // -------------- build_MeshPhongMaterial ----------------
    
    // with basic parameters
    build_MeshPhongMaterial1(color, specular, emissive, shininess) {
        let MeshPhongMaterial = new THREE.MeshPhongMaterial({
            color: color,
            specular: specular,
            emissive: emissive, 
            shininess: shininess
        })
        return MeshPhongMaterial;
    }

    // with texture parameter
    build_MeshPhongMaterial2(color, specular, emissive, shininess, texture) {
        let MeshPhongMaterial = new THREE.MeshPhongMaterial({
            color: color,
            specular: specular,
            emissive: emissive, 
            shininess: shininess,
            map: texture
        })
        return MeshPhongMaterial;
    }

    // with side parameter
    build_MeshPhongMaterial3(color, specular, emissive, shininess, side) {
        let MeshPhongMaterial = new THREE.MeshPhongMaterial({
            color: color,
            specular: specular,
            emissive: emissive, 
            shininess: shininess,
            side: side
        })
        return MeshPhongMaterial;
    }

    // with texture and side parameters
    build_MeshPhongMaterial4(color, specular, emissive, shininess, texture, side) {
        let MeshPhongMaterial = new THREE.MeshPhongMaterial({
            color: color,
            specular: specular,
            emissive: emissive, 
            shininess: shininess,
            map: texture,
            side: side
        })
        return MeshPhongMaterial;
    }

    build_MeshPhongMaterial5(color, transparent, opacity, emissive) {
        return new THREE.MeshPhongMaterial({
            color: color,
            transparent: transparent,
            opacity: opacity,
            emissive: emissive
        });
    }


    // -------------- build_MeshStandardMaterial ----------------

    build_MeshStandardMaterial(color, metalness, roughness) {
        let MeshStandardMaterial = new THREE.MeshStandardMaterial({
            color: color,
            metalness: metalness, // Set metalness to 1 for a fully metallic appearance
            roughness: roughness // Adjust roughness to control specular highlight size
        });
        return MeshStandardMaterial;
    }


    // -------------- build_MeshBasicMaterial ----------------

    build_MeshBasicMaterial(color, opacity, transparent) {
        let MeshBasicMaterial = new THREE.MeshBasicMaterial( {
            color: color,
            opacity: opacity, 
            transparent: transparent
        } );
        return MeshBasicMaterial;
    }


    // -------------- build_MeshLambertMaterial ----------------

    // only with color
    build_MeshLambertMaterial1(color) {
        let MeshLambertMaterial = new THREE.MeshLambertMaterial( { 
            color: color
        });
        return MeshLambertMaterial;
    }

    build_MeshLambertMaterial2(color, transparent, opacity) {
        let MeshLambertMaterial = new THREE.MeshLambertMaterial( { 
            color: color, 
            transparent: transparent,
            opacity: opacity 
        });
        return MeshLambertMaterial;
    }

    // side specified
    build_MeshLambertMaterial3(color, side, transparent, opacity) {
        let MeshLambertMaterial = new THREE.MeshLambertMaterial( { 
            color: color, 
            side: side, 
            transparent: transparent,
            opacity: opacity 
        });
        return MeshLambertMaterial;
    }

    // with texture
    build_MeshLambertMaterial4(map, side, transparent, opacity) {
        let MeshLambertMaterial = new THREE.MeshLambertMaterial( { 
            map: map, 
            side: side, 
            transparent: transparent,
            opacity: opacity 
        });
        return MeshLambertMaterial;
    }

    
}

export {MyMaterials};