import Link from 'next/link';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-bold tracking-tighter text-blue-400 mb-4 block">
                            GKLT
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Building modern, scalable SaaS platforms and websites that drive growth and generate leads.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Github className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Services</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="/#services" className="hover:text-blue-400 transition-colors">Website as a Service</Link></li>
                            <li><Link href="/#services" className="hover:text-blue-400 transition-colors">App Development</Link></li>
                            <li><Link href="/#services" className="hover:text-blue-400 transition-colors">SaaS Systems</Link></li>
                            <li><Link href="/#services" className="hover:text-blue-400 transition-colors">Cloud Deployment</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Company</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="/#about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                            <li><Link href="/#portfolio" className="hover:text-blue-400 transition-colors">Portfolio</Link></li>
                            <li><Link href="/#pricing" className="hover:text-blue-400 transition-colors">Pricing</Link></li>
                            <li><Link href="/#contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li className="flex items-start">
                                <Mail className="h-5 w-5 mr-3 text-blue-400 shrink-0" />
                                <span>hello@gklt.com</span>
                            </li>
                            <li>
                                <p>123 Innovation Drive,<br />Tech City, TC 90210</p>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} GKLT. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
