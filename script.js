
(() => {

    const canvas = document.getElementById("pondCanvas");
    const ctx = canvas.getContext("2d");

    let w = 0;
    let h = 0;
    let dpr = 1;
    let last = 0;

    const pointer = {
        x: -1000,
        y: -1000,
        active: false
    };

    const fish = [];
    const lilyPads = [];
    const lotuses = [];
    const ripples = [];
    const splashes = [];

    const random = (min, max) =>
        min + Math.random() * (max - min);

    const clamp = (value, min, max) =>
        Math.max(min, Math.min(max, value));


    // UKURAN CANVAS

    function resize() {

        dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        w = canvas.clientWidth;
        h = canvas.clientHeight;

        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createPlants();

        for (let i = 0; i < 8; i++) {
    fish.push(new Koi(i));
}nit

    }


    // IKAN KOI

    class Koi {

        constructor(i) {

            this.x = random(w * .25, w * .85);
            this.y = random(h * .25, h * .85);

            this.angle = random(0, Math.PI * 2);
            this.speed = random(12, 24);
            this.size = random(23, 37);

            this.phase = random(0, Math.PI * 2);
            this.turn = 0;
            this.escape = 0;

            this.pattern = i % 3;

            this.color = [
                "#f2eee0",
                "#e8e1cd",
                "#d8d0b9"
            ][i % 3];

        }


        update(dt, time) {

            const dx = this.x - pointer.x;
            const dy = this.y - pointer.y;

            const distance = Math.hypot(dx, dy);

            // Ikan menjauh dari kursor

            if (pointer.active && distance < 150) {

                this.escape = 1;

                const away = Math.atan2(dy, dx);

                this.turn +=
                    Math.atan2(
                        Math.sin(away - this.angle),
                        Math.cos(away - this.angle)
                    ) * .06;

            }

            this.escape *= Math.pow(.08, dt);

            // Gerakan ikan secara alami

            const target =
                this.angle +
                Math.sin(time * .00022 + this.phase) * .22 +
                this.turn;

            this.angle +=
                Math.atan2(
                    Math.sin(target - this.angle),
                    Math.cos(target - this.angle)
                ) * Math.min(1, dt * .65);

            this.turn *= Math.pow(.06, dt);

            const speed = this.speed * (1 + this.escape * 2.4);

            this.x += Math.cos(this.angle) * speed * dt;
            this.y += Math.sin(this.angle) * speed * dt;

            // Ikan berbalik saat mendekati batas kolam

            const margin = 55;

            if (this.x < margin || this.x > w - margin) {
                this.angle = Math.PI - this.angle;
            }

            if (this.y < margin || this.y > h - margin) {
                this.angle = -this.angle;
            }

            this.x = clamp(this.x, margin, w - margin);
            this.y = clamp(this.y, margin, h - margin);

        }


        draw(time) {

            ctx.save();

            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);

            const s = this.size;

            const tail =
                Math.sin(time * .012 + this.phase) * s * .18;


            // Bayangan ikan

            ctx.globalAlpha = .2;
            ctx.fillStyle = "#00100e";

            ctx.beginPath();

            ctx.ellipse(
                2, 4,
                s * .82, s * .34,
                0, 0, Math.PI * 2
            );

            ctx.fill();

            ctx.globalAlpha = 1;


            // Ekor ikan

            ctx.fillStyle = this.color;

            ctx.beginPath();

            ctx.moveTo(-s * .55, 0);

            ctx.quadraticCurveTo(
                -s * .9,
                -s * .22 + tail,
                -s * 1.15,
                -s * .34 + tail
            );

            ctx.quadraticCurveTo(
                -s * .98,
                0,
                -s * 1.15,
                s * .34 + tail
            );

            ctx.quadraticCurveTo(
                -s * .8,
                s * .2 + tail,
                -s * .55,
                0
            );

            ctx.fill();


            // Sirip

            ctx.fillStyle = "#d9d2bd";
            ctx.globalAlpha = .75;

            ctx.beginPath();

            ctx.ellipse(
                -s * .05,
                -s * .31,
                s * .24,
                s * .12,
                -.4,
                0,
                Math.PI * 2
            );

            ctx.fill();

            ctx.beginPath();

            ctx.ellipse(
                -s * .05,
                s * .31,
                s * .24,
                s * .12,
                .4,
                0,
                Math.PI * 2
            );

            ctx.fill();

            ctx.globalAlpha = 1;


            // Badan ikan

            const gradient = ctx.createLinearGradient(
                0, -s * .3,
                0, s * .3
            );

            gradient.addColorStop(0, "#fffdf0");
            gradient.addColorStop(.5, this.color);
            gradient.addColorStop(1, "#a9b5a7");

            ctx.fillStyle = gradient;

            ctx.beginPath();

            ctx.ellipse(
                0, 0,
                s * .72, s * .31,
                0, 0, Math.PI * 2
            );

            ctx.fill();


            // Corak ikan koi

            if (this.pattern !== 1) {

                ctx.fillStyle =
                    this.pattern === 0
                        ? "#c95e3d"
                        : "#252b26";

                ctx.beginPath();

                ctx.ellipse(
                    s * .25,
                    -s * .04,
                    s * .19,
                    s * .24,
                    -.25,
                    0,
                    Math.PI * 2
                );

                ctx.fill();

                if (this.pattern === 0) {

                    ctx.beginPath();

                    ctx.ellipse(
                        -s * .25,
                        s * .03,
                        s * .13,
                        s * .2,
                        .3,
                        0,
                        Math.PI * 2
                    );

                    ctx.fill();

                }

            }


            // Kepala dan mata

            ctx.fillStyle = "#f4f0df";

            ctx.beginPath();

            ctx.ellipse(
                s * .48, 0,
                s * .2, s * .27,
                0, 0, Math.PI * 2
            );

            ctx.fill();

            ctx.fillStyle = "#111b18";

            ctx.beginPath();

            ctx.arc(
                s * .52,
                -s * .13,
                1.6,
                0,
                Math.PI * 2
            );

            ctx.fill();

            ctx.restore();

        }

    }


    // ECENG GONDOK DAN DAUN TERATAI

    class LilyPad {

        constructor(x, y, size, phase) {

            this.x = x;
            this.y = y;
            this.size = size;
            this.phase = phase;

            this.drift = random(2, 5);

        }


        draw(time) {

            const sway =
                Math.sin(time * .00035 + this.phase) * .075;

            const driftX =
                Math.sin(time * .00012 + this.phase) * this.drift;

            const driftY =
                Math.cos(time * .00016 + this.phase) * 2;

            ctx.save();

            ctx.translate(
                this.x + driftX,
                this.y + driftY
            );

            ctx.rotate(sway);

            const s = this.size;


            // Bayangan daun

            ctx.shadowColor = "rgba(0,10,7,.3)";
            ctx.shadowBlur = 12;
            ctx.shadowOffsetY = 5;


            // Bentuk daun

            ctx.fillStyle = "#3e7959";

            ctx.beginPath();

            ctx.moveTo(0, 0);

            ctx.arc(
                0, 0,
                s,
                .22,
                Math.PI * 2 - .22
            );

            ctx.lineTo(0, 0);
            ctx.closePath();

            ctx.fill();

            ctx.shadowColor = "transparent";


            // Warna permukaan daun

            ctx.fillStyle = "#57906a";

            ctx.beginPath();

            ctx.moveTo(0, 0);

            ctx.arc(
                0, 0,
                s * .84,
                .22,
                Math.PI * 2 - .22
            );

            ctx.lineTo(0, 0);
            ctx.closePath();

            ctx.fill();


            // Urat daun

            ctx.strokeStyle = "rgba(193,218,164,.4)";
            ctx.lineWidth = 1;

            for (let a = -2.5; a <= 2.5; a += .65) {

                ctx.beginPath();

                ctx.moveTo(0, 0);

                ctx.lineTo(
                    Math.cos(a) * s * .78,
                    Math.sin(a) * s * .62
                );

                ctx.stroke();

            }

            ctx.restore();

        }

    }


    // BUNGA LOTUS

    class Lotus {

        constructor(x, y, size, phase) {

            this.x = x;
            this.y = y;
            this.size = size;
            this.phase = phase;

        }


        draw(time) {

            const bob =
                Math.sin(time * .001 + this.phase) * 2;

            ctx.save();

            ctx.translate(this.x, this.y + bob);

            const s = this.size;


            // Kelopak bunga

            for (let i = 0; i < 10; i++) {

                const angle = i * Math.PI * 2 / 10;

                ctx.save();
                ctx.rotate(angle);

                ctx.fillStyle =
                    i % 2 ? "#e9b9b4" : "#f4d2c5";

                ctx.beginPath();

                ctx.ellipse(
                    0,
                    -s * .33,
                    s * .13,
                    s * .36,
                    0,
                    0,
                    Math.PI * 2
                );

                ctx.fill();

                ctx.restore();

            }


            // Bagian tengah bunga

            ctx.fillStyle = "#e6c77c";

            ctx.beginPath();

            ctx.arc(
                0, 0,
                s * .14,
                0,
                Math.PI * 2
            );

            ctx.fill();

            ctx.restore();

        }

    }


    // TANAMAN AIR DI PINGGIR KOLAM

    function drawReeds(time) {

        for (let i = 0; i < 14; i++) {

            const leftSide = i < 7;

            const direction = leftSide ? 1 : -1;

            const side = leftSide ? 12 : w - 12;

            const index = i % 7;

            const x = side + direction * index * 12;

            const y =
                h * .65 + (i * 47) % (h * .3);

            const height = 60 + (i * 19) % 65;

            const sway =
                Math.sin(time * .001 + i * 1.7) * 8;


            // Batang tanaman

            ctx.strokeStyle =
                i % 2
                    ? "rgba(91,143,91,.8)"
                    : "rgba(115,157,105,.75)";

            ctx.lineWidth = 2;

            ctx.beginPath();

            ctx.moveTo(x, y);

            ctx.quadraticCurveTo(
                x + sway * .45,
                y - height * .55,
                x + sway,
                y - height
            );

            ctx.stroke();


            // Daun panjang

            for (let j = 0; j < 2; j++) {

                const yy = y - height * (.3 + j * .23);

                ctx.fillStyle = "rgba(80,132,84,.75)";

                ctx.beginPath();

                ctx.moveTo(
                    x + sway * .3,
                    yy
                );

                ctx.quadraticCurveTo(
                    x + direction * 22,
                    yy - 20,
                    x + direction * 35,
                    yy - 29
                );

                ctx.quadraticCurveTo(
                    x + direction * 21,
                    yy - 5,
                    x + sway * .3,
                    yy
                );

                ctx.fill();

            }


            // Bunga tanaman air berbentuk cattail

            if (i % 3 === 0) {

                ctx.strokeStyle = "rgba(112,151,100,.8)";

                ctx.beginPath();

                ctx.moveTo(x + sway, y - height);

                ctx.lineTo(
                    x + sway,
                    y - height - 12
                );

                ctx.stroke();

                ctx.fillStyle = "#75553a";

                ctx.beginPath();

                ctx.ellipse(
                    x + sway,
                    y - height - 17,
                    3.5,
                    9,
                    0,
                    0,
                    Math.PI * 2
                );

                ctx.fill();

            }

        }

    }


    // MEMBUAT TANAMAN

    function createPlants() {

        lilyPads.length = 0;
        lotuses.length = 0;

        const positions = [

            [.12, .72, 24],
            [.83, .24, 28],
            [.91, .72, 21],
            [.29, .88, 17],
            [.68, .84, 19],
            [.08, .28, 17]

        ];

        positions.forEach((p, i) => {

            lilyPads.push(
                new LilyPad(
                    w * p[0],
                    h * p[1],
                    p[2],
                    i * 1.7
                )
            );

        });


        // Bunga lotus

        lotuses.push(
            new Lotus(w * .86, h * .29, 13, .4),
            new Lotus(w * .17, h * .77, 10, 2.1)
        );

    }




    // EFEK RIak AIR

    function createRipple(x, y, power = 1) {

        ripples.push({
            x,
            y,
            radius: 2,
            alpha: .55 * power,
            speed: random(30, 55) * power
        });

    }


    // EFEK PERCIKAN AIR

    function createSplash(x, y) {

        for (let i = 0; i < 3; i++) {

            ripples.push({
                x,
                y,
                radius: 3 + i * 5,
                alpha: .75 - i * .13,
                speed: random(75, 115)
            });

        }


        for (let i = 0; i < 24; i++) {

            const angle = random(0, Math.PI * 2);
            const speed = random(35, 145);

            splashes.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: random(.45, .9)
            });

        }

    }


    // INTERAKSI MOUSE

    canvas.addEventListener("pointermove", e => {

        const rect = canvas.getBoundingClientRect();

        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;

        pointer.active = true;

        if (Math.random() < .24) {
            createRipple(pointer.x, pointer.y, .35);
        }

    });


    canvas.addEventListener("pointerleave", () => {
        pointer.active = false;
    });


    canvas.addEventListener("pointerdown", e => {

        const rect = canvas.getBoundingClientRect();

        createSplash(
            e.clientX - rect.left,
            e.clientY - rect.top
        );

    });


    // CAHAYA PERMUKAAN AIR

    function drawWater(time) {

        ctx.save();

        ctx.globalCompositeOperation = "screen";

        for (let i = 0; i < 22; i++) {

            const x =
                (i * 137 + time * .008) % (w + 160) - 80;

            const y =
                (i * 83 + Math.sin(time * .0003 + i) * 45)
                % (h + 100);

            const gradient = ctx.createRadialGradient(
                x, y, 0,
                x, y, 48
            );

            gradient.addColorStop(
                0,
                "rgba(144,190,153,.05)"
            );

            gradient.addColorStop(
                1,
                "rgba(144,190,153,0)"
            );

            ctx.fillStyle = gradient;

            ctx.fillRect(
                x - 55,
                y - 55,
                110,
                110
            );

        }

        ctx.restore();

    }


    // ANIMASI UTAMA

    function animate(time) {

        const dt = Math.min(
            (time - last) / 1000 || 0,
            .035
        );

        last = time;

        ctx.clearRect(0, 0, w, h);


        // Cahaya air

        drawWater(time);


        // Tanaman di pinggir kolam

        drawReeds(time);


        // Ikan koi

        fish.forEach(f => {
            f.update(dt, time);
            f.draw(time);
        });


        // Eceng gondok dan daun teratai

        lilyPads.forEach(p => p.draw(time));


        // Bunga lotus

        lotuses.forEach(f => f.draw(time));


        // Riak air

        for (let i = ripples.length - 1; i >= 0; i--) {

            const r = ripples[i];

            r.radius += r.speed * dt;
            r.alpha -= dt * .42;

            if (r.alpha <= 0) {
                ripples.splice(i, 1);
                continue;
            }

            ctx.beginPath();

            ctx.ellipse(
                r.x,
                r.y,
                r.radius,
                r.radius * .48,
                0,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle =
                `rgba(207,224,205,${r.alpha})`;

            ctx.lineWidth = 1;
            ctx.stroke();


            // Riak kedua

            ctx.beginPath();

            ctx.ellipse(
                r.x,
                r.y,
                r.radius * .72,
                r.radius * .34,
                0,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle =
                `rgba(207,224,205,${r.alpha * .35})`;

            ctx.stroke();

        }


        // Percikan air

        for (let i = splashes.length - 1; i >= 0; i--) {

            const p = splashes[i];

            p.life -= dt;
            p.vy += 170 * dt;

            p.x += p.vx * dt;
            p.y += p.vy * dt;

            if (p.life <= 0) {
                splashes.splice(i, 1);
                continue;
            }

            ctx.beginPath();

            ctx.arc(
                p.x,
                p.y,
                Math.max(1, p.life * 2.7),
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(224,239,222,${Math.min(1, p.life * 1.5)})`;

            ctx.fill();

        }


        requestAnimationFrame(animate);

    }


    // JALANKAN ANIMASI

    resize();

    window.addEventListener("resize", resize);

    requestAnimationFrame(animate);

})();
