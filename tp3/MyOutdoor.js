import * as THREE from 'three';

class MyOutdoor{

    constructor(info) {

        this.infoList = info;
        this.mesh = this.build();

        




    }

    build() {

        
        let infoLength = Object.keys(this.infoList).length;

        let group = new THREE.Group();
        let box = new THREE.BoxGeometry(6, infoLength, 0.5);
        let material = new THREE.MeshBasicMaterial({color: 0x000000});
        let mesh = new THREE.Mesh(box, material);

        mesh.position.y = 3;

        //let text = this.writeText("Hello World!");
        //text.position.x = 1;

        this.textGroup = new THREE.Group();

        /*
        let counter = 0;
        for (const key in this.infoList) {
            if (this.infoList.hasOwnProperty(key)) {
                let resultString = `${key}: ${this.infoList[key]}`;
                let linePos = (mesh.position.y + (infoLength / 2)) - (counter * 0.5 + 0.5);
                counter++;
                this.loadSpriteText(resultString).then((textMesh) => {

                    
                    textMesh.position.z = 0.5;
                    group.add(mesh);
                    textMesh.scale.set(0.2, 0.2, 0.2);
                    textMesh.position.y = linePos;
                    this.textGroup.add(textMesh);
                    group.add(this.textGroup);

                    
        
                   
                });

                
            }
        }

        */
        group.add(mesh);

        return group;

    }

    

    setPosition(x, y, z){

        this.mesh.position.x = x;
        this.mesh.position.y = y;
        this.mesh.position.z = z;
    }

    loadSpriteText(text) {
        const loader = new THREE.TextureLoader();
    
        return new Promise((resolve) => {
            loader.load('scenes/t01g03/textures/spritesheet.png', (texture) => {
                const spriteSize = 32; // Assuming each sprite has a size of 32x32 pixels (adjust as needed)
                const canvas = document.createElement('canvas');
                const context = canvas.getContext('2d');
    
                // Calculate the size of the canvas based on the length of the text and sprite size
                const canvasWidth = text.length * spriteSize;
                const canvasHeight = spriteSize; // Assuming one line of sprites
    
                canvas.width = canvasWidth;
                canvas.height = canvasHeight;
    
                for (let i = 0; i < text.length; i++) {
                    const char = text.charAt(i);
                    const hexCharCode = char.charCodeAt(0).toString(16);
                    const firstHexDigit = hexCharCode.charAt(0); // Use the first digit for the line
                    const spriteX = parseInt(hexCharCode.charAt(hexCharCode.length - 1), 16) * spriteSize;
    
                    // Calculate the sprite's y-coordinate based on the first digit of the hex value
                    const spriteY = parseInt(firstHexDigit, 16) * spriteSize;
    
                    /*
                    console.log("Character:", char);
                    console.log("ASCII Code:", char.charCodeAt(0));
                    console.log("Hexadecimal Code:", hexCharCode);
                    console.log("First Hex Digit:", firstHexDigit);
                    console.log("Sprite X:", spriteX);
                    console.log("Sprite Y:", spriteY);*/
    
                    // Use texture.image as the source
                    context.drawImage(texture.image, spriteX, spriteY, spriteSize, spriteSize, i * spriteSize, 0, spriteSize, spriteSize);
                }
    
                const mat_texture = new THREE.CanvasTexture(canvas);
                mat_texture.needsUpdate = true;
    
                const material = new THREE.MeshBasicMaterial({
                    map: mat_texture,
                    side: THREE.DoubleSide,
                    transparent: true,
                });
    
                const mesh = new THREE.Mesh(new THREE.PlaneGeometry(canvasWidth / spriteSize, canvasHeight / spriteSize), material);
                mesh.name = "text";
    
                
                resolve(mesh);
            });
        });
    }
    
    
    
    
    
    

    update(newInfo) {
        // Compare the new infoList with the existing one
        const isInfoListChanged = !isEqual(this.infoList, newInfo);
    
        if (isInfoListChanged) {
            
    
            // Update infoList
            this.infoList = newInfo;

            this.textGroup.clear();
            let infoLength = Object.keys(this.infoList).length;
    
            let counter = 0;
            for (const key in this.infoList) {
                if (this.infoList.hasOwnProperty(key)) {
                    let resultString = `${key}: ${this.infoList[key]}`;
                    let linePos = (this.mesh.position.y + (infoLength / 2)) - (counter * 0.5 + 0.5);
                    counter++;
                    this.loadSpriteText(resultString).then((textMesh) => {
    
                    
                        textMesh.position.z = 0.5;
                        textMesh.scale.set(0.2, 0.2, 0.2);
                        textMesh.position.y = linePos;
                        this.textGroup.add(textMesh);
                        this.mesh.add(this.textGroup);
    
                        
            
                       
                    });
    
                    
                }
            }

            this.textGroup.position.y = 0;
    
            
        }
    }

    






}

function isEqual(obj1, obj2) {
    return JSON.stringify(obj1) === JSON.stringify(obj2);
}

export {MyOutdoor}