import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Heart, Menu, X, User, Compass, Award, BookOpen, Shield, Quote, Leaf, Circle, Sparkles, Hand, Moon } from 'lucide-react';
import { BioenergetischeMassage, Reiki, Kristalltherapie, Fortbildungskurse, MakrameeWorkshops } from './components/ServicePages';
import { LanguageSelector } from './components/LanguageSelector';
import { LeafletMap } from './components/LeafletMap';
import { useLanguage } from './hooks/useLanguage';
import { translations } from './data/translations';

type CurrentPage = 'home' | 'bioenergetische-massage' | 'reiki' | 'kristalltherapie' | 'fortbildungskurse' | 'makramee-workshops';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<CurrentPage>('home');
  const { currentLanguage, changeLanguage } = useLanguage();
  
  const t = translations[currentLanguage];
  const isDe = currentLanguage === 'de';
  const serviceKeys: ('fortbildungskurse' | 'reiki' | 'kristalltherapie' | 'bioenergetische-massage')[] = ['fortbildungskurse', 'reiki', 'kristalltherapie', 'bioenergetische-massage'];

  const handleServiceClick = (page: CurrentPage) => {
    setCurrentPage(page);
    // Scroll to top when entering a service page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWorkshopsAt = (sectionId: string) => {
    setCurrentPage('makramee-workshops');
    setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }), 200);
  };

  const handleBackToHome = (targetSection: string = 'about') => {
    setCurrentPage('home');
    setTimeout(() => {
      const section = document.getElementById(targetSection);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Scroll to top when component mounts or page changes
  useEffect(() => {
    if (currentPage !== 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPage]);

  // Render service pages
  if (currentPage === 'bioenergetische-massage') {
    return <BioenergetischeMassage onBack={() => handleBackToHome('features')} currentLanguage={currentLanguage} />;
  }
  if (currentPage === 'reiki') {
    return <Reiki onBack={() => handleBackToHome('features')} currentLanguage={currentLanguage} />;
  }
  if (currentPage === 'kristalltherapie') {
    return <Kristalltherapie onBack={() => handleBackToHome('features')} currentLanguage={currentLanguage} />;
  }
  if (currentPage === 'fortbildungskurse') {
    return <Fortbildungskurse onBack={() => handleBackToHome('features')} currentLanguage={currentLanguage} />;
  }
  if (currentPage === 'makramee-workshops') {
    return <MakrameeWorkshops onBack={() => handleBackToHome('workshops')} currentLanguage={currentLanguage} />;
  }

  return (
    <div className="font-serif min-h-screen text-stone-800 bg-stone-50">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur border-b border-stone-200">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-5 h-16">
          <button onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center gap-3">
            <img 
              src="/photo_2025-11-26_18-12-23.jpg" 
              alt="Erika Natural Healing Logo" 
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="hidden sm:block text-sm font-medium tracking-wide text-stone-700">
              Erika Natural Healing
            </span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm text-stone-600 hover:text-teal-700 transition-colors">{t.nav.home}</a>
            <a href="#about" className="text-sm text-stone-600 hover:text-teal-700 transition-colors">{t.nav.about}</a>
            <a href="#approach" className="text-sm text-stone-600 hover:text-teal-700 transition-colors">{t.nav.approach}</a>
            <a href="#features" className="text-sm text-stone-600 hover:text-teal-700 transition-colors">{t.nav.services}</a>
            <a href="#contact" className="text-sm text-stone-600 hover:text-teal-700 transition-colors">{t.nav.contact}</a>
            <LanguageSelector
              currentLanguage={currentLanguage}
              onLanguageChange={changeLanguage}
            />
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-stone-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-200 pb-4">
            <a href="#home" className="block w-full text-left px-6 py-3 text-sm text-stone-600 hover:bg-stone-50">{t.nav.home}</a>
            <a href="#about" className="block w-full text-left px-6 py-3 text-sm text-stone-600 hover:bg-stone-50">{t.nav.about}</a>
            <a href="#approach" className="block w-full text-left px-6 py-3 text-sm text-stone-600 hover:bg-stone-50">{t.nav.approach}</a>
            <a href="#features" className="block w-full text-left px-6 py-3 text-sm text-stone-600 hover:bg-stone-50">{t.nav.services}</a>
            <a href="#contact" className="block w-full text-left px-6 py-3 text-sm text-stone-600 hover:bg-stone-50">{t.nav.contact}</a>
            <div className="px-6 pt-3">
              <LanguageSelector
                currentLanguage={currentLanguage}
                onLanguageChange={changeLanguage}
              />
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] flex items-center px-6 sm:px-10 lg:px-16 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/photo_2025-11-26_14-50-57.jpg" 
            alt="Peaceful mountain lake surrounded by nature" 
            className="w-full h-full object-cover"
          />
        {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(15,32,28,0.55)] to-[rgba(15,32,28,0.35)]"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 w-full py-20">
          <div className="text-left max-w-[700px]">
            <div className="w-10 h-px bg-[#D99B9B] mb-6" aria-hidden="true"></div>
            <div className="relative z-10 text-[11px] sm:text-[12px] tracking-widest uppercase text-[#F5F2EB] mb-5">
              {t.hero.badge}
            </div>
            <h1 className="relative z-10 font-serif text-[32px] md:text-[52px] font-medium text-[#FDFBF7] leading-[1.15] mb-5 drop-shadow-sm whitespace-pre-line">
              {t.hero.title}
            </h1>
            <p className="relative z-10 text-[16px] sm:text-[18px] text-[#F0EDE6] mb-8 leading-[1.6] font-light max-w-[65ch]">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-start">
              <button
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="relative z-10 px-6 py-3 bg-[#1B6B5A] hover:bg-[#145346] text-white text-[15px] font-medium rounded-lg tracking-wide transition-colors"
              >
                {t.hero.bookAppointment}
              </button>
              <button
                onClick={() => handleServiceClick('fortbildungskurse')}
                className="relative z-10 px-6 py-3 bg-[rgba(20,40,35,0.65)] border border-[rgba(255,255,255,0.7)] hover:bg-[rgba(20,40,35,0.85)] text-white text-[15px] font-medium rounded-lg tracking-wide transition-colors"
              >
                {t.hero.discoverServices}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Tagline */}
      <section className="py-20 px-6 sm:px-10 lg:px-16 bg-[#F9F7F2]">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-10 h-px bg-[#D99B9B] mx-auto mb-10" aria-hidden="true"></div>
          <div className="space-y-2 mb-10">
            {t.manifesto.lines.map((line, index) => (
              <p key={index} className="font-serif text-[26px] sm:text-[30px] text-[#1B6B5A] leading-snug">{line}</p>
            ))}
          </div>
          <p className="font-serif text-[20px] sm:text-[24px] text-[#1B6B5A] leading-[1.6] mb-6">
            {t.manifesto.paragraphs[0]}
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 mt-12">
          {t.manifesto.cards.map((card, index) => {
            const icons = [Leaf, Circle, Compass];
            const Icon = icons[index % icons.length];
            const isRose = index % 2 === 1;
            return (
              <div key={index} className="bg-[#FCFBF9] border border-[#E6E2D8] rounded-2xl p-8 text-left hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-5 ${isRose ? 'bg-[#E8C5CE]/60' : 'bg-[#1B6B5A]/10'}`}>
                  <Icon className={`w-5 h-5 ${isRose ? 'text-[#B76E79]' : 'text-[#1B6B5A]'}`} />
                </div>
                <h3 className="font-serif text-xl text-[#1E2B28] mb-3">{card.title}</h3>
                <div className="space-y-3">
                  {card.text.split('\n\n').map((paragraph, i) => (
                    <p key={i} className="text-[14px] sm:text-[15px] text-[#3A4A46] leading-[1.75]">{paragraph}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="max-w-2xl mx-auto text-center mt-14">
          <p className="text-[15px] text-[#3A4A46] leading-[1.7] mb-6">
            {t.manifesto.cta.question}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 bg-[#1B6B5A]/10 hover:bg-[#1B6B5A]/20 text-[#1B6B5A] text-[14px] font-medium rounded-lg tracking-wide transition-colors"
            >
              {t.manifesto.cta.sessions} <span aria-hidden="true">→</span>
            </button>
            <button
              onClick={() => handleServiceClick('makramee-workshops')}
              className="px-6 py-3 border border-[#D99B9B]/60 hover:bg-[#E8C5CE]/30 text-[#B76E79] text-[14px] font-medium rounded-lg tracking-wide transition-colors"
            >
              {t.manifesto.cta.workshops} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="pt-4 pb-16 px-4 sm:px-6 lg:px-8 bg-[#F9F7F2]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {t.servicesGrid.items.map((item, index) => {
              const isGreen = index % 2 === 0;
              const cardIcons = [Sparkles, Hand, Moon, Leaf];
              const Icon = cardIcons[index];
              return (
              <div
                key={index}
                onClick={() => handleServiceClick(serviceKeys[index])}
                className="relative overflow-hidden text-left p-8 bg-[#FCFBF9] border border-[#E6E2D8] rounded-2xl shadow-sm hover:shadow-[0_16px_36px_-16px_rgba(27,107,90,0.3)] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-4 -right-3 font-serif text-[110px] leading-none text-[#1B6B5A] opacity-[0.05]"
                >
                  霊気
                </span>
                <div className="relative">
                  <span className={`inline-block text-[11px] tracking-widest uppercase px-3 py-1 rounded-full mb-4 ${isGreen ? 'text-[#1B6B5A] bg-[#E6F0ED]' : 'text-[#A65A64] bg-[#F5E6E8]'}`}>
                    {item.modality}
                  </span>
                  <div className="flex items-center gap-2.5 mb-4">
                    <Icon className={`w-5 h-5 flex-shrink-0 ${isGreen ? 'text-[#1B6B5A]' : 'text-[#B86B75]'}`} strokeWidth={1.5} />
                    <h3 className="font-serif text-2xl text-[#1B6B5A]">{item.title}</h3>
                  </div>
                  <p className={`font-serif italic text-[16px] mb-4 ${isGreen ? 'text-[#1B6B5A]' : 'text-[#9E525C]'}`}>
                    {item.keyPhrases.join(' ')}
                  </p>
                  <p className="text-[14px] sm:text-[15px] text-[#2C3A36] leading-[1.7] mb-3">{item.paragraph1}</p>
                  <p className="text-[14px] sm:text-[15px] text-[#3A4A46] leading-[1.7]">{item.paragraph2}</p>
                </div>
                <span
                  className={`relative inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full text-[14px] font-medium transition-all duration-300 group mt-6 ${isGreen ? 'bg-[#E6F0ED] text-[#1B6B5A] hover:bg-[#1B6B5A] hover:text-white' : 'bg-[#F5E6E8] text-[#9E525C] hover:bg-[#B86B75] hover:text-white'}`}
                >
                  {item.link} <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
              );
            })}
          </div>

          <p className="font-serif italic text-[19px] text-center text-[#3A4A46] leading-[1.7] max-w-2xl mx-auto mt-14">
            {t.servicesGrid.closing}
          </p>
        </div>
      </section>

      {/* Workshop Banner */}
      <section id="workshops" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-50 via-cyan-50 to-purple-50/40">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl shadow-xl group cursor-pointer"
            onClick={() => handleServiceClick('makramee-workshops')}
          >
            <div className="absolute inset-0 z-0">
              <img
                src="/photo_2026-08-14_17-52-21.jpg"
                alt="Workshops"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[rgba(18,68,57,0.85)] to-[rgba(18,68,57,0.85)]"></div>
            </div>

            <div className="relative z-10 p-8 md:p-12 lg:p-16">
              <div className="inline-block bg-[#F5F2EB]/90 text-[#145346] px-4 py-1.5 rounded-full text-[11px] tracking-widest uppercase mb-6">
                {t.serviceDetails.makrameeWorkshops.hero.badge}
              </div>
              <h2 className="font-serif text-[30px] md:text-[34px] lg:text-[40px] font-medium text-[#FDFBF7] mb-6 leading-tight">
                {t.serviceDetails.makrameeWorkshops.hero.title}
              </h2>
              <p className="text-[16px] sm:text-[17px] text-white/90 mb-4 leading-[1.6] max-w-xl whitespace-pre-line font-light">
                {t.serviceDetails.makrameeWorkshops.hero.text}
              </p>
              <p className="text-[14px] text-white/75 tracking-wide mb-8">
                {t.serviceDetails.makrameeWorkshops.hero.smallLine}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={(e) => { e.stopPropagation(); openWorkshopsAt('eventos'); }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#F5F2EB] hover:bg-white text-[#145346] text-[15px] font-medium rounded-lg transition-colors"
                >
                  {t.serviceDetails.makrameeWorkshops.hero.ctaEvents}
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); openWorkshopsAt('lista-espera'); }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[rgba(20,40,35,0.65)] border border-[rgba(255,255,255,0.7)] hover:bg-[rgba(20,40,35,0.85)] text-white text-[15px] font-medium rounded-lg transition-colors"
                >
                  {t.serviceDetails.makrameeWorkshops.hero.ctaWaitlist}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section id="approach" className="pt-20 pb-4 px-4 sm:px-6 lg:px-8 bg-[#F9F2F4]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-[#E8C5CE]/50 text-[#1B6B5A] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Compass className="w-4 h-4" />
              <span>{t.approach.badge}</span>
            </div>
            <h2 className="font-serif text-[28px] sm:text-[36px] font-medium text-[#1B6B5A] mb-6">
              {t.approach.title}
              <span>{t.approach.titleHighlight}</span>
            </h2>

            <div className="mt-8 mb-12">
              <img
                src="/erika-49 copy.jpg"
                alt="Healing hands with crystal stone"
                className="w-full max-w-2xl mx-auto rounded-2xl shadow-xl"
              />
            </div>
            <div className="my-10 max-w-2xl mx-auto text-center space-y-4">
              <p className="font-serif text-[22px] text-[#1B6B5A]">
                {t.approach.subtitle}
              </p>
              {t.approach.introParagraphs.map((paragraph, index) => (
                <p key={index} className="text-[17px] text-[#1E2B28] leading-[1.75]">
                  {paragraph}
                </p>
              ))}
              <p className="text-[16px] font-semibold text-[#1B6B5A] pt-2">
                {t.approach.introClosing}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8 items-start">
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-[#E8C5CE]/60">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#1B6B5A]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-[#1B6B5A]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1E2B28]">{t.approach.philosophyTitle}</h3>
              </div>
              <div className="space-y-4">
                {t.approach.philosophy.map((paragraph, index) => (
                  <p key={index} className="text-[#3A4A46] leading-[1.75]">{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-[#E8C5CE]/60">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-[#E8C5CE]/60 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-[#B76E79]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1E2B28]">{t.approach.credentialsTitle}</h3>
              </div>
              <div className="space-y-5">
                {t.approach.credentialBlocks.map((block, index) => (
                  <div key={index} className={index > 0 ? 'pt-5 border-t border-[#E8C5CE]/40' : ''}>
                    <h4 className="text-[15px] font-semibold text-[#1B6B5A] mb-1.5">{block.title}</h4>
                    <p className="text-[#3A4A46] leading-[1.75]">{block.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center mb-10">
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-[#E8C5CE]/60 max-w-xl w-full md:w-2/3">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#E8C5CE]/60 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-[#B76E79]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1E2B28]">{t.approach.principlesTitle}</h3>
              </div>
              <div className="space-y-4">
                {t.approach.principles.map((principle, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#E8C5CE]/70 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-sm font-medium text-[#B76E79]">{index + 1}</span>
                    </div>
                    <p className="text-[#3A4A46] leading-[1.75]">
                      <span className="font-semibold text-[#1E2B28]">{principle.title}</span> — {principle.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xl text-[#3A4A46] leading-[1.75] mb-8 max-w-3xl mx-auto">
              {t.approach.vision}
            </p>
            <div className="bg-white/70 rounded-2xl p-8 inline-block border border-[#D99B9B]/40">
              <p className="text-lg text-[#1B6B5A] font-medium italic mb-6">
                "{t.approach.closing}"
              </p>
              <div>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[15px] font-medium bg-[#1B6B5A] hover:bg-[#145346] text-white transition-colors duration-300"
                >
                  {t.approach.ctaButton} <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-[#F9F2F4]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm text-[#B76E79] px-4 py-2 rounded-full text-sm font-medium shadow-sm mb-6">
                  <User className="w-4 h-4" />
                  <span>{t.about.badge}</span>
                </div>

                {/* Mobile - Image between badge and title */}
                <div className="mb-8 lg:hidden">
                  <img
                    src="/photo_2026-01-10_19-32-06.jpg"
                    alt="Peaceful healing moment"
                    className="w-3/4 mx-auto rounded-2xl shadow-lg"
                  />
                </div>

                <h2 className="font-serif text-[28px] sm:text-[36px] font-medium text-[#1B6B5A] mb-8">
                  {t.about.title}
                  <span>{t.about.titleHighlight}</span>
                </h2>
              </div>

              <div className="prose prose-lg max-w-none">
                <p className="text-xl text-[#2C3A36] leading-[1.8] font-light mb-6 first-letter:text-5xl first-letter:font-bold first-letter:text-[#1B6B5A] first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:mt-1">
                  {t.about.description1}
                </p>

                <div className="space-y-5">
                  <p className="text-lg text-[#3A4A46] leading-[1.8] mb-5">
                    {t.about.description2}
                  </p>
                  <p className="text-lg text-[#3A4A46] leading-[1.8] mb-5 font-medium">
                    {t.about.description3}
                  </p>
                  <p className="text-lg text-[#3A4A46] leading-[1.8] mb-5">
                    {t.about.description4}
                  </p>

                  <div className="bg-white/70 backdrop-blur-sm border-l-4 border-[#D99B9B] pl-6 py-4 rounded-r-lg shadow-sm">
                    <p className="text-lg text-[#2C3A36] leading-[1.8] font-medium italic">
                      {t.about.description5}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-[#E8C5CE]/50 to-[#F7EFF1] border border-[#D99B9B]/40 rounded-2xl px-6 pt-6 pb-5 shadow-md mt-2">
                    <p className="text-base md:text-lg text-[#1E2B28] leading-[1.8] font-light italic mb-5">
                      {t.about.closingText}
                    </p>
                    <p className="text-base md:text-lg text-[#1B6B5A] leading-[1.8] font-medium italic">
                      {t.about.closingText2}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-block bg-[#1B6B5A] hover:bg-[#145346] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  {t.about.bookPersonalAppointment}
                </button>
              </div>
            </div>

            {/* Desktop Image - hidden on mobile */}
            <div className="hidden lg:block relative lg:sticky lg:top-24">
              <div className="relative max-w-sm mx-auto">
                <img
                  src="/photo_2026-01-10_19-32-06.jpg"
                  alt="Peaceful healing moment"
                  className="w-full rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Phone className="w-4 h-4" />
              <span>{t.contact.badge}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t.contact.title}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{t.contact.titleHighlight}</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.contact.description}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-white rounded-3xl p-6 shadow-sm mb-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Find Us</h3>
                <LeafletMap 
                  address="Fössestraße 77 L, 30451 Hannover, Germany"
                  className="h-64"
                />
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t.contact.phone}</h3>
                  <p className="text-gray-600 mb-2">{t.contact.phoneDesc}</p>
                  <a href="tel:+491609946957" className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                    +49 177 8970969
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t.contact.location}</h3>
                  <p className="text-gray-600 mb-2">{t.contact.locationDesc}</p>
                  <div className="text-gray-700">
                    {t.contact.address.map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t.contact.hours}</h3>
                  <p className="text-gray-600 mb-2">{t.contact.hoursDesc}</p>
                  <div className="text-gray-700 space-y-1">
                    {t.contact.schedule.map((time, index) => (
                      <p key={index}>{time}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t.contact.bookAppointment}</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.name}</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder={t.contact.namePlaceholder}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.telephone}</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder={t.contact.telephonePlaceholder}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.desiredTreatment}</label>
                  <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                    {t.contact.treatmentOptions.map((option, index) => (
                      <option key={index}>{option}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.message}</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder={t.contact.messagePlaceholder}
                  ></textarea>
                </div>
                
                <button className="w-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white py-4 rounded-full font-semibold hover:from-cyan-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  {t.contact.sendInquiry}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/photo_2025-11-26_18-12-23.jpg" 
                  alt="Erika Natural Healing Logo" 
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-bold">Erika Natural Healing</h3>
                  <p className="text-gray-400 text-sm">{t.nav.brandSubtitle}</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                {t.footer.description}
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">{t.footer.services}</h4>
              <ul className="space-y-2 text-gray-400">
                {t.footer.servicesList.map((service, index) => (
                  <li key={index}>{service}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">{t.footer.contact}</h4>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+49 177 8970969</span>
                </div>
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 mt-1" />
                  <div>
                    {t.contact.address.map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              {t.footer.copyright}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;