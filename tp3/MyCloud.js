import * as THREE from 'three';

/** Represents a plane with nrDivs divisions along both axis, with center at (0,0) */

class MyCloud {

	constructor(app, radius = 5, widthSegments = 32, heightSegments = 32) {
		this.app = app
		this.geometry = new THREE.SphereGeometry(radius, widthSegments, heightSegments);
		this.material = new THREE.MeshPhongMaterial( { side: THREE.DoubleSide } ); 
		this.mesh = new THREE.Mesh( this.geometry, this.material )
		this.mesh.scale.set(0.1,0.05,0.15);
        this.mesh.position.x = -10;
        this.mesh.position.y = 10;
        this.mesh.position.z = 5;
		this.setFillMode()
	}

	setFillMode() { 
		this.material.wireframe = false;
		this.material.needsUpdate = true;
	}

	setLineMode() { 
		this.material.wireframe = true;
		this.material.needsUpdate = true;
	}

	setWireframe(value) {
		if (value) {
			this.setLineMode()
		} else {
			this.setFillMode()
		}
	}

}

export {MyCloud}

