'use client';

import { Check } from 'lucide-react';

const plans = [
    {
        name: 'Starter',
        price: '$499',
        description: 'Perfect for small businesses getting started.',
        features: [
            'Responsive Website (5 Pages)',
            'Basic SEO Optimization',
            'Contact Form Integration',
            '1 Month Support',
        ],
        cta: 'Get Started',
        popular: false,
    },
    {
        name: 'Business',
        price: '$1,299',
        description: 'For growing companies needing more power.',
        features: [
            'Custom Web Application',
            'CMS / Admin Dashboard',
            'API Integrations',
            'Advanced SEO & Analytics',
            '3 Months Support',
        ],
        cta: 'Go Pro',
        popular: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        description: 'Full-scale SaaS platforms and large systems.',
        features: [
            'Full SaaS Architecture',
            'Mobile App Development',
            'Custom Backend Microservices',
            'Priority 24/7 Support',
            'Cloud Infrastructure Setup',
        ],
        cta: 'Contact Us',
        popular: false,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-semibold text-blue-600 tracking-wide uppercase">Pricing Plans</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        Transparent Pricing for Every Stage
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        Choose the perfect plan for your business needs. No hidden fees.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <div
                            key={plan.name}
                            className={`relative flex flex-col p-8 bg-white rounded-2xl shadow-sm border ${plan.popular ? 'border-blue-500 ring-2 ring-blue-500 ring-opacity-50 shadow-xl' : 'border-gray-200'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-0 -mt-3 mr-3 px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase rounded-full tracking-wide">
                                    Most Popular
                                </div>
                            )}
                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                                <p className="mt-2 text-gray-500 text-sm">{plan.description}</p>
                            </div>
                            <div className="mb-6">
                                <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                                {plan.price !== 'Custom' && <span className="text-base font-medium text-gray-500">/project</span>}
                            </div>
                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, featureIndex) => (
                                    <li key={featureIndex} className="flex items-start">
                                        <Check className="h-5 w-5 text-green-500 mr-2 shrink-0" />
                                        <span className="text-gray-600 text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <a
                                href="#contact"
                                className={`w-full block text-center px-6 py-3 border border-transparent text-base font-medium rounded-md transition-colors ${plan.popular
                                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                                        : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                                    }`}
                            >
                                {plan.cta}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
