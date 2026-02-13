'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50 to-indigo-50 -z-10" />
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-blue-100/50 to-purple-100/50 blur-3xl -z-10 rounded-full mix-blend-multiply" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
                        Building the Future of SaaS
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-8 leading-tight">
                        Scale Your Business with <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                            Modern Web Solutions
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
                        GKLT delivers high-performance SaaS platforms, custom websites, and scalable backend architectures designed to convert visitors into loyal customers.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            href="/#contact"
                            className="inline-flex justify-center items-center px-8 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                        <Link
                            href="/#services"
                            className="inline-flex justify-center items-center px-8 py-4 bg-white text-gray-700 font-bold rounded-lg border border-gray-200 hover:bg-gray-50 transition-all shadow-sm hover:shadow-md"
                        >
                            Explore Services
                        </Link>
                    </div>
                </motion.div>

                {/* Abstract Dashboard/App Preview Placeholder */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mt-16 mx-auto max-w-5xl bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden"
                >
                    <div className="h-4 bg-gray-100 border-b border-gray-200 flex items-center px-4 space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="p-2 sm:p-4 bg-gray-50 aspect-[16/9] flex items-center justify-center">
                        <p className="text-gray-400 font-medium">Interactive SaaS Dashboard Preview</p>
                        {/* In a real app, this would be a screenshot or interactive demo */}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
