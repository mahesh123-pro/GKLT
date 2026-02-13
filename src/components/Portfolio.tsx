'use client';

import { useState, useEffect } from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
    _id: string;
    name: string;
    description: string;
    techStack: string[];
    images: string[];
    result: string;
}

// Fallback data for when API is not available or empty
const fallbackProjects = [
    {
        _id: '1',
        name: 'SaaS Analytics Dashboard',
        description: 'A comprehensive analytics platform for a fintech startup, processing millions of transactions in real-time.',
        techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Recharts'],
        images: [],
        result: 'Increased data visibility by 400%',
    },
    {
        _id: '2',
        name: 'E-commerce Redesign',
        description: 'Complete overhaul of a legacy e-commerce site, improving load times and user experience.',
        techStack: ['React', 'Shopify API', 'Tailwind', 'Redis'],
        images: [],
        result: 'Conversion rate doubled in 2 months',
    },
    {
        _id: '3',
        name: 'Healthcare Patient Portal',
        description: 'Secure, HIPAA-compliant patient portal for managing appointments and medical records.',
        techStack: ['Vue.js', 'Django', 'AWS', 'Docker'],
        images: [],
        result: 'Reduced administrative overhead by 60%',
    }
];

export default function Portfolio() {
    const [projects, setProjects] = useState<Project[]>(fallbackProjects);

    // In a real scenario, uncomment this to fetch from backend
    /*
    useEffect(() => {
      fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/projects`)
        .then((res) => res.json())
        .then((data) => {
          if (data && data.length > 0) setProjects(data);
        })
        .catch((err) => console.error('Failed to fetch projects', err));
    }, []);
    */

    return (
        <section id="portfolio" className="py-20 bg-gray-50 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-semibold text-blue-600 tracking-wide uppercase">Our Work</h2>
                    <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        Featured Projects
                    </h2>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        See how we've helped other businesses transform their digital presence.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div key={project._id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gray-100">
                            <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                                {/* Placeholder for project image */}
                                <span className="text-gray-400 font-medium">Project Preview</span>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.name}</h3>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">{project.description}</p>

                                <div className="mb-4">
                                    <div className="flex flex-wrap gap-2">
                                        {project.techStack.map((tech, i) => (
                                            <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-md">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-gray-100">
                                    <p className="text-sm font-semibold text-green-600 mb-4">{project.result}</p>
                                    <div className="flex space-x-4">
                                        <button className="text-sm font-medium text-gray-900 hover:text-blue-600 flex items-center">
                                            <ExternalLink className="h-4 w-4 mr-1" /> Live Demo
                                        </button>
                                        <button className="text-sm font-medium text-gray-900 hover:text-blue-600 flex items-center">
                                            <Github className="h-4 w-4 mr-1" /> Code
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
