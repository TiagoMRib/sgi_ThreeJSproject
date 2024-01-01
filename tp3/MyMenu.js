import * as THREE from 'three';

class MyMenu{

    constructor(){


        this.menu = this.buildMenu();

        this.start = false;

        this.difficulty = 1;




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

    createTextMesh(text, textSize=0.2) {
        this.loadSpriteText(text).then((textMesh) => {
            textMesh.position.z = 0.26;
            textMesh.scale.set(textSize, textSize, textSize);

            return textMesh;
        });
    }


    buildMenu(){


        let menu = new THREE.Group();

        let cylinderBase = new THREE.CylinderGeometry( 4, 4, 0.5, 32 );

        let titleCard = this.createTextMesh("Title", 0.5);

        titleCard.position.y = 0.25; 

        let name1 = this.createTextMesh("Name1 up", 0.2);
        let name2 = this.createTextMesh("Name2 up", 0.2);

        let subject1 = this.createTextMesh("SGI FEUP", 0.4);

        let BoxGeometry = new THREE.BoxGeometry( 1, 1, 2 );

        let startButtonMesh = new THREE.Mesh(BoxGeometry, new THREE.MeshBasicMaterial({color: 0x00ff00}));

        let startButton = new THREE.Group();
        startButton.add(startButtonMesh);
        let startText = this.createTextMesh("Start", 0.6);
        startText.position.x = 0.25;
        startButton.add(startText);

        startButton.name = "startButton"

        menu.add(cylinderBase);
        menu.add(startButton)

        return menu;

    }

    pressButton(buttonMesh){

        buttonMesh.scale.set(1, 0.5, 1); //press
        buttonMesh.material.color.set(0xFF0000); //red

        if(buttonMesh.name == "startButton"){
            this.start=true;

            
        }

    }
}