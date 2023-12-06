class BVHNode {
    constructor(boundingBox, powerUps = []) {
      this.boundingBox = boundingBox;
      this.powerUps = powerUps;
      this.left = null;
      this.right = null;
    }
  }

  
  function buildBVH(powerUps, depth = 0) {
  
    const splitAxis = depth % 3; // Alternating between x, y, and z.
    powerUps.sort((a, b) => a.position.getComponent(splitAxis) - b.position.getComponent(splitAxis));
  
    const medianIndex = Math.floor(powerUps.length / 2);
    const leftPowerUps = powerUps.slice(0, medianIndex);
    const rightPowerUps = powerUps.slice(medianIndex);
  
    const boundingBox = calculateBoundingBox(powerUps); // See this later
    const node = new BVHNode(boundingBox, powerUps);
  
    if (leftPowerUps.length > 0) {
      node.left = buildBVH(leftPowerUps, depth + 1);
    }
  
    if (rightPowerUps.length > 0) {
      node.right = buildBVH(rightPowerUps, depth + 1);
    }
  
    return node;
  }
  
  function traverseBVH(node, carBox) {
    // Check if the car's bounding box intersects with the node's bounding box.
    if (carBox.intersectsBox(node.boundingBox)) {
      // Check for collisions with power-ups in this node.
      for (const powerUp of node.powerUps) {
        if (carBox.intersectsBox(powerUp.box)) {
          // Collision detected
          console.log('COLLISION DETECTED')
        }
      }
  
      // Recursively traverse child nodes.
      if (node.left) {
        traverseBVH(node.left, carBox);
      }
  
      if (node.right) {
        traverseBVH(node.right, carBox);
      }
    }
  }

  export { BVHNode, buildBVH, traverseBVH };
  
  // USE LIKE THIS
  /*
  const bvhRoot = buildBVH(powerUps);
  
  // During collision detection:
  const carBox = new THREE.Box3(); // Assuming you have the car's bounding box.
  traverseBVH(bvhRoot, carBox);
  */
  