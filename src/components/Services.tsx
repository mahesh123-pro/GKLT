'use client';

import { Monitor, Server, Cloud, TabletSmartphone, PieChart, Code } from 'lucide-react';

const services = [
    {
        title: 'Website as a Service',
        description: 'Fully managed, high-performance websites without the technical headache.',
        icon: Monitor,
    },
    {
        title: 'Custom App Development',
        description: 'Tailored web applications built with React, Next.js, and modern tech stacks.',
        icon: TabletSmartphone,
    },
    {
        title: 'SaaS Systems',
        description: 'Scalable multi-tenant architectures ready for thousands of users.',
        icon: Cloud,
    },
    {
        title: 'Backend API Integration',
        description: 'Robust Node.js & Express APIs connecting your data securely.',
        icon: Server,
    },
    {
        title: 'Admin Dashboards',
        description: 'Intuitive management panels to control your business operations.',
        icon: PieChart,
    },
    {
        title: 'Cloud Deployment',
        description: 'Seamless deployment to AWS, Vercel, or DigitalOcean for maximum uptime.',
        icon: Code,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-semibold text-blue-600 tracking-wide uppercase">Our Capabilities</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        Everything You Need to Scale
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        From simple landing pages to complex SaaS ecosystems, we build it all.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-2xl origin-left"></div>
                            <div className="inline-flex items-center justify-center p-3 bg-blue-50 text-blue-600 rounded-lg mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                <service.icon className="h-6 w-6" aria-hidden="true" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                            <p className="text-gray-500 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
