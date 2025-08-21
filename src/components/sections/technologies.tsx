import React from 'react';

const techIconsRow1 = [
  { src: '/icons/AWS.svg', name: 'AWS' },
  { src: 'https://www.vectorlogo.zone/logos/microsoft_azure/microsoft_azure-icon.svg', name: 'Azure' },
  { src: '/icons/Digital Ocean.svg', name: 'Digital Ocean' },
  { src: '/icons/Docker.svg', name: 'Docker' },
  { src: '/icons/Git.svg', name: 'Git' },
  { src: '/icons/Github.svg', name: 'GitHub' },
  { src: '/icons/Gitlab.svg', name: 'GitLab' },
  { src: '/icons/Heroku.svg', name: 'Heroku' },
];

const techIconsRow2 = [
  { src: '/icons/Kubernetes.svg', name: 'Kubernetes' },
  { src: '/icons/MongoDB.svg', name: 'MongoDB' },
  { src: '/icons/MySQL.svg', name: 'MySQL' },
  { src: 'https://www.vectorlogo.zone/logos/nodejs/nodejs-icon.svg', name: 'Node.js' },
  { src: '/icons/PostgreSQL.svg', name: 'PostgreSQL' },
  { src: '/icons/Python.svg', name: 'Python' },
  { src: '/icons/Rancher.svg', name: 'Rancher' },
  { src: '/icons/Terraform.svg', name: 'Terraform' },
];

const IconScroller = ({ icons, direction }: { icons: {src: string, name: string}[], direction: 'left' | 'right' }) => {
  const animationClass = direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right';
  
  return (
    <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
      <ul className={`flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none ${animationClass}`}>
        {icons.map((icon, index) => (
          <li key={index}>
            <img src={icon.src} alt={icon.name} className="h-12 w-auto" />
          </li>
        ))}
      </ul>
       <ul className={`flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none ${animationClass}`} aria-hidden="true">
        {icons.map((icon, index) => (
          <li key={index}>
            <img src={icon.src} alt={icon.name} className="h-12 w-auto" />
          </li>
        ))}
      </ul>
    </div>
  );
};


export function Technologies() {
  return (
    <section id="technologies" className="w-full py-20 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Technologies We Use</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Powering Modern Solutions
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We leverage a modern, robust technology stack to build scalable, secure, and high-performing cloud solutions.
            </p>
          </div>
        </div>
        <div className="relative flex flex-col gap-8">
            <IconScroller icons={techIconsRow1} direction="left" />
            <IconScroller icons={techIconsRow2} direction="right" />
        </div>
      </div>
    </section>
  );
}