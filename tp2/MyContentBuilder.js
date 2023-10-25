import * as THREE from 'three';
import * as materialsBuilderTHREE from 'three';
//import { MyMaterials } from './MyMaterials.js';
//import { MyNurbsBuilder } from './MyNurbsBuilder.js';



class MyContentBuilder {

    constructor(app) {

        this.app = app;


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

        rectangleMesh.position.set(rect.position);

        return rectangleMesh;
    }

    buildBox(xyz1, xyz2, parts_x, parts_y, parts_z, material){

        let b = this.calculateRectangleProperties(xyz1, xyz2);

        let box = new THREE.BoxGeometry(b.width, b.height, b_depth, parts_x, parts_y, parts_z);

        let boxMesh = new THREE.Mesh(box, material);
        boxMesh.position.set(b.position);

        return boxMesh;
    }

    buildCylinder(base, top, height, slices, stacks, thetastart, thetalength, capsclose, material){


        let cylinder = new THREE.CylinderGeometry(top, base, height, slices, stacks, capsclose, thetastart, thetalength);

        let cylinderMesh = new THREE.Mesh(cylinder, material);

        return cylinderMesh;
    }

    buildPointlight(color, position, enabled, intensity, distance, decay, castshadow, shadowfar, shadowmapsize)
    {

        let light = new THREE.PointLight(color, intensity, distance, decay);
        return light;
    }


}

export {MyContentBuilder};