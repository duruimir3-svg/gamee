
class Platform {
    constructor(x, y, type = "normal") {
        this.x = x;
        this.y = y;
        this.w = 80;
        this.h = 12;
        this.type = type;
        this.speed = 2;
        this.broken = false;
    }

    update() {
        if (this.type === "moving") {
            this.x += this.speed;

            if (this.x <= 0 || this.x + this.w >= width) {
                this.speed *= -1;
                this.x = constrain(this.x, 0, width - this.w);
            }
        }
    }

    checkCollision(player) {
        if (this.broken) {
            return false;
        }

        if (
            player.velocityY > 0 &&
            player.x + player.size > this.x &&
            player.x < this.x + this.w &&
            player.y + player.size >= this.y &&
            player.y + player.size - player.velocityY <= this.y
        ) {
            player.y = this.y - player.size;
            player.jump();

            if (this.type === "breaking") {
                this.broken = true;
            }

            return true;
        }

        return false;
    }

    draw() {
        if (this.broken) {
            return;
        }

        push();
        translate(this.x, this.y);
        noStroke();

        // Normal platform
        if (this.type === "normal") {
            fill("#79502E");
            rect(0, 0, this.w, this.h, 5);

            fill("#61AD38");
            rect(0, 0, this.w, 5, 3);

            for (let i = 5; i < this.w - 5; i += 15) {
                triangle(i, 3, i + 5, 8, i + 10, 3);
            }
        }

        // Moving platform
        else if (this.type === "moving") {
            fill("#329C65");
            ellipse(this.w / 2, this.h / 2, this.w, this.h);

            stroke("#A3D97D");
            strokeWeight(1.5);
            line(5, 6, this.w - 5, 6);

            for (let i = 15; i < this.w - 10; i += 15) {
                line(i, 6, i + 5, 2);
                line(i, 6, i + 5, 10);
            }
        }

        // Breaking platform
        else if (this.type === "breaking") {
            fill("#A16B3C");
            rect(0, 0, this.w, this.h, 5);

            stroke("#54341E");
            strokeWeight(2);
            line(40, 0, 34, 5);
            line(34, 5, 44, 8);
            line(44, 8, 38, 12);
        }

        pop();
    }
}

