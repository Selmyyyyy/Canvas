console.log('hello world!');

const myCanvas = document.getElementById('my-canvas');

console.log('canvas', myCanvas.clientWidth, myCanvas.height);

const ctx = myCanvas.getContext('2d');

// ctx.fillRect(10, 10, 100, 50);

// ctx.fillStyle = 'red';

// ctx.fillRect(500, 300, 90, 10);

// ctx.fillRect(200, 200, 30, 30);

// ctx.strokeStyle = 'Orange';

// ctx.strokeRect(500, 600, 100, 100);

// for (let i = 0; i < 100; i++) {

//     const red = Math.round(Math.random() * 225);
//     const blue = Math.round(Math.random() * 225);
//     const green = Math.round(Math.random() * 225);
//     const alpha = Math.random();

//     ctx.fillStyle = 'rgb(' + red + ',' + green + ',' + blue + ',' + alpha + ')';

//     const randomX = Math.random() * 800;
//     const randomY = Math.random() * 800;

//     const randomW = Math.random() * 400;
//     const randomH = Math.random() * 400;




//     ctx.fillRect(randomX, randomY, randomW, randomH);





// }

// setInterval(() => {

//     // ctx.fillStyle = 'rgba(225, 225, 225, 0.1)';

//     // ctx.clearRect(0, 0, 800, 800);



//  const red = Math.round(Math.random() * 225);
//     const blue = Math.round(Math.random() * 225);
//     const green = Math.round(Math.random() * 225);
//     const alpha = Math.random();

//     ctx.fillStyle = 'rgb(' + red + ',' + green + ',' + blue + ',' + alpha + ')';

//     const randomW = Math.random() * 400;
//     const randomH = Math.random() * 400;

//     const randomX = Math.random() * (800 - randomW);
//     const randomY = Math.random() * (800 - randomW);



//     ctx.fillRect(randomX, randomY, randomW, randomH);



// }, 100)

// const rettangolo = {
//     x: 400,
//     y: 400,
//     width: 10,
//     height: 10
// }

// setInterval(() => {

//     ctx.clearRect(0, 0, 800, 800);

//     rettangolo.x = rettangolo.x + 2;

//     rettangolo.y = rettangolo.y - 1;

//     ctx.fillRect(rettangolo.x, rettangolo.y, rettangolo.width, rettangolo.height);
// }, 10);

// ctx.fillRect(rettangolo.x, rettangolo.y, rettangolo.width, rettangolo.height);

const rectangles = [];

function setup() {

    for (let i = 0; i < 100; i++) {


        const red = Math.round(Math.random() * 225);
        const blue = Math.round(Math.random() * 225);
        const green = Math.round(Math.random() * 225);
        const alpha = Math.random();

        const width = 3;
        const height = 3;

        const randomX = Math.random() * (800 - width);
        const randomY = Math.random() * (800 - height);

        const randomVX = Math.random() * 4 - 2;
        const randomVY = Math.random() * 4 - 2;

        const rect = {
            x: 400,
            y: 400,
            width: width,
            height: height,
            color: 'rgb(' + red + ',' + green + ',' + blue + ',' + alpha + ')',
            vX: randomVX,
            vY: randomVY
        }

        rectangles.push(rect);
    }

}

setup();

console.log(rectangles);

function update() {

    for (const rect of rectangles) {

        rect.x = rect.x + rect.vX;
        rect.y = rect.y + rect.vY;

        if (rect.x + rect.width > 800 || rect.x < 0) {

            rect.vX = rect.vX * -1;

        }

        if (rect.y + rect.height > 800 || rect.y < 0) {

            rect.vY = rect.vY * -1;
        }


        const diceX = Math.random();
        if (diceX > 0.8) {

            rect.vX += Math.random() * 3;

        }
        if (diceX < 0.2) {
            rect.vX -= Math.random() * 3;
        }

        const diceY = Math.random();

        if (diceY > 0.8) {
            rect.vY += Math.random() * 3;
        }
        if (diceY < 0.2) {
            rect.vY -= Math.random() * 3;
        }

        if (rect.vX > 3) {
            rect.vX = 3;

        }

        if (rect.vX < -3) {
            rect.vX = -3;

        } if (rect.vY > 3) {
            rect.vY = 3;

        } if (rect.vY < -3) {
            rect.vY = -3;

        }


    }

}

function draw() {

    // ctx.clearRect(0, 0, 800, 800);        
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.fillRect(0, 0, 800, 800);

    for (const rect of rectangles) {



        for (const rect of rectangles) {

            ctx.fillStyle = rect.color;
            ctx.fillRect(rect.x, rect.y, rect.width, rect.height)
        }
    }

}

setInterval(() => {

    update();

    draw();




}, 18);
