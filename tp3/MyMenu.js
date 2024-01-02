import * as THREE from 'three';

class MyMenu{

    constructor(){


        this.start = false;

        this.difficulty = 1;

        this.readyList = new Array(6).fill(false);

        this.init();

        




    }

    init() {
        // Call the asynchronous buildMenu method
        this.mesh = this.buildMenu();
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
        return new Promise((resolve) => {
            this.loadSpriteText(text).then((textMesh) => {
                textMesh.position.z = 0.26;
                textMesh.scale.set(textSize, textSize, textSize);
    
                console.log("Menu: text mesh", textMesh);
    
                //this.readyList[id] = true;
    
                resolve(textMesh);
            });
        });
    }


    buildMenu(){


        let menu = new THREE.Group();

        let cylinderBase = new THREE.CylinderGeometry( 4, 4, 0.5, 32 );
        const material = new THREE.MeshBasicMaterial({ color: 0x710193 });
        let baseMesh = new THREE.Mesh(cylinderBase, material);

        baseMesh.rotation.x = Math.PI/2;

        let titleCard = this.createTextMesh("Title", 0.5).then((titleCard) => { titleCard.position.y = 3; menu.add(titleCard); })

         

        let name1 = this.createTextMesh("Name1 up", 0.2);
        let name2 = this.createTextMesh("Name2 up", 0.2);

        let subject1 = this.createTextMesh("SGI FEUP", 0.4);

        let BoxGeometry = new THREE.BoxGeometry( 2, 1, 1 );

        let startButtonMesh = new THREE.Mesh(BoxGeometry, new THREE.MeshBasicMaterial({color: 0x00ff00}));

        startButtonMesh.name = "startButton"

        

        this.startButton = new THREE.Group();
        this.startButton.add(startButtonMesh);
        let startText = this.createTextMesh("Start", 0.6).then((startText) => { startText.position.z = 0.51; startText.scale.set(0.4, 0.4,1); this.startButton.add(startText);})

        this.startButton.name = "startButton"

        this.startButton.position.set(0, -1, 0.5)

        menu.add(baseMesh);
        menu.add(this.startButton)


        let difficultyButtonMesh = new THREE.Mesh(BoxGeometry, new THREE.MeshBasicMaterial({color: 0x00ff00}));

        difficultyButtonMesh.name = "difficultyButton"

        this.difficultyButton = new THREE.Group();
        this.difficultyButton.add(difficultyButtonMesh);
        let difficultyText = this.createTextMesh("Difficulty: 1", 0.6).then((difficultyText) => { difficultyText.position.z = 0.51; difficultyText.scale.set(0.4, 0.4,1); this.difficultyButton.add(difficultyText);})

        this.difficultyButton.name = "difficultyButton"

        this.difficultyButton.position.set(0, 0.5, 0.5)

        menu.add(this.difficultyButton)

        return menu;

    }

    pressButton(buttonMesh){

        

        if(buttonMesh.name == "startButton"){
            buttonMesh.scale.set(1, 1, 0.5); //press
            buttonMesh.children[0].material.color.set(0xFF0000); //red
            this.start=true;

            
        }
        if(buttonMesh.name == "difficultyButton"){
            this.difficulty++;

            if(this.difficulty > 3){
                this.difficulty = 1;
            }

            console.log("Difficulty: ", this.difficultyButton)

            // Create a new difficulty text mesh
        this.createTextMesh(`Difficulty: ${this.difficulty}`, 0.6).then((newDifficultyText) => {
            newDifficultyText.position.z = 0.51;
            newDifficultyText.scale.set(0.4, 0.4, 1);

            // Replace the old difficulty text mesh with the new one
            this.difficultyButton.remove(this.difficultyButton.children[1]); // Remove the old text mesh
            this.difficultyButton.add(newDifficultyText); // Add the new text mesh
        });



            
        }

    }

    isTextReady(){

        return this.readyList.every((value) => value == true);

    }
}

export {MyMenu}