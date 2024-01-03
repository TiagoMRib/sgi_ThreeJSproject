import * as THREE from 'three';

class GhostBillboard {

    constructor(){

        this.sprite = this.build();


    }

    build(){

        const map = new THREE.TextureLoader().load( 'scenes/t01g03/textures/bill_ghost.png' );
        const material = new THREE.SpriteMaterial( { map: map } );

        const sprite = new THREE.Sprite( material );

        return sprite;
    }

}

export {GhostBillboard}