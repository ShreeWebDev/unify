
'use client'

import { SERVICES, caseStudies } from '@/lib/data';
import { notFound, useRouter, useParams } from 'next/navigation';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Laptop, Shield, Replace, Workflow, FileText, Database } from 'lucide-react';
import Image from 'next/image';
import { Timeline, TimelineItem } from '@/components/ui/timeline';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


type Props = {
  params: { slug: string };
};

export default function ServiceDetailPage({ params }: Props) {
  const router = useRouter();
  const routeParams = useParams();
  const slug = Array.isArray(routeParams.slug) ? routeParams.slug[0] : routeParams.slug;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const handleServiceChange = (newSlug: string) => {
    router.push(`/services/${newSlug}`);
  };

  const caseStudyId = service.caseStudyLink.split('#')[1];
  const relatedCaseStudy = caseStudies.find(cs => cs.id === caseStudyId);

  const azureTechnicalScope = [
    "Infrastructure as Code (IaC) implementation",
    "Cloud architecture design and optimization",
    "Security and compliance management",
    "Cost optimization and resource governance",
    "Hybrid connectivity solutions",
  ];

  const azureDeliveryModel = [
    "Initial assessment and architecture planning",
    "Migration and implementation services",
    "Ongoing monitoring and management",
    "Quarterly optimization reviews",
    "Dedicated cloud architect support",
  ];

  const onPremHyperVScope = [
    "Host configuration and optimization",
    "VM deployment and management",
    "Clustering and high availability setup",
    "Performance monitoring and tuning"
  ];
  
  const onPremVMwareScope = [
    "vSphere implementation and management",
    "vSAN storage optimization",
    "NSX network virtualization",
    "Disaster recovery planning"
  ];

  const m365Offerings = [
    "Tenant setup and security hardening",
    "Exchange Online migration and management",
    "Teams deployment and governance",
    "Security and compliance implementation",
    "Power Platform integration and automation",
    "User adoption and training programs"
  ];

  const endpointManagementSteps: {title: string, description: string, Icon: LucideIcon}[] = [
    {
      title: "Device Enrollment",
      description: "Streamlined onboarding process with zero-touch provisioning for Windows, macOS, iOS, and Android devices.",
      Icon: Laptop,
    },
    {
      title: "Security Configuration",
      description: "Comprehensive policy management for compliance, data protection, and threat prevention across all endpoints.",
      Icon: Shield,
    },
    {
      title: "Lifecycle Management",
      description: "Ongoing updates, application deployment, monitoring, and support for your entire device fleet.",
      Icon: Replace,
    }
  ];

  const devopsTransformation = [
    "CI/CD pipeline implementation",
    "Infrastructure as Code adoption",
    "Automated testing frameworks",
    "Release management processes",
  ];

  const aksImplementation = [
    "Cluster architecture and deployment",
    "Container orchestration",
    "Microservices implementation",
    "Monitoring and scaling solutions",
  ];

  const sharepointSteps: {title: string, description: string, Icon: LucideIcon}[] = [
    {
      title: "Content Management",
      description: "Document libraries, metadata, retention policies, and information architecture design for optimal content organization.",
      Icon: FileText,
    },
    {
      title: "Process Automation",
      description: "Workflow implementation using Power Automate to streamline approvals, notifications, and document processing.",
      Icon: Workflow,
    },
    {
      title: "Intranet Development",
      description: "Custom SharePoint intranet solutions with branded sites, navigation, and personalized content delivery.",
      Icon: Database,
    }
  ];

  const databaseOnPrem = [
    "Installation and configuration",
    "High availability setup (AlwaysOn)",
    "Performance tuning and optimization",
    "Security hardening and auditing",
  ];

  const databaseAzure = [
    "Migration from on-premises",
    "Managed instance deployment",
    "Elastic pools configuration",
    "Geo-replication and failover",
  ];

  const databaseOps = [
    "Monitoring and alerting",
    "Backup and recovery management",
    "Query optimization",
    "Capacity planning",
  ];

  const businessBenefits = [
    "Reduced operational costs",
    "Improved system reliability",
    "Enhanced security posture",
    "Accelerated innovation",
  ];
  
  const engagementProcess = [
      "Initial discovery assessment",
      "Solution design workshop",
      "Statement of work development",
      "Implementation and transition",
  ];

  return (
    <div className="py-12 md:py-24">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          <aside className="hidden md:block md:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-headline">All Services</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <Button
                        asChild
                        variant={s.slug === slug ? 'default' : 'ghost'}
                        className="w-full justify-start"
                      >
                        <Link href={`/services/${s.slug}`}>
                          <s.Icon className="mr-2 h-4 w-4" />
                          {s.title.replace(' Services', '').replace('On-Premises ', '').replace(' & Office 365', '').replace(' & Azure Kubernetes Service', '').replace(' Infrastructure', '')}
                        </Link>
                      </Button>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </aside>

          <main className="md:col-span-2">
            <div className="md:hidden mb-8">
               <Select onValueChange={handleServiceChange} defaultValue={slug}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICES.map((s) => (
                    <SelectItem key={s.slug} value={s.slug}>
                      {s.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                   <div className="bg-primary/10 rounded-full p-4 w-fit">
                    <service.Icon className="h-10 w-10 text-primary" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold font-headline">{service.title}</h1>
                </div>
                {service.longDescription && (
                  <p className="text-xl text-muted-foreground">{service.longDescription}</p>
                )}
              </div>

              {service.slug === 'azure-cloud-services' ? (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">Technical Scope</h2>
                    <ul className="space-y-4">
                      {azureTechnicalScope.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                          <span className="text-lg text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                   <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">Service Delivery Model</h2>
                    <ul className="space-y-4">
                      {azureDeliveryModel.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                          <span className="text-lg text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : service.slug === 'on-premises-infrastructure' ? (
                 <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">Hyper-V Environment</h2>
                    <ul className="space-y-4">
                      {onPremHyperVScope.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                          <span className="text-lg text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                   <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">VMware Solutions</h2>
                    <ul className="space-y-4">
                      {onPremVMwareScope.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                          <span className="text-lg text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : service.slug === 'microsoft-365' ? (
                <div>
                  <h2 className="text-2xl font-bold font-headline mb-4">Comprehensive Service Offerings</h2>
                  <ul className="space-y-4">
                    {m365Offerings.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <span className="text-lg text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : service.slug === 'endpoint-management' ? (
                <div>
                  <Timeline>
                    {endpointManagementSteps.map((step, index) => (
                      <TimelineItem key={index} icon={<step.Icon />}>
                        <h3 className="text-xl font-bold font-headline">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </TimelineItem>
                    ))}
                  </Timeline>
                  <p className="mt-8 text-muted-foreground text-lg">
                    Our endpoint management services leverage Microsoft Intune, JAMF, and other MDM/MAM solutions to provide secure, consistent experiences across all devices while reducing IT overhead.
                  </p>
                </div>
              ) : service.slug === 'devops-automation' ? (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">DevOps Transformation</h2>
                    <ul className="space-y-4">
                      {devopsTransformation.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                          <span className="text-lg text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">AKS Implementation</h2>
                    <ul className="space-y-4">
                      {aksImplementation.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                          <span className="text-lg text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : service.slug === 'sharepoint-solutions' ? (
                <div>
                  <Timeline>
                    {sharepointSteps.map((step, index) => (
                      <TimelineItem key={index} icon={<step.Icon />}>
                        <h3 className="text-xl font-bold font-headline">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </TimelineItem>
                    ))}
                  </Timeline>
                   <p className="mt-8 text-muted-foreground text-lg">
                    Our SharePoint services transform your collaboration environment into a powerful business tool that improves information sharing, process efficiency, and employee engagement.
                  </p>
                </div>
               ) : service.slug === 'database-services' ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">SQL Server On-Premises</h2>
                    <ul className="space-y-4">
                      {databaseOnPrem.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                          <span className="text-lg text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">Azure SQL Solutions</h2>
                    <ul className="space-y-4">
                      {databaseAzure.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                          <span className="text-lg text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                   <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">Database Operations</h2>
                    <ul className="space-y-4">
                      {databaseOps.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                          <span className="text-lg text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : service.slug === 'client-engagement' ? (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">Business Benefits</h2>
                    <ul className="space-y-4">
                      {businessBenefits.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                          <span className="text-lg text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                   <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">Engagement Process</h2>
                    <ul className="space-y-4">
                      {engagementProcess.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                          <span className="text-lg text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold font-headline">Key Benefits</h2>
                  <ul className="space-y-4">
                    {service.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <span className="text-lg text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Card className="bg-secondary/50">
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-3 gap-6 items-center">
                    <div className="md:col-span-2 space-y-2">
                      <h3 className="text-2xl font-bold font-headline">View Our Work</h3>
                      <p className="text-muted-foreground">See how we solved real-world challenges with our expertise.</p>
                      <Button asChild className="mt-2">
                        <Link href={service.caseStudyLink}>
                          View Case Study <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                     <div className="hidden md:flex items-center justify-center">
                      {relatedCaseStudy ? (
                        <Image 
                          src={relatedCaseStudy.image}
                          alt={relatedCaseStudy.title}
                          data-ai-hint={relatedCaseStudy.imageHint}
                          width={400}
                          height={300}
                          className="rounded-lg object-cover"
                        />
                      ) : service.slug === 'azure-cloud-services' ? (
                         <Image 
                          src="https://www.neuralebiz.com//public/uploads/editor-images/images/cloud-computing-azure-00%283%29.jpg"
                          alt="Azure Cloud Services"
                          data-ai-hint="cloud architecture"
                          width={400}
                          height={300}
                          className="rounded-lg object-cover"
                        />
                      ) : service.slug === 'on-premises-infrastructure' ? (
                         <Image 
                          src="https://www.draegan.com/content/images/2021/08/YT-Cloud-Computing-2.png"
                          alt="On-Premises Infrastructure"
                          data-ai-hint="on-premise servers"
                          width={400}
                          height={300}
                          className="rounded-lg object-cover"
                        />
                      ) : service.slug === 'microsoft-365' ? (
                         <Image 
                          src="https://www.pcworld.com/wp-content/uploads/2025/04/puff_7c70b5-1.jpg"
                          alt="Microsoft 365"
                          data-ai-hint="office applications"
                          width={400}
                          height={300}
                          className="rounded-lg object-cover"
                        />
                      ) : service.slug === 'sharepoint-solutions' ? (
                         <Image 
                          src="https://img-c.udemycdn.com/course/750x422/6417485_b0ea.jpg"
                          alt="SharePoint Solutions"
                          data-ai-hint="collaboration software"
                          width={400}
                          height={300}
                          className="rounded-lg object-cover"
                        />
                      ) : service.slug === 'database-services' ? (
                         <Image 
                          src="https://dailyreuters.com/wp-content/uploads/2023/01/database.jpg"
                          alt="Database Services"
                          data-ai-hint="database servers"
                          width={400}
                          height={300}
                          className="rounded-lg object-cover"
                        />
                       ) : service.slug === 'client-engagement' ? (
                         <Image
                          src="https://thumbs.dreamstime.com/b/global-business-network-blue-background-46459144.jpg"
                          alt="Client Engagement"
                          data-ai-hint="business network"
                          width={400}
                          height={300}
                          className="rounded-lg object-cover"
                        />
                      ) : null }
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
