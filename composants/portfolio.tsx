'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, Code, Rocket, Trophy, User, Briefcase, Send, Sun, Moon, Facebook, Download } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const skills = [
    { name: 'React/Next.js', level: 80 },
    { name: 'TypeScript', level: 65 },
    { name: 'Node.js', level: 55 },
    { name: 'UI/UX Design', level: 80 },
    { name: 'Angular', level: 75 }
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      desc: 'Plateforme complète avec paiement intégré',
      tags: ['Next.js', 'Stripe', 'MongoDB'],
      image: '🛒'
    },
    {
      title: 'Dashboard Analytics',
      desc: 'Tableau de bord avec visualisation de données',
      tags: ['React', 'next.js', 'mongodb', 'tailwindcss', 'antd', 'typescript'],
      image: '📊'
    },
    {
      title: 'Mobile App',
      desc: 'Application mobile cross-platform',
      tags: ['React Native', 'Redux', 'API'],
      image: '📱'
    },
    {
      title: 'Site de gestion de stock/commerciale',
      desc: 'Site de gestion de stock/commercial avec une interface utilisateur moderne et responsive',
      tags: ['React', 'next.js', 'mongodb', 'tailwindcss', 'antd', 'typescript'],
      image: '📊'
    }
  ];

  const experiences = [
    {
      date: '2025 - Présent',
      title: 'Developpeur d\'application web',
      company: 'SSETECHNOLOGIE.',
      desc: 'Développement d\'applications web complexes'
    },
    {
      date: '2021 - 2023',
      title: 'Developpeur de site web dynamique avec PHP et MySQL',
      company: 'Dev-solution',
      desc: 'Création de solutions innovantes'
    },
    {
      date: '2021 - 2022',
      title: 'Frontend Developer',
      company: 'Croi-expertise',
      desc: 'Développement d\'interfaces utilisateur avec wordpress'
    }
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  /* const handleSubmit = () => {
     if (!formData.name || !formData.email || !formData.message) {
       alert('Veuillez remplir tous les champs');
       return;
     }
     alert('Message envoyé avec succès !');
     setFormData({ name: '', email: '', message: '' });
   };*/

  // Dans ta fonction handleSubmit, remplace par :
  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    try {
      await emailjs.send(
        'service_95lgbpj',      // De EmailJS
        'template_oc17v9v',     // De EmailJS
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        'B-kOXNxKqqYXwTxza'       // De EmailJS
      );

      alert('Message envoyé avec succès !');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      alert('Erreur lors de l\'envoi. Réessayez.');
      console.error(error);
    }
  };


  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-blend-screen text-white' : 'bg-indigo-50 text-gray-900'}`}>
      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 transition-colors duration-300 ${darkMode ? 'bg-gray-800/95' : 'bg-white/95'} backdrop-blur-sm shadow-lg`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <img src="/Dev(4).svg" alt="Logo" className="h-10 w-10 object-contain mr-2" />
              <span
                id="acceuil-logo"
                className="text-xl font-bold cursor-pointer"
                onClick={() => scrollToSection('Acceuil')}
              >
                O'solutions
              </span>
            </div>

            {/* Menu desktop */}
            <div className="hidden md:flex space-x-8">
              {['Acceuil', 'A propos', 'projets', 'experience', 'contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-blue-500 transition-colors font-medium ${activeSection === item ? 'text-blue-500' : ''}`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Boutons à droite (dark mode + hamburger mobile) */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 transition-colors"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* Hamburger mobile (visible seulement < md) */}
              <button
                onClick={() => setMobileMenuOpen(v => !v)}
                className="md:hidden p-2 rounded-lg bg-blue-500 hover:bg-blue-600 transition-colors"
                aria-label="Open navigation menu"
              >
                <span className="sr-only">Open menu</span>
                <svg
                  className="h-6 w-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {/* Responsive menu (side drawer or dropdown) */}
      {mobileMenuOpen && (
        <div className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex`}>
          <div
            className={`bg-white dark:bg-gray-800 w-3/4 max-w-xs h-full p-7 pt-20 shadow-lg transition-all`}
          >
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-5 right-7 text-gray-500 hover:text-blue-600"
              aria-label="Fermer le menu"
            >
              <svg
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <nav className="flex flex-col space-y-6 mt-10">
              {['Acceuil', 'A propos', 'projets', 'experience', 'contact'].map(item => (
                <button
                  key={item}
                  onClick={() => {
                    scrollToSection(item);
                    setMobileMenuOpen(false);
                  }}
                  className={`capitalize text-lg font-medium text-left px-2 py-2 rounded transition-colors ${
                    activeSection === item
                      ? 'text-blue-500'
                      : 'text-gray-800 dark:text-gray-100 hover:text-blue-500'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
          {/* Click outside to close */}
          <div
            className="flex-1"
            onClick={() => setMobileMenuOpen(false)}
            tabIndex={-1}
          />
        </div>
      )}
      <section id="Acceuil" className="min-h-screen flex items-center justify-center pt-16 px-4">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="relative inline-block mb-6">
            <motion.div
              className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-6xl mb-6"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            >
              👨‍💻
            </motion.div>
            <motion.span
              className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-3 py-1 rounded-full"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 300 }}
            >
              Actif
            </motion.span>
          </div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            0'Solutions
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl mb-8 text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            Développeur d'application web | Concepteur d'UI/UX | Pationner en résolution de problèmes | Technicien en informatique
          </motion.p>

          <motion.div
            className="flex justify-center flex-wrap gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <motion.button
              whileHover={{ scale: 1.08, translateY: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => window.open('https://www.facebook.com/august', '_blank')}
              className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors cursor-pointer"
            >
              <Facebook size={20} />
              <span>Facebook</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08, translateY: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => window.open('https://www.linkedin.com/in/', '_blank')}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors cursor-pointer"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08, translateY: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => window.open('mailto:bossofficiel106@gmail.com', '_blank')}
              className="flex items-center space-x-2 bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg transition-colors cursor-pointer"
            >
              <Mail size={20} />
              <span>Contact</span>
            </motion.button>
          </motion.div>

          <motion.div
            className="flex justify-center space-x-12 text-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <motion.div whileHover={{ scale: 1.05, y: -4 }} className="cursor-default">
              <div className="text-3xl font-bold text-blue-500">30+</div>
              <div className="text-gray-400">Projets</div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -4 }} className="cursor-default">
              <div className="text-3xl font-bold text-purple-500">5+</div>
              <div className="text-gray-400">Années</div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -4 }} className="cursor-default">
              <div className="text-3xl font-bold text-green-500">10+</div>
              <div className="text-gray-400">Clients</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="A propos" className={`py-20 px-4 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl font-bold mb-12 text-center flex items-center justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <User className="mr-3" size={36} />
            À Propos
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-semibold mb-4">Qui suis-je ?</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Passionné par le développement web depuis plus de 5 ans, je crée des applications
                modernes et performantes. Mon expertise s'étend du frontend au backend, avec une
                attention particulière portée à l'expérience utilisateur.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Angular', 'MongoDB', 'PostgreSQL'].map(tech => (
                  <motion.span
                    key={tech}
                    className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm"
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => window.open('download/cv.pdf', '_blank')}
                className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors"
              >
                <Rocket size={20} />
                <span>Télécharger CV</span>
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-semibold mb-6">Compétences</h3>
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="mb-4"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <div className="flex justify-between mb-2">
                    <span>{skill.name}</span>
                    <span className="text-blue-500">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projets" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl font-bold mb-12 text-center flex items-center justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <Briefcase className="mr-3" size={36} />
            Projets Récents
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-6 hover:shadow-2xl`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <motion.div
                  className="text-6xl mb-4 text-center"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.15 }}
                >
                  {project.image}
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <motion.span
                      key={tag}
                      className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm"
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.open('https://github.com/sofirdaw-collab/O-come.git', '_blank')}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                  >
                    Voir Démo
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                  >
                    <Github size={16} />
                    <span>Code</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={`py-20 px-4 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl font-bold mb-12 text-center flex items-center justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <Trophy className="mr-3" size={36} />
            Expérience
          </motion.h2>

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                className="relative pl-8 border-l-2 border-blue-500"
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <motion.div
                  className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-blue-500"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 250, damping: 15 }}
                />
                <motion.div
                  className={`${darkMode ? 'bg-gray-700' : 'bg-gray-100'} p-6 rounded-lg`}
                  whileHover={{ y: -4, scale: 1.01 }}
                >
                  <div className="text-blue-500 font-semibold mb-2">{exp.date}</div>
                  <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                  <div className="text-purple-400 mb-2">{exp.company}</div>
                  <p className="text-gray-400">{exp.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.h2
            className="text-4xl font-bold mb-12 text-center flex items-center justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <Mail className="mr-3" size={36} />
            Me Contacter
          </motion.h2>

          <motion.div
            className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-8`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4">
              <div>
                <label className="block mb-2 text-sm font-medium">Nom</label>
                <input
                  type="text"
                  className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  placeholder="Votre nom"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">Email</label>
                <input
                  type="email"
                  className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">Message</label>
                <textarea
                  rows={4}
                  className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
                  placeholder="Votre message..."
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleSubmit}
                className="w-full flex items-center justify-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors"
              >
                <Send size={20} />
                <span className="cursor-pointer">Envoyer le Message</span>
              </motion.button>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-700">
              <div className="flex justify-center space-x-6">
                <motion.div whileHover={{ scale: 1.1, y: -2 }}>
                  <Github onClick={() => window.open('https://github.com/bossofficiel106', '_blank')} className="cursor-pointer hover:text-blue-500 transition-colors" size={28} />
                </motion.div>
                <motion.div whileHover={{ scale: 1.1, y: -2 }}>
                  <Linkedin onClick={() => window.open('https://www.linkedin.com/in/', '_blank')} className="cursor-pointer hover:text-blue-500 transition-colors" size={28} />
                </motion.div>
                <motion.div whileHover={{ scale: 1.1, y: -2 }}>
                  <Mail onClick={() => window.open('mailto:bossofficiel106@gmail.com', '_blank')} className="cursor-pointer hover:text-blue-500 transition-colors" size={28} />
                </motion.div>
                <motion.div whileHover={{ scale: 1.1, y: -2 }}>
                  <Phone onClick={() => window.open('tel:+22666193424', '_blank')} className="cursor-pointer hover:text-blue-500 transition-colors" size={28} />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 text-center transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
        <p className="text-gray-400">
          © 2025 O'Solutions tout droit reservé.
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;
