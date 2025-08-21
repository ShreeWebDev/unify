import {
  Cloud,
  Code2,
  ShieldCheck,
  Network,
  TerminalSquare,
  Sparkles,
  type LucideIcon,
  BarChart,
  Server,
  Puzzle,
  Briefcase,
  Star,
  Zap,
  TrendingUp,
  Users,
  FileText,
  Contact,
  DollarSign,
  HeartHandshake,
  ServerCog,
  HardDrive,
  Database,
  Users2,
} from 'lucide-react';

export type NavLink = {
  href: string;
  label: string;
};

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  Icon: LucideIcon;
  benefits: string[];
  caseStudyLink: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'cloud-migration',
    title: 'Cloud Migration',
    shortDescription: 'Seamlessly move your on-premise infrastructure to Azure or AWS with our proven methodologies.',
    Icon: Cloud,
    longDescription: "Our Cloud Migration service offers end-to-end management for moving your enterprise infrastructure to Azure or AWS. We handle everything from initial assessment and TCO analysis to the final cutover and post-migration optimization, ensuring a smooth, cost-effective transition with minimal disruption.",
    benefits: [
      "End-to-end migration lifecycle management",
      "Proven methodologies for Azure & AWS",
      "Cost optimization and TCO analysis",
      "Case Study: 35% cost reduction through VM migration"
    ],
    caseStudyLink: '/portfolio#azure-migration',
  },
  {
    slug: 'devops-automation',
    title: 'DevOps & Automation',
    shortDescription: 'Accelerate your development lifecycle with CI/CD pipelines and Infrastructure as Code.',
    Icon: Code2,
    longDescription: "Our DevOps and AKS services accelerate your application delivery while improving reliability, scalability, and security through modern containerization practices.",
    benefits: [
      "Infrastructure as Code (Terraform) expertise",
      "CI/CD pipeline design and implementation",
      "Automation and orchestration solutions",
      "Case Study: 50% reduction in deployment time"
    ],
    caseStudyLink: '/portfolio#devops-automation',
  },
  {
    slug: 'security-compliance',
    title: 'Security & Compliance',
    shortDescription: 'Implement Zero Trust architecture and manage compliance with GDPR, CIS, and more.',
    Icon: ShieldCheck,
    longDescription: "Strengthen your security posture with our expert guidance. We specialize in implementing Zero Trust Architecture and deploying advanced SIEM solutions like Azure Sentinel. Our services also cover compliance management for standards like GDPR and CIS benchmarks, protecting your data and infrastructure.",
    benefits: [
      "Zero Trust Architecture implementation",
      "Azure Sentinel SIEM deployment & configuration",
      "Compliance management (GDPR, CIS)",
      "Case Study: 45% reduction in security incidents"
    ],
    caseStudyLink: '/portfolio#zero-trust',
  },
  {
    slug: 'network-infrastructure',
    title: 'Network & Infrastructure',
    shortDescription: 'Design resilient hub-spoke topologies and optimize network performance and security.',
    Icon: Network,
    longDescription: "Build a resilient and scalable network foundation with our Network & Infrastructure services. We design and implement robust architectures like hub-spoke topologies, optimize network performance and security, and establish comprehensive disaster recovery plans to ensure business continuity.",
    benefits: [
      "Hub-spoke network topology design",
      "Network security and performance optimization",
      "Disaster recovery implementation",
      "Case Study: 60% reduction in network outages"
    ],
    caseStudyLink: '/portfolio#hybrid-infrastructure',
  },
  {
    slug: 'endpoint-management',
    title: 'Endpoint Management',
    shortDescription: 'Deploy Microsoft Intune for 1000+ endpoints and enable a secure modern workplace.',
    Icon: TerminalSquare,
    longDescription: "Our endpoint management services leverage Microsoft Intune, JAMF, and other MDM/MAM solutions to provide secure, consistent experiences across all devices while reducing IT overhead.",
    benefits: [
      "Microsoft Intune deployment & policy management",
      "Azure Virtual Desktop (AVD) migration",
      "Modern workplace & device security solutions",
      "Case Study: 50% faster device setup time"
    ],
    caseStudyLink: '/portfolio#endpoint-management',
  },
  {
    slug: 'cost-optimization',
    title: 'Cost Optimization',
    shortDescription: 'Proactively manage Azure/AWS costs with resource rightsizing and reserved instances.',
    Icon: DollarSign,
    longDescription: "Maximize your cloud ROI with our Cost Optimization services. We provide deep analysis of your Azure/AWS spending, identify savings opportunities through resource optimization and rightsizing, and develop strategic plans for reserved instances and savings plans to significantly lower your monthly bill.",
    benefits: [
      "Proactive Azure/AWS cost management",
      "Resource optimization and rightsizing analysis",
      "Reserved Instance (RI) and Savings Plan strategy",
      "Case Study: $10K+ in annual savings identified"
    ],
    caseStudyLink: '/portfolio#infra-optimization',
  },
  {
    slug: 'azure-cloud-services',
    title: 'Azure Cloud',
    shortDescription: 'Comprehensive Azure solutions, from architecture and security to cost management and hybrid connectivity.',
    Icon: ServerCog,
    longDescription: "Leverage the full power of Microsoft Azure with our comprehensive cloud services. Our offerings cover everything from initial architecture design and Infrastructure as Code (IaC) implementation to robust security management, cost optimization, and seamless hybrid connectivity solutions.",
    benefits: [],
    caseStudyLink: '/portfolio',
  },
  {
    slug: 'on-premises-infrastructure',
    title: 'On-Premises Infrastructure',
    shortDescription: 'Expert management of Hyper-V and VMware environments for optimal performance and reliability.',
    Icon: HardDrive,
    longDescription: "Our on-premises services ensure optimal performance, reliability, and security for your critical infrastructure while preparing for future hybrid cloud integration. We specialize in Hyper-V environments and VMware solutions.",
    benefits: [],
    caseStudyLink: '/portfolio',
  },
  {
    slug: 'microsoft-365',
    title: 'Microsoft 365',
    shortDescription: 'Our Microsoft 365 services maximize your productivity suite investment while ensuring security, compliance, and optimal user experience.',
    Icon: Briefcase,
    longDescription: "Our Microsoft 365 services maximize your productivity suite investment while ensuring security, compliance, and optimal user experience. We offer tenant setup, Exchange migration, Teams governance, and Power Platform integration.",
    benefits: [
      "Tenant setup and security hardening",
      "Exchange Online migration and management",
      "Teams deployment and governance",
      "Security and compliance implementation",
      "Power Platform integration and automation",
      "User adoption and training programs"
    ],
    caseStudyLink: '/portfolio',
  },
   {
    slug: 'sharepoint-solutions',
    title: 'SharePoint',
    shortDescription: 'Transform your collaboration environment with powerful content management, process automation, and custom intranets.',
    Icon: FileText,
    longDescription: "Our SharePoint services transform your collaboration environment into a powerful business tool that improves information sharing, process efficiency, and employee engagement.",
    benefits: [],
    caseStudyLink: '/portfolio',
  },
  {
    slug: 'database-services',
    title: 'Database Services',
    shortDescription: 'Expert management for on-premises SQL Server and Azure SQL solutions, ensuring high availability, performance, and security.',
    Icon: Database,
    longDescription: "Our database services cover the full lifecycle of your data platforms, from on-premises SQL Server management to modern Azure SQL solutions. We focus on ensuring high availability, peak performance, and robust security for your mission-critical data.",
    benefits: [],
    caseStudyLink: '/portfolio',
  },
  {
    slug: 'client-engagement',
    title: 'Client Engagement',
    shortDescription: 'Our engagement process is designed to be transparent, collaborative, and focused on delivering tangible business outcomes.',
    Icon: Users2,
    longDescription: "Our engagement process is designed to be transparent, collaborative, and focused on delivering tangible business outcomes.",
    benefits: [],
    caseStudyLink: '/portfolio',
  }
];

export type CaseStudy = {
  id: string;
  title: string;
  category: 'Cloud Migration' | 'Security' | 'DevOps' | 'Infrastructure' | 'Cost Optimization' | 'Endpoint Management';
  tech: ('Azure' | 'AWS' | 'Terraform' | 'Microsoft Intune' | 'VMware')[];
  image: string;
  imageHint: string;
  problem: string;
  solution: string;
  outcome: string;
  testimonial?: {
    text: string;
    author: string;
    company: string;
  }
};

export const caseStudies: CaseStudy[] = [
    {
        id: 'azure-migration',
        title: 'Enterprise Azure Migration',
        category: 'Cloud Migration',
        tech: ['Azure', 'VMware'],
        image: 'https://www.tierpoint.com/wp-content/uploads/2024/01/What-is-Lift-and-Shift-in-a-Cloud-Migration_blog.png',
        imageHint: 'cloud servers',
        problem: 'A financial services firm was struggling with an aging on-premise infrastructure, leading to high operational costs and scalability issues.',
        solution: 'Executed a phased migration of 200+ servers to Azure, utilizing Azure Migrate for assessment and Azure Site Recovery for replication. Re-architected key applications for PaaS services.',
        outcome: 'Achieved a 35% reduction in total cost of ownership (TCO) and improved application uptime to 99.99%.',
        testimonial: {
            text: "The migration was seamless, and the cost savings exceeded our expectations. Their expertise in Azure is unparalleled.",
            author: 'Jane Doe',
            company: 'Finance Corp'
        }
    },
    {
        id: 'zero-trust',
        title: 'Zero Trust Security Implementation',
        category: 'Security',
        tech: ['Azure', 'Microsoft Intune'],
        image: 'https://www.centraleyes.com/wp-content/uploads/2023/11/goals-of-security-compliance.png',
        imageHint: 'security shield',
        problem: 'A healthcare provider needed to enhance their security posture to protect sensitive patient data and comply with industry regulations.',
        solution: 'Implemented a Zero Trust security model using Azure AD Conditional Access, Microsoft Defender for Cloud, and Azure Sentinel for SIEM. Enforced multi-factor authentication across the organization.',
        outcome: 'Reduced security incidents by 45% and achieved 100% compliance with required security benchmarks.',
    },
    {
        id: 'infra-optimization',
        title: 'Infrastructure Optimization',
        category: 'Cost Optimization',
        tech: ['AWS', 'Terraform'],
        image: 'https://www.activtrak.com/wp-content/uploads/2025/06/blog-header-cost-optimization-examples.jpg',
        imageHint: 'cost savings',
        problem: 'A fast-growing SaaS company experienced spiraling AWS costs that were impacting their profitability.',
        solution: 'Conducted a thorough cost analysis, identifying underutilized resources. Implemented automated start/stop schedules for non-production environments and rightsized EC2 instances. Planned and purchased Reserved Instances.',
        outcome: 'Generated over $10,000 in annual savings without impacting performance.',
        testimonial: {
            text: "Their optimization strategies gave us the financial breathing room we needed to scale our business effectively.",
            author: 'John Smith',
            company: 'SaaS Innovators'
        }
    },
    {
        id: 'devops-automation',
        title: 'DevOps Automation',
        category: 'DevOps',
        tech: ['Azure', 'Terraform'],
        image: 'https://www.weetechsolution.com/wp-content/uploads/2023/04/DevOps-Service-Providers_-Streamline-Operations-While-Facilitating-Efficiency.jpg',
        imageHint: 'automation pipeline',
        problem: 'A software development team was bogged down by manual, error-prone deployment processes, slowing down their feature releases.',
        solution: 'Built a complete CI/CD pipeline using Azure DevOps and Terraform. Automated the entire process from code commit to production deployment, including automated testing and infrastructure provisioning.',
        outcome: 'Reduced average deployment time by 50% and eliminated deployment-related errors.',
    },
    {
        id: 'endpoint-management',
        title: 'Endpoint Management at Scale',
        category: 'Endpoint Management',
        tech: ['Microsoft Intune', 'Azure'],
        image: 'https://staticfiles.acronis.com/images/content/138eb0a2c548c77b9b300430f98753e5.jpg',
        imageHint: 'managed devices',
        problem: 'A large corporation with a distributed workforce needed a unified solution to manage and secure over 1,000 corporate devices.',
        solution: 'Designed and deployed Microsoft Intune for comprehensive endpoint management. Configured compliance policies, application deployment, and Windows Autopilot for zero-touch device setup.',
        outcome: 'Managed 1000+ devices from a single console, reducing device setup time by 50% and enhancing overall security.',
        testimonial: {
            text: "Managing our global device fleet has never been easier. The Intune deployment was a game-changer for our IT team.",
            author: 'Emily White',
            company: 'Global Solutions Inc.'
        }
    },
    {
        id: 'aws-services',
        title: 'AWS Cloud Services Enhancement',
        category: 'Cloud Migration',
        tech: ['AWS'],
        image: 'https://miro.medium.com/v2/resize:fit:640/1*1S-Iwvkh_TRNuMHjDgavBw.png',
        imageHint: 'cloud architecture',
        problem: 'Multiple clients using AWS needed to optimize their existing cloud setups for better performance, security, and cost-efficiency.',
        solution: 'Provided expert AWS consulting, including architecture reviews, security audits using AWS Security Hub, and performance tuning with CloudWatch and Lambda optimizations.',
        outcome: 'Delivered an average of 20% cost savings and 30% performance improvement across multiple client accounts.',
    },
    {
        id: 'hybrid-infrastructure',
        title: 'Hybrid Infrastructure Management',
        category: 'Infrastructure',
        tech: ['Azure', 'VMware'],
        image: 'https://cdn-ilaajhb.nitrocdn.com/bzYtFznvkVaQdGOioMzGqUmNQFhSYZZC/assets/images/optimized/rev-28d7b71/jkconsulting.com/wp-content/uploads/2024/03/Network-switch-and-ethernet-cables-2-copy-1080x675.jpg',
        imageHint: 'network switch',
        problem: 'A manufacturing company needed to integrate their on-premise VMware environment with Azure to leverage cloud services for specific workloads.',
        solution: 'Established a hybrid cloud environment using Azure Arc, allowing for centralized management of both on-premise and cloud resources. Configured a secure VPN gateway for seamless connectivity.',
        outcome: 'Enabled the company to run legacy applications on-premise while using Azure for modern analytics and backup, creating a flexible and powerful hybrid solution.',
    }
];

export const caseStudyCategories = ['All', ...Array.from(new Set(caseStudies.map(cs => cs.category)))];
export const caseStudyTechnologies = ['All', ...Array.from(new Set(caseStudies.flatMap(cs => cs.tech)))];

export const testimonials = [
  {
    quote: "The migration was seamless, and the cost savings exceeded our expectations. Their expertise in Azure is unparalleled.",
    name: "Jane Doe",
    role: "IT Director",
    company: "Finance Corp",
    avatar: "https://placehold.co/100x100.png",
    avatarHint: "woman portrait"
  },
  {
    quote: "Their optimization strategies gave us the financial breathing room we needed to scale our business why-us.tsxbusiness effectively.",
    name: "John Smith",
    role: "DevOps Manager",
    company: "SaaS Innovators",
    avatar: "https://placehold.co/100x100.png",
    avatarHint: "man portrait"
  },
  {
    quote: "Managing our global device fleet has never been easier. The Intune deployment was a game-changer for our IT team.",
    name: "Emily White",
    role: "CTO",
    company: "Global Solutions Inc.",
    avatar: "https://placehold.co/100x100.png",
    avatarHint: "professional woman"
  },
  {
    quote: "A true partner in our cloud journey. The Zero Trust implementation was flawless and has significantly improved our security posture.",
    name: "Michael Brown",
    role: "Security Officer",
    company: "HealthData Secure",
    avatar: "https://placehold.co/100x100.png",
    avatarHint: "man smiling"
  }
];

export const stats = [
  { value: "7+", label: "Enterprise Migrations", Icon: Server },
  { value: "40%", label: "Average Cost Savings", Icon: DollarSign },
  { value: "50%", label: "Deployment Time Reduced", Icon: Zap },
  { value: "100%", label: "Client Satisfaction", Icon: HeartHandshake }
];

export const whyChooseUsReasons = [
  {
    title: "Proven Expertise",
    description: "Led 7+ enterprise cloud migrations and complex infrastructure projects with measurable success.",
    Icon: Star
  },
  {
    title: "Quantifiable Results",
    description: "Our solutions deliver real business value, from an average of 40% cost savings to 50% faster deployment times.",
    Icon: BarChart
  },
  {
    title: "Modern Approach",
    description: "We leverage cutting-edge tools and methodologies like IaC, CI/CD, and Zero Trust to future-proof your infrastructure.",
    Icon: Zap
  },
  {
    title: "Client-Centric Partnership",
    description: "We work as an extension of your team, providing transparent communication and solutions tailored to your unique goals.",
    Icon: Briefcase
  }
];

export const skills = {
    "Cloud Platforms": ["Azure", "Amazon Web Services (AWS)", "Google Cloud Platform (GCP)"],
    "Infrastructure as Code": ["Terraform", "Azure Bicep", "ARM Templates", "Ansible"],
    "CI/CD & DevOps": ["Azure DevOps", "GitHub Actions", "Jenkins", "Docker", "Kubernetes"],
    "Security & Compliance": ["Azure Sentinel", "Microsoft Defender for Cloud", "Zero Trust", "CIS Benchmarks", "GDPR"],
    "Networking": ["Hub-Spoke Architecture", "Azure Networking", "AWS VPC", "VPN Gateway"],
    "Endpoint Management": ["Microsoft Intune", "Windows Autopilot", "Azure Virtual Desktop"],
    "Scripting & Automation": ["PowerShell", "Python", "Bash"]
};

export const teamMembers = [
  {
    name: 'Alex Johnson',
    role: 'Lead Cloud Architect',
    avatar: 'https://placehold.co/150x150.png',
    avatarHint: 'man smiling',
    bio: 'With over 15 years of experience, Alex is a master of cloud-native architecture and digital transformation.',
  },
  {
    name: 'Samantha Lee',
    role: 'Senior DevOps Engineer',
    avatar: 'https://placehold.co/150x150.png',
    avatarHint: 'woman portrait',
    bio: 'Samantha specializes in CI/CD automation and building resilient, scalable infrastructure as code.',
  },
  {
    name: 'David Chen',
    role: 'Security & Compliance Lead',
    avatar: 'https://placehold.co/150x150.png',
    avatarHint: 'man professional',
    bio: 'David ensures every solution we build is secure by design, meeting the highest industry standards for compliance.',
  },
];
