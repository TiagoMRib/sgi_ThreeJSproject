import * as THREE from 'three';
import * as materialsBuilderTHREE from 'three';
//import { MyMaterials } from './MyMaterials.js';
import { MyNurbsBuilder } from './MyNurbsBuilder.js';



class MyContentBuilder {

    constructor(app) {

        this.app = app;
        this.nurbBuilder = new MyNurbsBuilder(app);


    }

    buildCamera(camera) {

        console.log("Camera builder:", camera.type)

        if (camera.type == "perspective"){

            //'id', 'angle', 'near', 'far', 'location', 'target', 'type', 'custom'

            let fov = 2 * Math.atan(Math.tan(camera.angle / 2 * (Math.PI / 180))) * (180 / Math.PI);
            //let aspect = 16 / 9; // not sure
            let aspect = window.innerWidth / window.innerHeight;

            let perspective = new THREE.PerspectiveCamera(fov, aspect, camera.near, camera.far);
            perspective.position.set(camera.location[0], camera.location[1], camera.location[2]);

            perspective.lookAt(camera.target[0], camera.target[1], camera.target[2]);

            return perspective;
        }
        if (camera.type == "orthogonal"){



            // 'id', 'near', 'far', 'location', 'target', 'left', 'right', 'bottom', 'top', 'type', 'custom'

            let orthographic = new THREE.OrthographicCamera(camera.left, camera.right, camera.top, camera.bottom, camera.near, camera.far);

            orthographic.position.set(camera.location[0], camera.location[1], camera.location[2]);

            console.log("camera loc: ", camera.location)
            console.log("camera taregt: ", camera.target)

            orthographic.lookAt(camera.target[0], camera.target[1], camera.target[2]);

            return orthographic;
        }
    }


    calculateRectangleProperties(xy1, xy2) {
        // Parse the input strings to extract the coordinates
        const [x1, y1] = xy1;
        const [x2, y2] = xy2;
    
        // Calculate the width and height of the rectangle
        const width = Math.abs(x2 - x1);
        const height = Math.abs(y2 - y1);
    
        // Calculate the position of the rectangle
        const centerX = (x1 + x2) / 2;
        const centerY = (y1 + y2) / 2;
    
        // Create an object to store the results
        const rectangleProperties = {
            width,
            height,
            position: { x: centerX, y: centerY },
        };
    
        return rectangleProperties;
    }

    calculateBoxProperties(xyz1, xyz2) {
        // Parse the input arrays to extract the coordinates
        const [x1, y1, z1] = xyz1;
        const [x2, y2, z2] = xyz2;
    
        // Calculate the width, height, and depth of the box
        const width = Math.abs(x2 - x1);
        const height = Math.abs(y2 - y1);
        const depth = Math.abs(z2 - z1);
    
        // Calculate the position (center) of the box
        const centerX = (x1 + x2) / 2;
        const centerY = (y1 + y2) / 2;
        const centerZ = (z1 + z2) / 2;
    
        // Create an object to store the results
        const boxProperties = {
            width,
            height,
            depth,
            position: { x: centerX, y: centerY, z: centerZ },
        };
    
        return boxProperties;
    }


    buildRectangle(xy1, xy2, parts_x, parts_y, material){

        let rect = this.calculateRectangleProperties(xy1, xy2);

        let rectangle = new THREE.PlaneGeometry(rect.width, rect.height, parts_x, parts_y);

        let rectangleMesh = new THREE.Mesh(rectangle, material);

        rectangleMesh.position.set(rect.position.x, rect.position.y, 0);

        return rectangleMesh;
    }

    buildTriangle(xyz1, xyz2, xyz3, material){

        let vertices = new Float32Array([
            xyz1[0], xyz1[1], xyz1[2],    // vertex 1
            xyz2[0], xyz2[1], xyz2[2],     // vertex 2
            xyz3[0], xyz3[1], xyz3[2],      // vertex 3
        ]);
        
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
      
 
        const triangleMesh = new THREE.Mesh(geometry, material);
      
        return triangleMesh;
    }

    buildBox(xyz1, xyz2, parts_x, parts_y, parts_z, material){

        let b = this.calculateRectangleProperties(xyz1, xyz2);

        let box = new THREE.BoxGeometry(b.width, b.height, b_depth, parts_x, parts_y, parts_z);

        let boxMesh = new THREE.Mesh(box, material);
        boxMesh.position.set(b.position.x, b.position.y, b.position.z);

        return boxMesh;
    }

    buildCylinder(base, top, height, slices, stacks, thetastart, thetalength, capsclose, material){



        let cylinder = new THREE.CylinderGeometry(top, base, height, slices, stacks, capsclose, thetastart, thetalength);

        let cylinderMesh = new THREE.Mesh(cylinder, material);

        return cylinderMesh;
    }

    buildNurbs(degree_u, degree_v, parts_u, parts_v, distance, type, controlpoints, material){

        console.log("Control points: ", controlpoints)

        let surface = this.nurbBuilder.build(controlpoints, degree_u, degree_v, parts_u, parts_v)  

        let nurbsMesh = new THREE.Mesh( surface, material);


        return nurbsMesh;

    }


    // LIGHT SECTION

    /* light properties:
        child.type, 
        child.color, 
        child.intensity, 
        child.distance, 
        child.decay, 
        child.castshadow, 
        child.position,
        child.enabled,
        child.shadowfar,
        child.shadowmapsize
    */
    buildLight(child){
        const color = new THREE.Color(child.color.r, child.color.g, child.color.b);

        if (child.type == "spotlight"){
            let spotlight = new THREE.SpotLight(color, child.intensity, child.distance, child.angle, child.penumbra, child.decay)
            spotlight.position.set(child.position[0], child.position[1], child.position[2]);
            spotlight.castShadow = Boolean(child.castshadow);
            console.log("Spotlight: ", spotlight.castShadow)

            const targetObject = new THREE.Object3D();
            targetObject.position.set(child.target[0], child.target[1], child.target[2])
            spotlight.target = targetObject;

            const spotLightHelper = new THREE.SpotLightHelper( spotlight, 0x0000ff);
            //this.app.scene.add( spotLightHelper );


            return spotlight;               
        }
        else if (child.type == "pointlight"){
            let pointLight = new THREE.PointLight(color, child.intensity, child.distance, child.decay)
            pointLight.position.set(child.position[0], child.position[1], child.position[2]);

            pointLight.castShadow = Boolean(child.castshadow);

            return pointLight;
        }
        else if (child.type == "directionallight"){
            let directionallight = new THREE.DirectionalLight(color, child.intensity)
            directionallight.position.set(child.position[0], child.position[1], child.position[2]);
            directionallight.castShadow = Boolean(child.castshadow);
        

            //const directionallightHelper = new THREE.DirectionalLightHelper( directionallight, 0xffffff);
            //this.app.scene.add( directionallightHelper );
    
            return directionallight;
        }
    }




    // MATERIAL SECTION

    getTextureFilterConstant(filterString) {
        switch (filterString) {
            case 'NearestFilter':
                return THREE.NearestFilter;
            case 'LinearFilter':
                return THREE.LinearFilter;
            case 'NearestMipmapNearestFilter':
                return THREE.NearestMipmapNearestFilter;
            case 'LinearMipmapNearestFilter':
                return THREE.LinearMipmapNearestFilter;
            case 'NearestMipmapLinearFilter':
                return THREE.NearestMipmapLinearFilter;
            case 'LinearMipmapLinearFilter':
                return THREE.LinearMipmapLinearFilter;
            default:
                console.warn('Unrecognized texture filter:', filterString);
                return THREE.LinearFilter; // Default to a valid filter
        }
    }

    logMaterialDetails(material, texture) { // debug helper
        console.log('Material Information for:');
        console.log('Material id:', material.id);
        console.log('Color:', material.color);
        console.log('Shininess:', material.shininess);
        console.log('Specular:', material.specular);
        console.log('Emissive:', material.emissive);
        console.log('texlength_s:', material.texlength_s);
        console.log('texlength_t:', material.texlength_t);
        console.log('Custom:', material.custom);
    
        if (texture) {
            console.log('Texture Information:');
            console.log('Texture id:', texture.id);
            console.log('Texture filepath:', texture.filepath);
            console.log('Texture isVideo:', texture.isVideo);
            console.log('Texture magFilter:', texture.magFilter);
            console.log('Texture minFilter:', texture.minFilter);
            console.log('Texture mipmaps:', texture.mipmaps);
            console.log('Texture anisotropy:', texture.anisotropy);
            console.log('Texture type:', texture.type);
            console.log('Custom:', texture.custom);
        }
    }

    buildMaterial(material, texture){

        //Material: id,color,specular,emissive,shininess,wireframe,shading,textureref,texlength_s,texlength_t,twosided,bump_ref,bump_scale,type,custom
        //Texture: id,filepath,isVideo,magFilter,minFilter,mipmaps,anisotropy,type,custom

        if (!material || !material.color) {
            console.error("Invalid or missing material properties.");
            return null;
        }

    
        
        if (material.shininess === undefined) {
            material.shininess = 0;
        }
        if (material.specular === undefined) {
            material.specular = 0xffffff;
        }
    
        
        const customProperties = material.custom || {};
    
        
        const materialParams = {
            color: material.color,
            shininess: material.shininess,
            specular: material.specular,
            emissive: material.emissive,
        };
    
        if (texture) {
            const textureTHREE = new THREE.TextureLoader().load(texture.filepath);
        
            // Additional texture-related properties
            textureTHREE.anisotropy = texture.anisotropy || 1;
            textureTHREE.magFilter = this.getTextureFilterConstant(texture.magFilter) || THREE.LinearFilter;
            textureTHREE.minFilter = this.getTextureFilterConstant(texture.minFilter) || THREE.LinearMipmapLinearFilter;
            textureTHREE.mipmaps = texture.mipmaps || true;

            /*if (material.texlength_s !== undefined && material.texlength_t !== undefined) {

                    console.log("Warning here")
                    
                    textureTHREE.wrapS = material.texlength_s;
                    textureTHREE.wrapT = material.texlength_t;

            } */
        
            // Assign custom properties to the texture object
            const customTexture = texture.custom || {};
            Object.assign(textureTHREE, customTexture);
        
            materialParams.map = textureTHREE;
        }
    
        if (material.twosided !== undefined) {
            materialParams.side = material.twosided ? THREE.DoubleSide : THREE.FrontSide;
        }
        /*if (material.texlength_s !== undefined && material.texlength_t !== undefined) {
            if (materialParams.map) {
                
                materialParams.map.repeat.set(1/ material.texlength_s, 1/ material.texlength_t);
            }
        } */
    
        if (material.bump_ref !== null && material.bump_ref !== undefined) {
            const bumpMapTHREE = new THREE.TextureLoader().load(material.bump_ref);
            materialParams.bumpMap = bumpMapTHREE;
            materialParams.bumpScale = material.bump_scale || 1;
        }
    
        
        Object.assign(materialParams, customProperties);
    
        return new THREE.MeshPhongMaterial(materialParams);
    }
    


}

export {MyContentBuilder};