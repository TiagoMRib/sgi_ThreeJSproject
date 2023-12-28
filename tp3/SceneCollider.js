import * as THREE from 'three';

class SceneObject {
    constructor(mesh) {
        this.mesh = mesh;
        this.collisionBox = new THREE.Box3().setFromObject(mesh);
    }
}


class SceneCollider {

    constructor() {

        this.colliderGroup = new THREE.Group();

        this.boxList = [];
        
    }


    traverseScene(scene){

        console.log("Scene Collider: Traversing scene: ", scene.name)

        if (scene.name == "floor")
        {
            console.log("Scene Collider: Scene is floor");
            return;
        }

        if (scene.type == "Group") {
            console.log("Scene Collider: Scene is group");
        }

        if (scene.type == "Mesh") {
            console.log("Scene Collider: Scene is mesh");

            console.log("Scene Collider: Computing bounding box for mesh: ", scene);

            const box = new SceneObject(scene);

            this.boxList.push(box);
            return;
        }

        for (let i=0; i< scene.children.length; i++)
        {
            let child = scene.children[i];
            console.log("Child: ", child.name)
            this.traverseScene(child);
        }



    }

    
}

export { SceneCollider };