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


    buildRectangle(xy1, xy2, parts_x, parts_y, material){

        let rect = this.calculateRectangleProperties(xy1, xy2);

        let rectangle = new THREE.PlaneGeometry(rect.width, rect.height, parts_x, parts_y);

        let rectangleMesh = new THREE.Mesh(rectangle, material);

        return rectangleMesh;
    }


}

export {MyContentBuilder};