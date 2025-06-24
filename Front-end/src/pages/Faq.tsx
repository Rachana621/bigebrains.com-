import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Brain, Zap, Shield, Users, Code, Settings, Phone, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Footer from '@/components/Footer';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  icon: React.ReactNode;
}

const FAQ: React.FC = () => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const faqData: FAQItem[] = [
    {
      id: '1',
      category: 'general',
      icon: <Brain className="w-5 h-5 text-blue-500" />,
      question: 'What is Big E Brains and what services do you offer?',
      answer: 'Big E Brains is a leading IT solutions and consultancy company specializing in innovative technology solutions. We offer IT strategy consulting, managed services, security solutions, cloud services, digital transformation, and custom software development to help businesses stay competitive.'
    },
    {
      id: '2',
      category: 'general',
      icon: <Users className="w-5 h-5 text-green-500" />,
      question: 'What industries do you specialize in?',
      answer: 'We specialize in healthcare, finance, manufacturing, and various other sectors. Our team understands the unique challenges of each industry and provides tailored solutions that meet specific regulatory and operational requirements.'
    },
    {
      id: '3',
      category: 'services',
      icon: <Zap className="w-5 h-5 text-yellow-500" />,
      question: 'How do you help identify gaps in IT strategy?',
      answer: 'We conduct comprehensive assessments of your current IT infrastructure, processes, and strategic goals. Our team analyzes your technology stack, identifies inefficiencies, and recommends solutions to bridge gaps between your current state and desired outcomes.'
    },
    {
      id: '4',
      category: 'services',
      icon: <Settings className="w-5 h-5 text-purple-500" />,
      question: 'What are managed services and how do they benefit my business?',
      answer: 'Our managed services help you scale security and compliance activities while reducing operational overhead. We handle routine IT maintenance, monitoring, and support, allowing your team to focus on core business activities and strategic initiatives.'
    },
    {
      id: '5',
      category: 'security',
      icon: <Shield className="w-5 h-5 text-red-500" />,
      question: 'How do you handle security and compliance requirements?',
      answer: 'We implement multi-layered security approaches including data encryption, access controls, monitoring systems, and regular security assessments. Our team stays current with industry regulations to ensure your solutions meet all necessary security and compliance standards.'
    },
    {
      id: '6',
      category: 'technical',
      icon: <Code className="w-5 h-5 text-indigo-500" />,
      question: 'Do your solutions scale with business growth?',
      answer: 'Absolutely! Our solutions are designed to be scalable and grow with your business. We plan for future growth from the initial implementation phase, ensuring you get maximum value from your investment over time.'
    },
    {
      id: '7',
      category: 'support',
      icon: <Phone className="w-5 h-5 text-teal-500" />,
      question: 'What kind of support do you provide after implementation?',
      answer: 'We provide comprehensive post-implementation support including maintenance, updates, troubleshooting, and optimization services. Our support team ensures your solutions continue to perform optimally with multiple contact channels and service level agreements.'
    },
    {
      id: '8',
      category: 'general',
      icon: <Mail className="w-5 h-5 text-orange-500" />,
      question: 'How can I get started with Big E Brains?',
      answer: 'Contact us through our website, phone, or email to schedule an initial consultation. We\'ll discuss your needs, challenges, and goals to determine how we can best help your business achieve its technology objectives.'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Questions', count: faqData.length },
    { id: 'general', label: 'General', count: faqData.filter(item => item.category === 'general').length },
    { id: 'services', label: 'Services', count: faqData.filter(item => item.category === 'services').length },
    { id: 'security', label: 'Security', count: faqData.filter(item => item.category === 'security').length },
    { id: 'technical', label: 'Technical', count: faqData.filter(item => item.category === 'technical').length },
    { id: 'support', label: 'Support', count: faqData.filter(item => item.category === 'support').length }
  ];

  const filteredFAQs = activeCategory === 'all' 
    ? faqData 
    : faqData.filter(item => item.category === activeCategory);

  const toggleItem = (id: string) => {
    setActiveItem(activeItem === id ? null : id);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-6 shadow-lg transform hover:scale-110 transition-transform duration-300">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Find answers to common questions about Big E Brains' IT solutions, services, and how we can help transform your business.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md border border-gray-200'
                }`}
              >
                {category.label}
                <span className="ml-2 px-2 py-1 text-xs rounded-full bg-opacity-20 bg-gray-800">
                  {category.count}
                </span>
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredFAQs.map((item, index) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: 'fadeInUp 0.6s ease-out forwards'
                }}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="p-2 rounded-lg bg-gray-100">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 pr-4">
                      {item.question}
                    </h3>
                  </div>
                  <div className="flex-shrink-0">
                    {activeItem === item.id ? (
                      <ChevronUp className="w-6 h-6 text-blue-500 transform transition-transform duration-200" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400 transform transition-transform duration-200" />
                    )}
                  </div>
                </button>
                
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    activeItem === item.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6">
                    <div className="pl-12">
                      <p className="text-gray-600 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA Section */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 shadow-xl">
              <h2 className="text-3xl font-bold text-white mb-4">
                Still Have Questions?
              </h2>
              <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">
                Our team of experts is ready to help you find the perfect IT solution for your business needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => navigate('/contact')}
                  className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200 transform hover:scale-105 shadow-lg"
                >
                  Schedule a Consultation
                </button>
                {/* <button className="px-8 py-4 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-200 transform hover:scale-105">
                  Contact Support
                </button> */}
              </div>
            </div>
          </div>
        </div>


        <style>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
      <Footer />
    </>
  );
};

export default FAQ;