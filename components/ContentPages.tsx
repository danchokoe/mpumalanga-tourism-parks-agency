import React from 'react';
import { FileText, Download, UserCheck, Calendar, Newspaper, MapPin, Users, Target, Shield, ArrowRight, Building, CheckCircle, Mail, Phone, Image as ImageIcon, Camera } from 'lucide-react';
import { CONTACT_DETAILS } from '../constants';

// --- Shared Header Component ---
const PageHeader: React.FC<{ title: string; subtitle: string; bgImage?: string }> = ({ title, subtitle, bgImage }) => (
  <div className="relative bg-brand-dark text-white py-20 overflow-hidden">
    {bgImage && (
       <>
         <div className="absolute inset-0 bg-cover bg-center z-0" style={{ backgroundImage: `url(${bgImage})` }}></div>
         <div className="absolute inset-0 bg-black/60 z-10"></div>
       </>
    )}
    <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{title}</h1>
      <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">{subtitle}</p>
    </div>
  </div>
);

// --- 1. About MTPA ---
export const AboutPage: React.FC = () => (
  <div className="min-h-screen bg-white pb-20">
    <PageHeader title="About MTPA" subtitle="Custodians of Mpumalanga's natural heritage." bgImage="https://picsum.photos/1920/600?random=101" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <span className="text-brand-green font-bold uppercase tracking-widest text-sm mb-2 block">Who We Are</span>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Fostering Sustainable Tourism</h2>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            The Mpumalanga Tourism and Parks Agency (MTPA) was established in terms of the Mpumalanga Tourism and Parks Agency Act of 2005. 
            We are a governmental entity responsible for the management of the province's nature reserves and the promotion of tourism in Mpumalanga.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Our dual mandate allows us to create a unique synergy between conservation and tourism, ensuring that our natural wonders are preserved for future generations while driving economic growth for our communities.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/400/500?random=20" className="rounded-lg shadow-xl object-cover h-full" alt="Nature" />
            <div className="space-y-4">
                <img src="https://picsum.photos/400/240?random=21" className="rounded-lg shadow-lg object-cover h-40 w-full" alt="Conservation" />
                <img src="https://picsum.photos/400/240?random=22" className="rounded-lg shadow-lg object-cover h-40 w-full" alt="Wildlife" />
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gray-50 p-8 rounded-xl border-t-4 border-brand-green shadow-sm hover:shadow-md transition-shadow">
            <Target className="h-10 w-10 text-brand-green mb-4" />
            <h3 className="text-xl font-bold mb-3 text-gray-900">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">To provide for the sustainable management and promotion of nature conservation and tourism in Mpumalanga for the benefit of all.</p>
        </div>
        <div className="bg-gray-50 p-8 rounded-xl border-t-4 border-brand-gold shadow-sm hover:shadow-md transition-shadow">
            <MapPin className="h-10 w-10 text-brand-gold mb-4" />
            <h3 className="text-xl font-bold mb-3 text-gray-900">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">To be a world-class tourism and nature conservation agency that drives inclusive economic growth.</p>
        </div>
        <div className="bg-gray-50 p-8 rounded-xl border-t-4 border-brand-dark shadow-sm hover:shadow-md transition-shadow">
            <Shield className="h-10 w-10 text-brand-dark mb-4" />
            <h3 className="text-xl font-bold mb-3 text-gray-900">Core Values</h3>
            <p className="text-gray-600 leading-relaxed">Integrity, Accountability, Service Excellence, Transparency, and Stakeholder Participation.</p>
        </div>
      </div>
    </div>
  </div>
);

// --- 2. Tenders & Vacancies ---
export const TendersPage: React.FC = () => (
  <div className="min-h-screen bg-gray-50 pb-20">
    <PageHeader title="Tenders & Vacancies" subtitle="Procurement opportunities and careers at MTPA." />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Tenders Section */}
      <div className="bg-white rounded-xl shadow-md p-8 mb-12">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <FileText className="h-6 w-6 text-brand-green mr-2" /> Open Tenders
            </h2>
            <div className="flex gap-4">
                 <button className="text-gray-500 font-medium hover:text-brand-green">Archived</button>
                 <button className="text-gray-500 font-medium hover:text-brand-green">Awarded</button>
                 <button className="text-gray-500 font-medium hover:text-brand-green">Cancelled</button>
            </div>
        </div>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Reference No</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Description</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Closing Date</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">MTPA/2026/COR/01</td>
                        <td className="px-6 py-4 text-sm text-gray-500">Appointment of service provider for Website Development & Revenue Collection System.</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-bold">06 Feb 2026</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-green">
                            <button className="flex items-center hover:text-green-800 font-medium"><Download className="h-4 w-4 mr-1"/> PDF</button>
                        </td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">MTPA/2026/INF/05</td>
                        <td className="px-6 py-4 text-sm text-gray-500">Renovations of Loskop Dam Guest Houses (Phase 2).</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">28 Feb 2026</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-green">
                            <button className="flex items-center hover:text-green-800 font-medium"><Download className="h-4 w-4 mr-1"/> PDF</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
      </div>

      {/* Vacancies Section */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center mb-8">
            <Users className="h-6 w-6 text-brand-gold mr-2" /> Current Vacancies
        </h2>
        <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-6 hover:border-brand-green transition-colors bg-gray-50/50">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Senior Conservation Manager</h3>
                        <p className="text-sm text-gray-500 flex items-center mt-1"><MapPin className="h-3 w-3 mr-1"/> Manyeleti Nature Reserve</p>
                    </div>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-bold">Full Time</span>
                </div>
                <p className="mt-3 text-gray-600 text-sm">Responsible for biodiversity management, anti-poaching operations, and staff supervision. Requires 10+ years experience.</p>
                <button className="mt-4 text-sm font-bold text-brand-green hover:underline flex items-center">
                    View Description <ArrowRight className="h-4 w-4 ml-1" />
                </button>
            </div>
             <div className="border border-gray-200 rounded-lg p-6 hover:border-brand-green transition-colors bg-gray-50/50">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Tourism Information Officer</h3>
                        <p className="text-sm text-gray-500 flex items-center mt-1"><MapPin className="h-3 w-3 mr-1"/> Mbombela Head Office</p>
                    </div>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-bold">Internship</span>
                </div>
                <p className="mt-3 text-gray-600 text-sm">Assist with frontend inquiries, booking processing, and visitor statistics. Perfect for graduates.</p>
                <button className="mt-4 text-sm font-bold text-brand-green hover:underline flex items-center">
                    View Description <ArrowRight className="h-4 w-4 ml-1" />
                </button>
            </div>
        </div>
      </div>
    </div>
  </div>
);

// --- 3. Tour Guide Registration ---
export const TourGuidesPage: React.FC = () => (
  <div className="min-h-screen bg-white pb-20">
    <PageHeader title="Tour Guide Registration" subtitle="Become an accredited ambassador for Mpumalanga." bgImage="https://picsum.photos/1920/600?random=102" />
    <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose prose-lg text-gray-600">
            <p className="lead text-xl text-gray-900 mb-8 font-light">
                In terms of the Tourism Act, any person who wishes to conduct the business of a tourist guide must be registered. 
                The MTPA is the delegated registrar for the Mpumalanga province.
            </p>
            
            <div className="bg-brand-light p-8 rounded-xl my-10 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 flex items-center mb-6">
                    <UserCheck className="h-6 w-6 text-brand-green mr-2" /> Registration Requirements
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none pl-0">
                    {[
                      'Completed Application Form (Form A)',
                      'Certified copy of CATHSSETA Certificate',
                      'Certified copy of ID',
                      'Valid First Aid Certificate (Level 1)',
                      'Code of Conduct and Ethics signed',
                      'Registration Fee of R240.00'
                    ].map((item, i) => (
                      <li key={i} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-brand-green mr-2 flex-shrink-0" /> {item}
                      </li>
                    ))}
                </ul>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-6 font-serif">Process Flow</h3>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brand-green group-[.is-active]:bg-brand-green text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        1
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-gray-200 shadow">
                        <div className="flex items-center justify-between space-x-2 mb-1">
                            <div className="font-bold text-gray-900">Download the Form</div>
                        </div>
                        <div className="text-gray-500 text-sm">Get the official application form below or visit our offices in Mbombela.</div>
                    </div>
                </div>
                 <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brand-green group-[.is-active]:bg-brand-green text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        2
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-gray-200 shadow">
                        <div className="flex items-center justify-between space-x-2 mb-1">
                            <div className="font-bold text-gray-900">Submit Documentation</div>
                        </div>
                        <div className="text-gray-500 text-sm">Email your documents to <strong>registrar@mtpa.co.za</strong> or hand deliver to Block E.</div>
                    </div>
                </div>
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brand-green group-[.is-active]:bg-brand-green text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        3
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-gray-200 shadow">
                        <div className="flex items-center justify-between space-x-2 mb-1">
                            <div className="font-bold text-gray-900">Receive Accreditation</div>
                        </div>
                        <div className="text-gray-500 text-sm">Once approved (approx. 14 days), collect your official Tourist Guide ID card and badge.</div>
                    </div>
                </div>
            </div>

            <div className="mt-12 text-center">
                <button className="bg-brand-gold text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-yellow-600 transition-colors flex items-center mx-auto transform hover:-translate-y-1">
                    <Download className="h-5 w-5 mr-2" /> Download Application Form
                </button>
            </div>
        </div>
    </div>
  </div>
);

// --- 4. Events Calendar ---
export const EventsPage: React.FC = () => (
  <div className="min-h-screen bg-gray-50 pb-20">
    <PageHeader title="Events Calendar" subtitle="Experience the vibrant culture and nature of the province." />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-xl shadow overflow-hidden hover:shadow-xl transition-all duration-300 group">
                    <div className="relative h-48 bg-gray-200 overflow-hidden">
                        <img src={`https://picsum.photos/600/400?random=${i+30}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Event" />
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-center shadow-sm">
                            <span className="block text-xs font-bold text-gray-500 uppercase">MAR</span>
                            <span className="block text-xl font-bold text-brand-green">{10 + i}</span>
                        </div>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-green transition-colors">
                            {i === 1 ? 'Mpumalanga Jazz Festival' : i === 2 ? 'Kruger to Canyon Challenge' : 'Community Market Day'}
                        </h3>
                        <p className="text-sm text-gray-500 mb-4 flex items-center">
                            <MapPin className="h-4 w-4 mr-1 text-brand-gold" /> 
                            {i === 1 ? 'Mbombela Stadium' : i === 2 ? 'Blyde River Canyon' : 'Lowveld Botanical Gardens'}
                        </p>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                            Join us for a spectacular celebration of local culture, music, and food. Fun for the whole family with local stalls and live entertainment.
                        </p>
                        <button className="text-brand-green font-bold text-sm hover:text-green-800 flex items-center">Event Details <ArrowRight className="h-3 w-3 ml-1"/></button>
                    </div>
                </div>
            ))}

        </div>
    </div>
  </div>
);

// --- 5. Media Centre ---
export const MediaPage: React.FC = () => (
  <div className="min-h-screen bg-white pb-20">
    <PageHeader title="Press & Media" subtitle="Latest news, press releases, and galleries." />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main News Column */}
            <div className="lg:col-span-2 space-y-12">
                <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-4 font-serif">Latest Stories</h2>
                
                <div className="flex flex-col md:flex-row gap-6 group cursor-pointer">
                    <div className="w-full md:w-64 h-48 overflow-hidden rounded-lg">
                        <img src="https://picsum.photos/300/200?random=50" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="News" />
                    </div>
                    <div className="flex-1">
                        <span className="text-brand-gold text-xs font-bold uppercase tracking-wider">Press Release • Jan 15, 2026</span>
                        <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-3 group-hover:text-brand-green transition-colors font-serif">Major Upgrade Announced for Songimvelo Nature Reserve</h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">The MTPA today announced a R50 million investment into infrastructure upgrades at Songimvelo, aimed at improving road access and accommodation facilities for international guests.</p>
                        <span className="text-brand-green font-bold text-sm underline decoration-2 decoration-brand-green/30">Read Full Story</span>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 group cursor-pointer">
                    <div className="w-full md:w-64 h-48 overflow-hidden rounded-lg">
                        <img src="https://picsum.photos/300/200?random=51" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="News" />
                    </div>
                    <div className="flex-1">
                        <span className="text-brand-gold text-xs font-bold uppercase tracking-wider">Conservation • Jan 02, 2026</span>
                        <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-3 group-hover:text-brand-green transition-colors font-serif">Successful Rhino Anti-Poaching Operation</h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">Our dedicated rangers, in partnership with local police, successfully intercepted a poaching syndicate in Manyeleti last week, recovering firearms and equipment.</p>
                        <span className="text-brand-green font-bold text-sm underline decoration-2 decoration-brand-green/30">Read Full Story</span>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 group cursor-pointer">
                    <div className="w-full md:w-64 h-48 overflow-hidden rounded-lg">
                        <img src="https://picsum.photos/300/200?random=52" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="News" />
                    </div>
                    <div className="flex-1">
                        <span className="text-brand-gold text-xs font-bold uppercase tracking-wider">Events • Dec 20, 2025</span>
                        <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-3 group-hover:text-brand-green transition-colors font-serif">Summer Campaign Boosts Visitor Numbers</h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">Mpumalanga has seen a record number of domestic tourists this festive season, with Blyde River Canyon reaching capacity on three consecutive days.</p>
                        <span className="text-brand-green font-bold text-sm underline decoration-2 decoration-brand-green/30">Read Full Story</span>
                    </div>
                </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                        <Newspaper className="h-5 w-5 mr-2 text-brand-green" /> Media Enquiries
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">For all media related queries, interviews, and filming permits.</p>
                    <div className="text-sm">
                        <p className="font-bold">Ms. Simphiwe Ngwenya</p>
                        <p className="text-gray-500 text-xs uppercase tracking-wide mb-2">Spokesperson</p>
                        <a href="mailto:media@mtpa.co.za" className="text-brand-green hover:underline block mt-1 font-medium">media@mtpa.co.za</a>
                        <p className="text-gray-500 mt-1">013 759 5300</p>
                    </div>
                </div>

                <div>
                    <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Resources</h3>
                    <ul className="space-y-3 text-sm">
                        <li><button className="text-gray-600 hover:text-brand-green flex items-center group w-full"><Download className="h-4 w-4 mr-3 text-gray-400 group-hover:text-brand-green" /> Corporate Identity Manual</button></li>
                        <li><button className="text-gray-600 hover:text-brand-green flex items-center group w-full"><Download className="h-4 w-4 mr-3 text-gray-400 group-hover:text-brand-green" /> High-Res Logo Pack</button></li>
                        <li><button className="text-gray-600 hover:text-brand-green flex items-center group w-full"><Download className="h-4 w-4 mr-3 text-gray-400 group-hover:text-brand-green" /> 2025 Annual Report</button></li>
                        <li><button className="text-gray-600 hover:text-brand-green flex items-center group w-full"><Download className="h-4 w-4 mr-3 text-gray-400 group-hover:text-brand-green" /> Media Accreditation Form</button></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
  </div>
);

// --- 6. Conventions Bureau ---
export const ConventionsPage: React.FC = () => (
    <div className="min-h-screen bg-white pb-20">
        <PageHeader title="Conventions Bureau" subtitle="Mpumalanga: The ultimate business events destination." bgImage="https://picsum.photos/1920/600?random=103" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-2 block">Business Tourism</span>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Meet in Mpumalanga</h2>
                <p className="text-lg text-gray-600">
                    Combine business with adventure. Our province offers world-class conference facilities set against backdrops of unparalleled natural beauty. 
                    From intimate bush indabas to large-scale international conventions.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                 <div className="text-center p-6">
                    <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center mx-auto mb-6 text-brand-green">
                        <Building className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">State-of-the-Art Venues</h3>
                    <p className="text-gray-600 text-sm">Modern facilities equipped with the latest technology, catering for 10 to 1000 delegates.</p>
                 </div>
                 <div className="text-center p-6">
                    <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center mx-auto mb-6 text-brand-green">
                        <Target className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Strategic Location</h3>
                    <p className="text-gray-600 text-sm">Easily accessible via Kruger Mpumalanga International Airport and excellent road networks.</p>
                 </div>
                 <div className="text-center p-6">
                    <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center mx-auto mb-6 text-brand-green">
                        <Camera className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Post-Conference Leisure</h3>
                    <p className="text-gray-600 text-sm">Incentive trips to the Kruger National Park, Panorama Route, and cultural villages.</p>
                 </div>
            </div>

            <div className="bg-gray-900 text-white rounded-2xl p-10 md:p-16 text-center relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="text-3xl font-serif font-bold mb-6">Plan Your Event With Us</h3>
                    <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                        The Mpumalanga Convention Bureau provides free, impartial advice and assistance to event planners. 
                        We can help you find the perfect venue and service providers.
                    </p>
                    <button className="bg-brand-gold text-brand-dark px-8 py-4 rounded-full font-bold hover:bg-white transition-colors">
                        Submit RFP
                    </button>
                </div>
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-brand-green opacity-20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-brand-green opacity-20 rounded-full blur-3xl"></div>
            </div>
        </div>
    </div>
);

// --- 7. Get Listed ---
export const GetListedPage: React.FC = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
        <PageHeader title="Get Listed" subtitle="Partner with MTPA to grow your tourism business." />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-8 md:p-12 border-b border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 font-serif">Why Register?</h2>
                    <p className="text-gray-600 mb-6">
                        Registration with the MTPA connects you to our global marketing network. 
                        As a registered product owner, you gain access to trade shows, marketing collateral support, and inclusion in our official destination guides.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center text-sm text-gray-700"><CheckCircle className="h-4 w-4 text-brand-green mr-2"/> Free website listing</div>
                        <div className="flex items-center text-sm text-gray-700"><CheckCircle className="h-4 w-4 text-brand-green mr-2"/> Access to Indaba & WTM</div>
                        <div className="flex items-center text-sm text-gray-700"><CheckCircle className="h-4 w-4 text-brand-green mr-2"/> Grading assistance</div>
                        <div className="flex items-center text-sm text-gray-700"><CheckCircle className="h-4 w-4 text-brand-green mr-2"/> Training workshops</div>
                    </div>
                </div>
                <div className="bg-gray-50 p-8 md:p-12">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Registration Form</h3>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                                <input type="text" className="w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-brand-green focus:border-brand-green" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Product Category</label>
                                <select className="w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-brand-green focus:border-brand-green">
                                    <option>Accommodation</option>
                                    <option>Activity / Adventure</option>
                                    <option>Tour Operator</option>
                                    <option>Restaurant</option>
                                </select>
                            </div>
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Contact Person</label>
                             <input type="text" className="w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-brand-green focus:border-brand-green" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <input type="email" className="w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-brand-green focus:border-brand-green" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input type="tel" className="w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-brand-green focus:border-brand-green" />
                            </div>
                        </div>
                         <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Business Description</label>
                                <textarea rows={4} className="w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-brand-green focus:border-brand-green"></textarea>
                        </div>
                        <div className="pt-4">
                            <button type="button" className="w-full bg-brand-green text-white font-bold py-4 rounded-lg shadow hover:bg-green-800 transition-colors">
                                Submit Application
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
);

// --- 8. Gallery ---
export const GalleryPage: React.FC = () => (
    <div className="min-h-screen bg-black pb-20">
        <PageHeader title="Gallery" subtitle="A visual journey through the Place of the Rising Sun." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
                {[...Array(12)].map((_, i) => (
                    <div key={i} className={`relative group overflow-hidden rounded-lg ${i % 3 === 0 ? 'col-span-2 row-span-2' : ''}`}>
                        <img 
                            src={`https://picsum.photos/800/800?random=${i + 60}`} 
                            alt="Gallery" 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                            <div>
                                <p className="text-white font-bold text-lg">Mpumalanga Beauty</p>
                                <p className="text-brand-gold text-xs uppercase tracking-wider">Nature • Wildlife</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
             <div className="text-center mt-12">
                <button className="text-white border border-white px-8 py-3 rounded-full hover:bg-white hover:text-black transition-colors uppercase text-sm font-bold tracking-widest">
                    Load More
                </button>
            </div>
        </div>
    </div>
);

// --- 9. Tariffs ---
export const TariffsPage: React.FC = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
        <PageHeader title="Tariffs 2025/2026" subtitle="Official conservation fees and accommodation rates." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="bg-white shadow-sm rounded-xl overflow-hidden mb-12">
                <div className="bg-brand-green px-6 py-4">
                    <h3 className="text-white font-bold text-lg">Daily Conservation Fees (Gate Entry)</h3>
                </div>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
                            <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Adults (SA Citizen)</th>
                            <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Child (SA Citizen)</th>
                            <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">International (Adult)</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">Standard Nature Reserves</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R 60.00</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R 35.00</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R 120.00</td>
                        </tr>
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">Blyde River Canyon</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R 80.00</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R 45.00</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R 150.00</td>
                        </tr>
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">Manyeleti (Big 5)</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R 100.00</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R 50.00</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R 250.00</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="bg-white shadow-sm rounded-xl overflow-hidden">
                <div className="bg-brand-dark px-6 py-4">
                    <h3 className="text-white font-bold text-lg">Accommodation Rates (Per Night)</h3>
                </div>
                <div className="p-6">
                    <p className="text-sm text-gray-500 mb-6 italic">* Rates are subject to change. Peak season rates apply during school holidays.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="border rounded-lg p-4 text-center">
                            <h4 className="font-bold text-gray-900">Camping</h4>
                            <p className="text-3xl font-bold text-brand-green mt-2">R 280</p>
                            <p className="text-xs text-gray-500 mt-1">Per Stand / Night (Max 4)</p>
                        </div>
                        <div className="border rounded-lg p-4 text-center">
                            <h4 className="font-bold text-gray-900">Standard Chalet</h4>
                            <p className="text-3xl font-bold text-brand-green mt-2">R 1,250</p>
                            <p className="text-xs text-gray-500 mt-1">2 Sleeper Self-Catering</p>
                        </div>
                         <div className="border rounded-lg p-4 text-center">
                            <h4 className="font-bold text-gray-900">Family Cottage</h4>
                            <p className="text-3xl font-bold text-brand-green mt-2">R 2,100</p>
                            <p className="text-xs text-gray-500 mt-1">4 Sleeper Self-Catering</p>
                        </div>
                         <div className="border rounded-lg p-4 text-center">
                            <h4 className="font-bold text-gray-900">Luxury Guesthouse</h4>
                            <p className="text-3xl font-bold text-brand-green mt-2">R 3,500</p>
                            <p className="text-xs text-gray-500 mt-1">Full Board / Per Person</p>
                        </div>
                    </div>
                </div>
            </div>
             <div className="mt-8 text-center">
                <button className="text-brand-green font-bold text-sm hover:underline flex items-center justify-center mx-auto">
                    <Download className="h-4 w-4 mr-2" /> Download Full Tariff Document 2025/2026 (PDF)
                </button>
            </div>
        </div>
    </div>
);

// --- 10. Contact Us ---
export const ContactPage: React.FC = () => (
    <div className="min-h-screen bg-white pb-20">
        <PageHeader title="Contact Us" subtitle="We're here to help you plan your visit." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-1 space-y-8">
                     <div className="bg-gray-50 p-8 rounded-xl">
                        <h3 className="font-bold text-gray-900 text-lg mb-6">Head Office</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin className="h-5 w-5 text-brand-green mr-3 mt-1 flex-shrink-0" />
                                <span className="text-gray-600 text-sm">{CONTACT_DETAILS.address}</span>
                            </li>
                             <li className="flex items-center">
                                <Phone className="h-5 w-5 text-brand-green mr-3 flex-shrink-0" />
                                <span className="text-gray-600 text-sm">{CONTACT_DETAILS.phone}</span>
                            </li>
                             <li className="flex items-center">
                                <Mail className="h-5 w-5 text-brand-green mr-3 flex-shrink-0" />
                                <span className="text-gray-600 text-sm">{CONTACT_DETAILS.email}</span>
                            </li>
                             <li className="flex items-center">
                                <Calendar className="h-5 w-5 text-brand-green mr-3 flex-shrink-0" />
                                <span className="text-gray-600 text-sm">Mon - Fri: 07:30 - 16:00</span>
                            </li>
                        </ul>
                     </div>

                     <div className="bg-brand-dark text-white p-8 rounded-xl">
                         <h3 className="font-bold text-lg mb-4">Central Reservations</h3>
                         <p className="text-sm text-gray-300 mb-4">For all accommodation and activity bookings.</p>
                         <p className="text-brand-gold font-bold text-xl mb-1">+27 13 759 5432</p>
                         <p className="text-sm text-gray-300">reservations@mtpa.co.za</p>
                     </div>
                </div>

                <div className="md:col-span-2">
                    <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Send us a Message</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">First Name</label>
                                <input type="text" className="w-full bg-gray-50 border-gray-200 rounded-lg p-3 focus:ring-brand-green focus:border-brand-green" />
                            </div>
                             <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Last Name</label>
                                <input type="text" className="w-full bg-gray-50 border-gray-200 rounded-lg p-3 focus:ring-brand-green focus:border-brand-green" />
                            </div>
                        </div>
                        <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
                                <input type="email" className="w-full bg-gray-50 border-gray-200 rounded-lg p-3 focus:ring-brand-green focus:border-brand-green" />
                        </div>
                        <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Subject</label>
                                <select className="w-full bg-gray-50 border-gray-200 rounded-lg p-3 focus:ring-brand-green focus:border-brand-green">
                                    <option>General Enquiry</option>
                                    <option>Existing Booking</option>
                                    <option>Complaint / Compliment</option>
                                    <option>Media Enquiry</option>
                                </select>
                        </div>
                        <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Message</label>
                                <textarea rows={5} className="w-full bg-gray-50 border-gray-200 rounded-lg p-3 focus:ring-brand-green focus:border-brand-green"></textarea>
                        </div>
                        <button type="button" className="bg-brand-green text-white font-bold py-3 px-8 rounded-full shadow hover:bg-green-800 transition-colors">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
);
