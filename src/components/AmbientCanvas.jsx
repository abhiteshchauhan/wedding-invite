import { useEffect, useRef } from 'react';

export default function AmbientCanvas({ intensityRef }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animId;

        const isMobile = window.innerWidth < 768;
        const MAX_DROPS = isMobile ? 75 : 160;
        const BAT_COUNT = isMobile ? 6 : 12;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const drops = Array.from({ length: MAX_DROPS }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            len: 12 + Math.random() * 22,
            speed: 9 + Math.random() * 12,
            opacity: 0.08 + Math.random() * 0.25,
        }));

        const bats = Array.from({ length: BAT_COUNT }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height * 0.8,
            vx: (Math.random() > 0.5 ? 1 : -1) * (0.8 + Math.random() * 1.8),
            vy: (Math.random() - 0.5) * 0.5,
            scale: 0.35 + Math.random() * 0.65,
            phase: Math.random() * Math.PI * 2,
            flapSpeed: 0.14 + Math.random() * 0.08,
            opacity: 0.35 + Math.random() * 0.45,
        }));

        const drawBat = (bat) => {
            ctx.save();
            ctx.translate(bat.x, bat.y);
            ctx.scale(bat.scale * (bat.vx < 0 ? -1 : 1), bat.scale);
            const wingY = Math.sin(bat.phase) * 10;

            ctx.fillStyle = `rgba(8, 8, 10, ${bat.opacity})`;
            ctx.beginPath();
            ctx.moveTo(0, -3);
            ctx.quadraticCurveTo(10, -14 + wingY, 24, -4 + wingY);
            ctx.quadraticCurveTo(14, 2 + wingY * 0.4, 8, 5);
            ctx.lineTo(0, 8);
            ctx.lineTo(-8, 5);
            ctx.quadraticCurveTo(-14, 2 + wingY * 0.4, -24, -4 + wingY);
            ctx.quadraticCurveTo(-10, -14 + wingY, 0, -3);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        };

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const intensity = intensityRef.current ?? 1;
            const activeDrops = Math.floor(MAX_DROPS * Math.min(intensity, 1));

            ctx.lineWidth = 1;
            for (let i = 0; i < activeDrops; i++) {
                const d = drops[i];
                ctx.strokeStyle = `rgba(220, 225, 235, ${d.opacity * Math.min(intensity, 1.2)})`;
                ctx.beginPath();
                ctx.moveTo(d.x, d.y);
                ctx.lineTo(d.x - d.len * 0.22, d.y + d.len);
                ctx.stroke();

                d.x -= d.speed * 0.22;
                d.y += d.speed * (0.7 + intensity * 0.4);

                if (d.y > canvas.height) {
                    d.y = -d.len;
                    d.x = Math.random() * (canvas.width + 120);
                }
                if (d.x < -40) {
                    d.x = canvas.width + 40;
                }
            }

            for (const b of bats) {
                b.x += b.vx;
                b.y += b.vy + Math.sin(b.phase * 0.5) * 0.35;
                b.phase += b.flapSpeed;

                if (b.x > canvas.width + 60) b.x = -60;
                if (b.x < -60) b.x = canvas.width + 60;
                if (b.y > canvas.height * 0.9) b.y = canvas.height * 0.1;
                if (b.y < -40) b.y = canvas.height * 0.8;

                drawBat(b);
            }

            animId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
        };
    }, [intensityRef]);

    return (
        <canvas
            ref={canvasRef}
            className="pointer-events-none fixed inset-0 z-30 h-full w-full"
        />
    );
}