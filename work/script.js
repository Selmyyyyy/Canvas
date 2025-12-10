console.log('fuochi');

const mycanvas = document.getElementById('my-canvas');

if (!mycanvas) {
    console.error('errore: canvas non trovato!');
} else {
    
    const canvasWidth = mycanvas.width;
    const canvasHeight = mycanvas.height;
    const ctx = mycanvas.getContext('2d');

    const particles = []; 
    
    const gravity = 0.05; 
    const friction = 0.99; 
    const trailOpacity = 0.08; 

    function firework(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = 2; 
        this.vX = (Math.random() * 4) - 2; 
        this.vY = (Math.random() * 4) - 2; 
        this.life = 100; 
        this.alpha = 1; 

        this.update = function() {
            
            this.vY += gravity;
            this.vX *= friction;
            
            this.x += this.vX;
            this.y += this.vY;
            
            this.life--;
            this.alpha = this.life / 100; 
        }

        this.draw = function() {
            
            ctx.fillStyle = this.color.replace('1)', this.alpha + ')');
            
            ctx.fillRect(this.x, this.y, this.size, this.size);
        }
    }

    
    function explode(x, y, num) {
        const red = Math.round(Math.random() * 255);
        const green = Math.round(Math.random() * 255);
        const blue = Math.round(Math.random() * 255);
        
        const baseColor = 'rgba(' + red + ', ' + green + ', ' + blue + ', 1)';

        for (let i = 0; i < num; i++) {
            
            const p = new firework(x, y, baseColor);
            
            const angle = Math.random() * Math.PI * 2; 
            const speed = Math.random() * 8 + 2; 

            p.vX = Math.cos(angle) * speed;
            p.vY = Math.sin(angle) * speed;
            
            particles.push(p);
        }
    }


    function update() {
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.update();

            if (p.life <= 0) {
                particles.splice(i, 1);
            }
        }

        if (Math.random() < 0.02) { 
            const randomX = Math.random() * canvasWidth; 
            const randomY = canvasHeight * 0.8; 
            
            explode(randomX, randomY, 100); 
        }
    }

    function draw() {
        
        ctx.fillStyle = 'rgba(0, 0, 0, ' + trailOpacity + ')'; 
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        for (const p of particles) {
            p.draw();
        }
    }

    function animate() {
        update();
        draw();
        requestAnimationFrame(animate);
    }

    animate();
}