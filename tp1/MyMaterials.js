import * as THREE from 'three';

class MyMaterials {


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