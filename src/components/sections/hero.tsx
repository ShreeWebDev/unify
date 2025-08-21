
'use client';

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const icons = [
    { src: '/icons/AWS.svg', top: "15%", left: "10%", delay: "0s", size: "w-8 h-8 md:w-16 md:h-16" },
    { src: '/icons/Kubernetes.svg', top: "20%", left: "80%", delay: "1s", size: "w-7 h-7 md:w-14 md:h-14" },
    { src: '/icons/Docker.svg', top: "75%", left: "20%", delay: "2s", size: "w-8 h-8 md:w-16 md:h-16" },
    { src: '/icons/Github.svg', top: "50%", left: "5%", delay: "3s", size: "w-6 h-6 md:w-12 md:h-12" },
    { src: '/icons/Azure.svg', top: "80%", left: "85%", delay: "4s", size: "w-7 h-7 md:w-14 md:h-14" },
    { src: '/icons/Terraform.svg', top: "55%", left: "70%", delay: "5s", size: "w-7 h-7 md:w-14 md:h-14" },
    { src: '/icons/MongoDB.svg', top: "35%", left: "25%", delay: "2.5s", size: "w-7 h-7 md:w-14 md:h-14" },
    { src: '/icons/Nodejs.svg', top: "65%", left: "40%", delay: "3.5s", size: "w-8 h-8 md:w-16 md:h-16" },
    { src: '/icons/Python.svg', top: "30%", left: "60%", delay: "4.5s", size: "w-6 h-6 md:w-12 md:h-12" },
    { src: '/icons/MySQL.svg', top: "45%", left: "90%", delay: "1.5s", size: "w-7 h-7 md:w-14 md:h-14" },
    { src: '/icons/Git.svg', top: "25%", left: "45%", delay: "5.2s", size: "w-7 h-7 md:w-14 md:h-14" },
    { src: '/icons/Gitlab.svg', top: "70%", left: "75%", delay: "0.5s", size: "w-7 h-7 md:w-14 md:h-14" },
    { src: '/icons/Heroku.svg', top: "40%", left: "15%", delay: "1.8s", size: "w-7 h-7 md:w-14 md:h-14" },
    { src: '/icons/PostgreSQL.svg', top: "60%", left: "30%", delay: "2.8s", size: "w-8 h-8 md:w-16 md:h-16" },
    { src: '/icons/Digital Ocean.svg', top: "5%", left: "30%", delay: "3.8s", size: "w-8 h-8 md:w-16 md:h-16" },
    { src: '/icons/Rancher.svg', top: "90%", left: "10%", delay: "4.8s", size: "w-7 h-7 md:w-14 md:h-14" },
    { src: '/icons/Threejs.svg', top: "20%", left: "95%", delay: "5.5s", size: "w-6 h-6 md:w-12 md:h-12" },
];

type FloatingIconProps = {
    iconData: {
        src: string;
        top: string;
        left: string;
        delay: string;
        size: string;
    };
};

function FloatingIcon({ iconData }: FloatingIconProps) {
    const { src, top, left, delay, size } = iconData;
    return (
        <div
            className={`absolute animate-float opacity-20 ${size}`}
            style={{ 
                top, 
                left, 
                animationDelay: delay,
                backgroundColor: 'hsl(var(--foreground))',
                maskImage: `url(${src})`,
                WebkitMaskImage: `url(${src})`,
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: 'center',
                WebkitMaskPosition: 'center',
            }}
        />
    );
}

// Network Canvas Component to draw connecting lines between icons
function NetworkCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [iconElements, setIconElements] = useState<Element[]>([]);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    const animationRef = useRef<number>();
    
    // Set up canvas and get icon elements
    useEffect(() => {
        const heroSection = document.getElementById('hero-section');
        if (!heroSection) return;

        const updateDimensions = () => {
            setDimensions({
                width: heroSection.clientWidth,
                height: heroSection.clientHeight
            });
        };
        
        // Initial dimensions
        updateDimensions();
        
        // Get all icon elements
        const elements = Array.from(heroSection.querySelectorAll('.animate-float'));
        setIconElements(elements);
        
        // Update on resize
        window.addEventListener('resize', updateDimensions);
        return () => {
            window.removeEventListener('resize', updateDimensions);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, []);
    
    // Draw connections between icons with animation
    useEffect(() => {
        if (!canvasRef.current || iconElements.length === 0 || dimensions.width === 0) return;
        
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        // Set canvas dimensions
        canvas.width = dimensions.width;
        canvas.height = dimensions.height;
        
        // Function to get center point of an element relative to the hero section
        const getCenter = (el: Element) => {
            const heroRect = document.getElementById('hero-section')?.getBoundingClientRect();
            if (!heroRect) return { x: 0, y: 0 };
            const rect = el.getBoundingClientRect();
            return {
                x: rect.left + rect.width / 2 - heroRect.left,
                y: rect.top + rect.height / 2 - heroRect.top
            };
        };

        const connections: { from: Element; to: Element }[] = [];
        const maxConnections = 2;
        const maxDistance = 300; // Max distance to connect icons
        
        const iconConnections = new Map<Element, number>();

        for (let i = 0; i < iconElements.length; i++) {
            const el1 = iconElements[i];
            if ((iconConnections.get(el1) || 0) >= maxConnections) continue;

            const center1 = getCenter(el1);
            let closest: {el: Element, dist: number}[] = [];

            for (let j = 0; j < iconElements.length; j++) {
                if (i === j) continue;
                const el2 = iconElements[j];
                const center2 = getCenter(el2);
                const distance = Math.hypot(center1.x - center2.x, center1.y - center2.y);
                if (distance < maxDistance) {
                    closest.push({ el: el2, dist: distance });
                }
            }

            closest.sort((a, b) => a.dist - b.dist);
            
            for (const item of closest) {
                const el2 = item.el;
                 if ((iconConnections.get(el1) || 0) < maxConnections && (iconConnections.get(el2) || 0) < maxConnections) {
                    const existing = connections.some(c => (c.from === el1 && c.to === el2) || (c.from === el2 && c.to === el1));
                    if (!existing) {
                        connections.push({ from: el1, to: el2 });
                        iconConnections.set(el1, (iconConnections.get(el1) || 0) + 1);
                        iconConnections.set(el2, (iconConnections.get(el2) || 0) + 1);
                    }
                }
            }
        }
        
        // Animation function
        const animate = () => {
            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Set line style
            ctx.lineWidth = 0.5;
            
            // Draw selected connections
            for (const conn of connections) {
                const centerA = getCenter(conn.from);
                const centerB = getCenter(conn.to);
                const distance = Math.hypot(centerA.x - centerB.x, centerA.y - centerB.y);

                const opacity = Math.max(0, 1 - distance / maxDistance) * 0.15;
                ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                
                // Draw line
                ctx.beginPath();
                ctx.moveTo(centerA.x, centerA.y);
                ctx.lineTo(centerB.x, centerB.y);
                ctx.stroke();
            }
            
            // Continue animation
            animationRef.current = requestAnimationFrame(animate);
        };
        
        // Start animation
        animate();
        
        // Cleanup
        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [iconElements, dimensions]);
    
    return (
        <canvas 
            ref={canvasRef} 
            className="absolute top-0 left-0 w-full h-full -z-10"
        />
    );
}

export function Hero() {
  return (
    <section id="hero-section" className="w-full py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
            {icons.map((icon, index) => (
                <FloatingIcon key={index} iconData={icon} />
            ))}
            <NetworkCanvas />
        </div>
      <div className="absolute top-0 left-0 w-full h-full -z-20" style={{
          background: 'radial-gradient(circle at 10% 20%, hsl(var(--primary)/.15) 0%, transparent 40%), radial-gradient(circle at 90% 80%, hsl(var(--primary)/.1) 0%, transparent 40%)'
      }}></div>

      <div className="container text-center relative">
          <div className="max-w-4xl mx-auto space-y-6">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none font-headline">
                Enterprise Cloud & DevOps Solutions
              </h1>
              <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Expert cloud migration, DevOps, and security services to optimize your infrastructure. Achieve 35% cost reduction and 99.9% uptime.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                    <Link href="/contact">Book a Free Consultation <ChevronRight className="ml-2 h-5 w-5"/></Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                    <Link href="/services">View Our Services</Link>
                </Button>
              </div>
          </div>
      </div>
    </section>
  );
}
