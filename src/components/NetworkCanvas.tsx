import React, { useEffect, useRef } from 'react';

export const NetworkCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const isMobile = width < 768;
    const nodeCount = isMobile ? 30 : 70;
    const connectionDistance = isMobile ? 120 : 180;

    class Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      pulse: number;
      pulseDir: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2 + 1;
        
        const colors = ['#00d9ff', '#7c3aed', '#10b981'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        
        this.pulse = Math.random();
        this.pulseDir = 0.02;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        this.pulse += this.pulseDir;
        if (this.pulse > 1 || this.pulse < 0) this.pulseDir *= -1;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius + (this.pulse * 1.5), 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = 0.6 + (this.pulse * 0.4);
        ctx.fill();
        
        // Glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    const nodes = Array.from({ length: nodeCount }, () => new Node());
    
    // Mouse interaction
    let mouse = { x: -1000, y: -1000 };
    
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    
    window.addEventListener('mousemove', handleMouseMove);

    // Data pulses (particles moving along lines)
    const pulses: { start: Node, end: Node, progress: number, speed: number }[] = [];

    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Update and draw nodes
      nodes.forEach(node => {
        node.update();
        
        // Mouse interaction - slightly repel nodes
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          node.x -= dx * 0.01;
          node.y -= dy * 0.01;
        }
      });

      // Draw connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            
            const opacity = 1 - (distance / connectionDistance);
            ctx.strokeStyle = `rgba(124, 58, 237, ${opacity * 0.3})`;
            ctx.stroke();

            // Randomly create data pulses
            if (Math.random() < 0.001 && pulses.length < (isMobile ? 5 : 15)) {
              pulses.push({
                start: nodes[i],
                end: nodes[j],
                progress: 0,
                speed: 0.01 + Math.random() * 0.02
              });
            }
          }
        }
      }

      // Draw data pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.progress += p.speed;
        
        if (p.progress >= 1) {
          pulses.splice(i, 1);
          continue;
        }

        const currentX = p.start.x + (p.end.x - p.start.x) * p.progress;
        const currentY = p.start.y + (p.end.y - p.start.y) * p.progress;

        ctx.beginPath();
        ctx.arc(currentX, currentY, 2, 0, Math.PI * 2);
        ctx.fillStyle = '#00d9ff';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00d9ff';
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      nodes.forEach(node => node.draw());

      animationFrameId = requestAnimationFrame(animate);
    };

    // Initial delay for fade-in effect
    setTimeout(() => {
      animate();
    }, 200);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full opacity-0 animate-[fadeIn_2s_ease-in_forwards]"
    />
  );
};