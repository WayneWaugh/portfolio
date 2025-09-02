import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, GraduationCap, Target, Menu, X, User, Mail, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import ReflectiveJournal from '@/components/ReflectiveJournal';
import Coursework from '@/components/Coursework';
import ProfessionalDevelopment from '@/components/ProfessionalDevelopment';
function App() {
  const [activeSection, setActiveSection] = useState('journal');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sections = [{
    id: 'journal',
    title: 'Reflective Journal',
    icon: BookOpen,
    component: ReflectiveJournal,
    description: 'Document your learning journey and insights'
  }, {
    id: 'coursework',
    title: 'Coursework',
    icon: GraduationCap,
    component: Coursework,
    description: 'Showcase your assignments and projects'
  }, {
    id: 'development',
    title: 'Professional Development',
    icon: Target,
    component: ProfessionalDevelopment,
    description: 'Plan your future goals and growth'
  }];
  const ActiveComponent = sections.find(section => section.id === activeSection)?.component;
  return <>
      <Helmet>
        <title>E-Learning Portfolio - Your Learning Journey</title>
        <meta name="description" content="A comprehensive e-portfolio showcasing your learning journey, coursework, and professional development in e-learning." />
        <meta property="og:title" content="E-Learning Portfolio - Your Learning Journey" />
        <meta property="og:description" content="A comprehensive e-portfolio showcasing your learning journey, coursework, and professional development in e-learning." />
      </Helmet>

      <div className="min-h-screen" style={{
      backgroundColor: 'var(--background-color)'
    }}>
        {/* Header */}
        <header className="gradient-bg shadow-lg sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <motion.div initial={{
              opacity: 0,
              x: -20
            }} animate={{
              opacity: 1,
              x: 0
            }} className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">B243682B Wayne J Mucheka - E-Portfolio</h1>
                  <p className="text-sm text-white/80">Learning Journey</p>
                </div>
              </motion.div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-1">
                {sections.map(section => <Button key={section.id} variant={activeSection === section.id ? "secondary" : "ghost"} onClick={() => setActiveSection(section.id)} className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${activeSection === section.id ? 'bg-white text-gray-900 shadow-md' : 'text-white hover:bg-white/10'}`}>
                    <section.icon className="h-4 w-4" />
                    <span className="font-medium">{section.title}</span>
                  </Button>)}
              </nav>

              {/* Mobile Menu Button */}
              <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/10" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMobileMenuOpen && <motion.div initial={{
            opacity: 0,
            height: 0
          }} animate={{
            opacity: 1,
            height: 'auto'
          }} exit={{
            opacity: 0,
            height: 0
          }} className="md:hidden bg-white/10 backdrop-blur-sm border-t border-white/20">
                <div className="px-4 py-2 space-y-1">
                  {sections.map(section => <Button key={section.id} variant="ghost" onClick={() => {
                setActiveSection(section.id);
                setIsMobileMenuOpen(false);
              }} className={`w-full justify-start space-x-2 ${activeSection === section.id ? 'bg-white/20 text-white' : 'text-white hover:bg-white/10'}`}>
                      <section.icon className="h-4 w-4" />
                      <span>{section.title}</span>
                    </Button>)}
                </div>
              </motion.div>}
          </AnimatePresence>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AnimatePresence mode="wait">
            <motion.div key={activeSection} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} exit={{
            opacity: 0,
            y: -20
          }} transition={{
            duration: 0.3
          }}>
              {ActiveComponent && <ActiveComponent />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="mt-16 border-t" style={{
        borderColor: 'var(--border-color)'
      }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="text-center md:text-left mb-4 md:mb-0">
                <p className="text-lg font-semibold" style={{
                color: 'var(--primary-color)'
              }}>B243682B Wayne J Mucheka - E-Portfolio</p>
                <p className="text-sm text-gray-600">
                  Documenting my journey in professional development and e-learning
                </p>
              </div>
              
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon" className="text-gray-600 hover:text-gray-900" style={{
                color: 'var(--primary-color)'
              }}>
                  <Mail className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-600 hover:text-gray-900" style={{
                color: 'var(--primary-color)'
              }}>
                  <Github className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-600 hover:text-gray-900" style={{
                color: 'var(--primary-color)'
              }}>
                  <Linkedin className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t" style={{
            borderColor: 'var(--border-color)'
          }}>
              <p className="text-center text-sm text-gray-500">© 2025 B243682B - E-Portfolio. Built with passion for continuous learning and growth. </p>
            </div>
          </div>
        </footer>

        <Toaster />
      </div>
    </>;
}
export default App;