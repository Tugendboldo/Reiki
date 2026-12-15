import React, { useState } from 'react';
import { Heart, Sparkles, Star, Users, Award, X, ChevronDown, GraduationCap } from 'lucide-react';
import { Language } from '../types/translations';
import { translations } from '../data/translations';

interface ServicePageProps {
  onBack: () => void;
  currentLanguage: Language;
}

export const BioenergetischeMassage: React.FC<ServicePageProps> = ({ onBack, currentLanguage }) => {
  const t = translations[currentLanguage].serviceDetails.bioenergetischeMassage;
  const common = translations[currentLanguage].common;
  const [showPricesModal, setShowPricesModal] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <button
          onClick={onBack}
          className="mb-8 text-purple-600 hover:text-purple-700 font-medium"
        >
          {common.backToServices}
        </button>

        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{t.title}</h1>
              <p className="text-purple-600 font-medium">{t.subtitle}</p>
            </div>
          </div>

          <div className="mb-8 flex justify-center">
            <img
              src="/11.png"
              alt={t.title}
              className="max-w-md w-full h-auto rounded-2xl"
            />
          </div>

          <div className="mb-8">
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed text-lg">
                {t.intro1}
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                {t.intro2}
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                {t.intro3}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.howItWorks}</h2>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6">
              <p className="text-gray-700 leading-relaxed mb-4">
                {t.howItWorksIntro}
              </p>
              <ul className="space-y-3 text-gray-700">
                {t.benefitsList.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="text-purple-600 font-bold text-lg">•</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4 italic">
                {t.benefitsClosing}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.usefulFor}</h2>
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6">
              <p className="text-gray-700 leading-relaxed mb-4">
                {t.usefulForIntro}
              </p>
              <ul className="space-y-3 text-gray-700 mb-4">
                {t.usefulForList.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="text-pink-600 font-bold text-lg">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-700 leading-relaxed italic">
                {t.usefulForClosing}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.approach}</h2>
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-200">
              <p className="text-gray-800 leading-relaxed mb-4">
                {t.approachText1}
              </p>
              <p className="text-gray-800 leading-relaxed">
                {t.approachText2}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <Sparkles className="w-6 h-6" />
                <h3 className="text-2xl font-bold">{t.invitation}</h3>
              </div>
              <p className="text-white leading-relaxed text-lg mb-6">
                {t.invitationText}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  {t.bookButton}
                </button>
                <button
                  onClick={() => setShowPricesModal(true)}
                  className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  {t.pricesButton}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showPricesModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setShowPricesModal(false)}>
          <div className="bg-white rounded-3xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900">{t.pricesModal.title}</h2>
              <button
                onClick={() => setShowPricesModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-purple-600 mb-2">{t.pricesModal.individualSessions}</h3>
              <p className="text-gray-600 mb-4">{t.pricesModal.individualSessionsSubtitle}</p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-purple-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">{t.pricesModal.session}</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">{t.pricesModal.duration}</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">{t.pricesModal.price}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.pricesModal.individualPrices.map((item, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-purple-50 transition-colors">
                        <td className="py-3 px-4 text-gray-800">{item.name}</td>
                        <td className="py-3 px-4 text-gray-800">{item.duration}</td>
                        <td className="py-3 px-4 text-gray-800 font-semibold">{item.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-pink-600 mb-2">{t.pricesModal.combinedSessions}</h3>
              <p className="text-gray-600 mb-4">{t.pricesModal.combinedSessionsSubtitle}</p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-pink-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">{t.pricesModal.combinedSession}</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">{t.pricesModal.duration}</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">{t.pricesModal.price}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.pricesModal.combinedPrices.map((item, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-pink-50 transition-colors">
                        <td className="py-3 px-4 text-gray-800">{item.name}</td>
                        <td className="py-3 px-4 text-gray-800">{item.duration}</td>
                        <td className="py-3 px-4 text-gray-800 font-semibold">{item.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
              <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <span className="mr-2">ℹ️</span>
                {t.pricesModal.importantNote}
              </h4>
              <p className="text-gray-700 leading-relaxed mb-2">{t.pricesModal.note1}</p>
              <p className="text-gray-700 leading-relaxed">{t.pricesModal.note2}</p>
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => setShowPricesModal(false)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {t.pricesModal.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const Reiki: React.FC<ServicePageProps> = ({ onBack, currentLanguage }) => {
  const t = translations[currentLanguage].serviceDetails.reiki;
  const common = translations[currentLanguage].common;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <button 
          onClick={onBack}
          className="mb-8 text-purple-600 hover:text-purple-700 font-medium"
        >
          {common.backToServices}
        </button>
        
        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{t.title}</h1>
              <p className="text-purple-600 font-medium">{t.subtitle}</p>
            </div>
          </div>

          <div className="mb-8 flex justify-center">
            <img
              src="/8.png"
              alt="Reiki Session"
              className="max-w-md w-full h-auto rounded-2xl"
            />
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.whatIsReiki}</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              {t.description1}
            </p>
            <p className="text-gray-600 leading-relaxed">
              {t.description2}
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">{t.sessionTitle}</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🕊</span>
                <span className="text-gray-700 font-medium">{t.sessionDuration}</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🌿</span>
                <span className="text-gray-700 font-medium">{t.sessionContact}</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🎶</span>
                <span className="text-gray-700 font-medium">{t.sessionMusic}</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🌸</span>
                <span className="text-gray-700 font-medium">{t.sessionAroma}</span>
              </div>
            </div>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              {t.sessionButton}
            </button>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.reikiPrinciples}</h2>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6">
              <div className="space-y-4">
                <p className="text-gray-700 font-medium">{t.principlesIntro}</p>
                <ul className="space-y-3 text-gray-600">
                  {t.principles.map((principle, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <span className="text-purple-600 font-bold">•</span>
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-purple-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t.directTreatment}</h3>
              <p className="text-gray-600 mb-4">
                {t.directTreatmentDesc}
              </p>
              <p className="text-gray-600">
                {t.directTreatmentBenefits}
              </p>
            </div>
            
            <div className="bg-pink-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t.distanceTreatment}</h3>
              <p className="text-gray-600 mb-4">
                {t.distanceTreatmentDesc}
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                {t.distanceTreatmentBenefits.map((benefit, index) => (
                  <li key={index}>• {benefit}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-8 border border-purple-200/50">
            <h3 className="text-xl font-bold mb-2 text-gray-900">{t.reikiEffects}</h3>
            {t.reikiEffectsIntro && <p className="mb-4 text-sm text-gray-700">{t.reikiEffectsIntro}</p>}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <ul className="text-sm space-y-1 text-gray-700">
                  {t.physicalBenefits.map((benefit, index) => (
                    <li key={index}>• {benefit}</li>
                  ))}
                </ul>
              </div>
              <div>
                <ul className="text-sm space-y-1 text-gray-700">
                  {t.emotionalBenefits.map((benefit, index) => (
                    <li key={index}>• {benefit}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 border-2 border-purple-200 text-center">
              <p className="text-gray-800 leading-relaxed text-lg">
                {t.sessionClosing}
              </p>
            </div>
          </div>

          {t.medicalDisclaimer && (
            <div className="bg-amber-50 border-l-4 border-amber-500 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t.medicalDisclaimer}</h3>
              <div className="space-y-3 text-gray-700">
                {t.medicalDisclaimerText.map((text, index) => (
                  <p key={index} className="leading-relaxed">{text}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const Kristalltherapie: React.FC<ServicePageProps> = ({ onBack, currentLanguage }) => {
  const t = translations[currentLanguage].serviceDetails.kristalltherapie;
  const common = translations[currentLanguage].common;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <button
          onClick={onBack}
          className="mb-8 text-orange-600 hover:text-orange-700 font-medium"
        >
          {common.backToServices}
        </button>

        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{t.title}</h1>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-gray-700 leading-relaxed text-lg">{t.intro}</p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.agendaTitle}</h2>
            <ul className="space-y-3 text-gray-700">
              {t.agendaItems.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.whoForTitle}</h2>
            <ul className="space-y-3 text-gray-700">
              {t.whoForItems.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-orange-600 font-bold mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.detailsTitle}</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {t.details.map((detail, index) => (
                <div key={index} className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                  <p className="text-sm font-semibold text-orange-700 mb-1">{detail.label}</p>
                  <p className="text-gray-700">{detail.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-block bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-center"
            >
              {t.ctaButton}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Fortbildungskurse: React.FC<ServicePageProps> = ({ onBack, currentLanguage }) => {
  const t = translations[currentLanguage].serviceDetails.fortbildungskurse;
  const common = translations[currentLanguage].common;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <button
          onClick={onBack}
          className="mb-8 text-purple-600 hover:text-purple-700 font-medium"
        >
          {common.backToServices}
        </button>

        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{t.title}</h1>
              <p className="text-purple-600 font-medium">{t.subtitle}</p>
            </div>
          </div>

          <div className="mb-8">
            <div className="bg-gradient-to-br from-cyan-50 via-purple-50/30 to-pink-50/40 rounded-2xl p-6 border border-purple-100">
              <p className="text-gray-700 leading-relaxed mb-4">
                {t.mainDescription}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {t.description2}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border border-purple-200/50">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-600" />
                {t.certificationTitle}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {t.certificationText}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-600" />
              {t.approachTitle}
            </h2>
            <div className="bg-purple-50 rounded-2xl p-6">
              <p className="text-gray-700 leading-relaxed mb-4">
                {t.approachIntro}
              </p>
              <h4 className="font-semibold text-gray-900 mb-3">{t.approachIncludes}</h4>
              <ul className="space-y-2 text-gray-700 mb-4">
                {t.approachList.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-700 leading-relaxed italic border-l-4 border-purple-300 pl-4">
                {t.approachClosing}
              </p>
            </div>
          </div>

          <div className="mb-8 flex justify-center">
            <img
              src="/photo_2026-01-14_18-27-26.jpg"
              alt="Reiki Ausbildung"
              className="max-w-md w-full h-auto rounded-2xl"
            />
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-pink-600" />
              {t.formatsTitle}
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              {t.formatsIntro}
            </p>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-pink-50 rounded-2xl p-6 border border-pink-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-pink-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{t.inPersonTitle}</h3>
                </div>
                <p className="text-gray-700">{t.inPersonDesc}</p>
              </div>
              <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{t.onlineTitle}</h3>
                </div>
                <p className="text-gray-700">{t.onlineDesc}</p>
              </div>
            </div>
            <div className="bg-white border border-purple-200 rounded-xl p-6">
              <p className="text-gray-700 leading-relaxed mb-3 italic">
                {t.initiationNote}
              </p>
              <h4 className="font-semibold text-gray-900 mb-3">{t.formatsInclude}</h4>
              <ul className="space-y-2 text-gray-700">
                {t.formatsIncludeList.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Star className="w-6 h-6 text-purple-600" />
              {t.levelsTitle}
            </h2>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-green-600">I</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{t.grade1.title}</h3>
                    <p className="text-green-600 font-medium">{t.grade1.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {t.grade1.description}
                </p>
                <h4 className="font-semibold text-gray-900 mb-3">{t.grade1.learnTitle}</h4>
                <ul className="space-y-2 text-gray-700 mb-4">
                  {t.grade1.learnList.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-green-600 font-bold mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-gray-600 italic">{t.grade1.availability}</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-600">II</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{t.grade2.title}</h3>
                    <p className="text-blue-600 font-medium">{t.grade2.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {t.grade2.description}
                </p>
                <h4 className="font-semibold text-gray-900 mb-3">{t.grade2.contentsTitle}</h4>
                <ul className="space-y-2 text-gray-700 mb-4">
                  {t.grade2.contentsList.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-gray-600 italic">{t.grade2.availability}</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-6 border border-purple-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-purple-600">III</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{t.grade3.title}</h3>
                    <p className="text-purple-600 font-medium">{t.grade3.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {t.grade3.description}
                </p>
                <h4 className="font-semibold text-gray-900 mb-3">{t.grade3.supportsTitle}</h4>
                <ul className="space-y-2 text-gray-700 mb-4">
                  {t.grade3.supportsList.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-gray-600 italic">{t.grade3.availability}</p>
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-6 border-2 border-amber-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <Star className="w-7 h-7 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{t.mastery.title}</h3>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {t.mastery.description}
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {t.mastery.permission}
                </p>
                <p className="text-sm text-gray-600 italic">{t.mastery.format}</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border border-purple-200/50">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-purple-600" />
                {t.suitableForTitle}
              </h3>
              <p className="text-gray-700 mb-3">{t.suitableForIntro}</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                {t.suitableForList.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-700 italic">{t.suitableForNote}</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 border-2 border-pink-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-pink-600" />
              {t.invitationTitle}
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              {t.invitationText}
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              {t.invitationContact}
            </p>
            <p className="text-purple-700 font-medium text-lg">
              {t.invitationClosing}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const PAYMENT_URL = ''; // EDITABLE: enlace de pago por encuentro (Stripe o PayPal)
const BOOKING_CAL_URL = ''; // EDITABLE: enlace de Cal.com o Calendly para sesiones individuales
const PRIVACY_URL = ''; // EDITABLE: enlace a la Datenschutzerklärung

export const MakrameeWorkshops: React.FC<ServicePageProps> = ({ onBack, currentLanguage }) => {
  const t = translations[currentLanguage].serviceDetails.makrameeWorkshops;
  const common = translations[currentLanguage].common;
  const [openHow, setOpenHow] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [bookingEvent, setBookingEvent] = useState('');
  const [bookingSent, setBookingSent] = useState(false);
  const [waitlistSent, setWaitlistSent] = useState(false);

  const labels = currentLanguage === 'es'
    ? { time: 'Hora', format: 'Formato', language: 'Idioma', duration: 'Duración', price: 'Precio', spots: 'Cupos' }
    : { time: 'Uhrzeit', format: 'Format', language: 'Sprache', duration: 'Dauer', price: 'Preis', spots: 'Plätze' };

  const pathPhotos = ['/10_(3).png', '/11_(3).png', '/10.png'];
  const statusStyles: Record<string, string> = {
    available: 'bg-[#E6F0ED] text-[#1B6B5A]',
    few: 'bg-[#F5E6E8] text-[#A65A64]',
    soldout: 'bg-gray-200 text-gray-600'
  };

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const goToContact = () => {
    onBack();
    setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-purple-50 to-pink-50">
      <div className="max-w-5xl mx-auto px-4 pt-6">
        <button onClick={onBack} className="text-purple-600 hover:text-purple-700 font-medium">
          {common.backToWorkshops}
        </button>
      </div>

      {/* 1 · Portada */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/photo_2026-08-14_17-52-21.jpg" alt="Workshops" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(18,68,57,0.8)] to-[rgba(18,68,57,0.85)]"></div>
        </div>
        <div className="relative max-w-3xl mx-auto px-4 pt-16 pb-16 md:pt-24 md:pb-24 text-center">
          <div className="inline-block bg-[#F5F2EB]/90 text-[#145346] px-4 py-1.5 rounded-full text-[11px] tracking-widest uppercase mb-6">
            {t.hero.badge}
          </div>
          <h1 className="font-serif text-[34px] md:text-[48px] font-medium text-[#FDFBF7] leading-[1.15] mb-6">
            {t.hero.title.split('. ').map((line, i, arr) => (
              <span key={i} className="block">{line}{i < arr.length - 1 ? '.' : ''}</span>
            ))}
          </h1>
          <p className="text-[17px] leading-[1.6] text-white/90 max-w-xl mx-auto mb-8">
            {t.hero.text}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => scrollTo('eventos')}
              className="px-6 py-3 bg-[#1B6B5A] hover:bg-[#145346] text-white text-[15px] font-medium rounded-lg transition-colors"
            >
              {t.hero.ctaEvents}
            </button>
            <button
              onClick={() => scrollTo('lista-espera')}
              className="px-6 py-3 bg-[rgba(20,40,35,0.65)] border border-[rgba(255,255,255,0.7)] hover:bg-[rgba(20,40,35,0.85)] text-white text-[15px] font-medium rounded-lg transition-colors"
            >
              {t.hero.ctaWaitlist}
            </button>
          </div>
        </div>
      </section>

      {/* 2 · Tres caminos */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-[24px] md:text-[32px] font-medium text-[#1B6B5A] text-center mb-3">{t.pathsTitle}</h2>
          <p className="text-[14px] text-[#3A4A46] tracking-wide text-center mb-10">{t.hero.smallLine}</p>
          <div className="grid md:grid-cols-3 gap-6">
            {t.paths.map((path, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E6E2D8] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <img src={pathPhotos[index]} alt={path.title} className="w-full h-44 object-cover" />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-serif text-[20px] text-[#B76E79]">{path.number}</span>
                    <span className="text-[11px] tracking-widest uppercase px-2.5 py-1 rounded-full bg-[#F5E6E8] text-[#A65A64]">{path.modality}</span>
                  </div>
                  <h3 className="font-serif text-xl text-[#1B6B5A] mb-2">{path.title}</h3>
                  <p className="font-serif italic text-[16px] text-[#9E525C] mb-2">{path.phrase}</p>
                  <p className="text-[17px] leading-[1.6] text-[#3A4A46]">{path.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="font-serif italic text-[19px] text-center text-[#3A4A46] leading-[1.6] max-w-2xl mx-auto mt-10">
            {t.pathsClosing}
          </p>
        </div>
      </section>

      {/* 3 · Próximos encuentros y reserva */}
      <section id="eventos" className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-[24px] md:text-[32px] font-medium text-[#1B6B5A] text-center mb-3">{t.eventsTitle}</h2>
          <p className="text-center text-[13px] text-gray-500 italic mb-10">{t.eventsNote}</p>
          <div className="grid md:grid-cols-3 gap-6">
            {t.events.map((event, index) => (
              <div key={index} className="bg-white rounded-2xl border border-[#E6E2D8] shadow-sm p-6 flex flex-col">
                <span className={`self-start text-[11px] tracking-widest uppercase px-3 py-1 rounded-full mb-4 ${statusStyles[event.status]}`}>
                  {event.spots}
                </span>
                <p className="font-serif text-[24px] text-[#1B6B5A] leading-snug mb-4">{event.date}</p>
                <div className="space-y-1.5 text-[15px] text-[#3A4A46] mb-6">
                  <p><span className="font-medium text-[#1E2B28]">{labels.time}:</span> {event.time}</p>
                  <p><span className="font-medium text-[#1E2B28]">{labels.format}:</span> {event.modality}</p>
                  <p><span className="font-medium text-[#1E2B28]">{labels.language}:</span> {event.language}</p>
                  <p><span className="font-medium text-[#1E2B28]">{labels.duration}:</span> {event.duration}</p>
                  <p><span className="font-medium text-[#1E2B28]">{labels.price}:</span> {event.price}</p>
                </div>
                <div className="mt-auto space-y-3">
                  {event.status === 'soldout' ? (
                    <button
                      onClick={() => { setBookingEvent(`${event.date} · ${event.modality}`); setBookingSent(false); scrollTo('reserva'); }}
                      className="w-full px-5 py-2.5 rounded-full text-[14px] font-medium bg-[#F5E6E8] text-[#9E525C] hover:bg-[#B86B75] hover:text-white transition-all duration-300"
                    >
                      {t.notifyButton}
                    </button>
                  ) : (
                    <button
                      onClick={() => { setBookingEvent(`${event.date} · ${event.modality}`); setBookingSent(false); scrollTo('reserva'); }}
                      className="w-full px-5 py-2.5 rounded-full text-[14px] font-medium bg-[#E6F0ED] text-[#1B6B5A] hover:bg-[#1B6B5A] hover:text-white transition-all duration-300"
                    >
                      {t.reserveButton}
                    </button>
                  )}
                  {PAYMENT_URL !== '' && event.status !== 'soldout' && (
                    <div>
                      <a
                        href={PAYMENT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center px-5 py-2.5 rounded-full text-[14px] font-medium border border-[#1B6B5A]/40 text-[#1B6B5A] hover:bg-[#1B6B5A] hover:text-white transition-all duration-300"
                      >
                        {t.paymentButton}
                      </a>
                      <p className="text-[12px] text-gray-500 mt-2">{t.paymentNote}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-gray-500 text-center mt-6">{t.cancelPolicy}</p>

          {/* Formulario de reserva */}
          <div id="reserva" className="bg-white rounded-2xl border border-[#E6E2D8] shadow-sm p-6 md:p-8 mt-10 max-w-2xl mx-auto scroll-mt-20">
            {bookingSent ? (
              <p className="text-center font-serif text-[22px] text-[#1B6B5A] py-8">{t.form.success}</p>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setBookingSent(true); }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-[14px] font-medium text-[#1E2B28] mb-1">{t.form.name}</label>
                  <input type="text" required placeholder={t.form.namePlaceholder} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#1B6B5A] focus:outline-none text-[15px]" />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#1E2B28] mb-1">{t.form.email}</label>
                  <input type="email" required placeholder={t.form.emailPlaceholder} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#1B6B5A] focus:outline-none text-[15px]" />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#1E2B28] mb-1">{t.form.event}</label>
                  <select required value={bookingEvent} onChange={(e) => setBookingEvent(e.target.value)} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#1B6B5A] focus:outline-none text-[15px] bg-white">
                    <option value="" disabled>{t.form.eventPlaceholder}</option>
                    {t.events.filter((event) => event.status !== 'soldout').map((event, index) => (
                      <option key={index} value={`${event.date} · ${event.modality}`}>{event.date} · {event.modality}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#1E2B28] mb-1">{t.form.language}</label>
                  <select className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#1B6B5A] focus:outline-none text-[15px] bg-white">
                    {t.form.languageOptions.map((option, index) => (
                      <option key={index}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#1E2B28] mb-1">{t.form.message}</label>
                  <textarea rows={3} placeholder={t.form.messagePlaceholder} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#1B6B5A] focus:outline-none text-[15px]"></textarea>
                </div>
                <label className="flex items-start gap-2 text-[13px] text-[#3A4A46]">
                  <input type="checkbox" required className="mt-1 accent-[#1B6B5A]" />
                  <span>
                    {t.form.privacy}{' '}
                    {PRIVACY_URL !== '' ? (
                      <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="underline text-[#1B6B5A]">{t.form.privacyLink}</a>
                    ) : (
                      <span className="underline">{t.form.privacyLink}</span>
                    )}
                  </span>
                </label>
                <button type="submit" className="w-full px-6 py-3 bg-[#1B6B5A] hover:bg-[#145346] text-white text-[15px] font-medium rounded-full transition-colors">
                  {t.form.submit}
                </button>
              </form>
            )}
          </div>

          {/* Sesiones individuales */}
          <div className="bg-white rounded-2xl border border-[#E6E2D8] shadow-sm p-6 md:p-8 mt-10">
            <h3 className="font-serif text-[24px] md:text-[32px] font-medium text-[#1B6B5A] mb-3">{t.bookingTitle}</h3>
            <p className="text-[17px] leading-[1.6] text-[#3A4A46] mb-5">{t.bookingIntro}</p>
            {BOOKING_CAL_URL !== '' ? (
              <iframe src={BOOKING_CAL_URL} title="Cal" className="w-full h-[600px] rounded-xl border border-gray-200" />
            ) : (
              <ul className="space-y-2">
                {t.bookingSessions.map((session, index) => (
                  <li key={index} className="flex items-start gap-3 text-[17px] leading-[1.6] text-[#3A4A46]">
                    <span className="text-[#B76E79] font-bold">•</span>
                    <span>{session}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* 4 · Lista de espera */}
      <section id="lista-espera" className="relative overflow-hidden py-16 px-4">
        <div className="absolute inset-0">
          <img src="/photo_2026-08-14_17-52-21.jpg" alt="" aria-hidden="true" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(18,68,57,0.8)] to-[rgba(18,68,57,0.85)]"></div>
        </div>
        <div className="relative max-w-2xl mx-auto">
          <h2 className="font-serif text-[24px] md:text-[32px] font-medium text-[#FDFBF7] text-center mb-4">{t.waitlistTitle}</h2>
          <p className="text-[17px] leading-[1.6] text-white/90 text-center mb-8">{t.waitlistText}</p>
          {waitlistSent ? (
            <p className="text-center font-serif text-[22px] text-[#1B6B5A] py-8">{t.waitlistForm.smallPrint}</p>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setWaitlistSent(true); }}
              className="bg-white rounded-2xl border border-[#E8C5CE]/60 shadow-sm p-6 md:p-8 space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[14px] font-medium text-[#1E2B28] mb-1">{t.waitlistForm.name}</label>
                  <input type="text" required className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#1B6B5A] focus:outline-none text-[15px]" />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#1E2B28] mb-1">{t.waitlistForm.email}</label>
                  <input type="email" required className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#1B6B5A] focus:outline-none text-[15px]" />
                </div>
              </div>
              <div>
                <span className="block text-[14px] font-medium text-[#1E2B28] mb-2">{t.waitlistForm.interests}</span>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {t.waitlistForm.interestOptions.map((option, index) => (
                    <label key={index} className="flex items-center gap-2 text-[14px] text-[#3A4A46]">
                      <input type="checkbox" className="accent-[#1B6B5A]" />
                      {option}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[14px] font-medium text-[#1E2B28] mb-1">{t.waitlistForm.language}</label>
                <select className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#1B6B5A] focus:outline-none text-[15px] bg-white sm:max-w-[200px]">
                  {t.waitlistForm.languageOptions.map((option, index) => (
                    <option key={index}>{option}</option>
                  ))}
                </select>
              </div>
              <label className="flex items-start gap-2 text-[13px] text-[#3A4A46]">
                <input type="checkbox" required className="mt-1 accent-[#1B6B5A]" />
                <span>{t.waitlistForm.privacy}</span>
              </label>
              <button type="submit" className="w-full px-6 py-3 bg-[#1B6B5A] hover:bg-[#145346] text-white text-[15px] font-medium rounded-full transition-colors">
                {t.waitlistForm.submit}
              </button>
              <p className="text-[12px] text-gray-500 text-center">{t.waitlistForm.smallPrint}</p>
            </form>
          )}
        </div>
      </section>

      {/* 5 · Cómo trabajo (acordeón) */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl border border-[#E6E2D8] shadow-sm overflow-hidden">
            <button
              onClick={() => setOpenHow(!openHow)}
              className="w-full flex items-center justify-between px-6 md:px-8 py-5 text-left"
            >
              <span className="font-serif text-[24px] md:text-[32px] font-medium text-[#1B6B5A]">{t.howTitle}</span>
              <ChevronDown className={`w-5 h-5 text-[#1B6B5A] transition-transform duration-300 ${openHow ? 'rotate-180' : ''}`} />
            </button>
            {openHow && (
              <div className="px-6 md:px-8 pb-7 space-y-4">
                {t.howText.map((paragraph, index) => (
                  <p key={index} className="text-[17px] leading-[1.6] text-[#3A4A46]">{paragraph}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6 · Preguntas frecuentes */}
      <section className="pb-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-[24px] md:text-[32px] font-medium text-[#1B6B5A] text-center mb-8">{t.faqTitle}</h2>
          <div className="space-y-3">
            {t.faqItems.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl border border-[#E6E2D8] shadow-sm overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-medium text-[#1E2B28]">{item.question}</span>
                  <ChevronDown className={`w-4 h-4 text-[#1B6B5A] flex-shrink-0 transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <p className="px-6 pb-5 text-[17px] leading-[1.6] text-[#3A4A46]">{item.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre */}
      <section className="pb-20 px-4">
        <div className="text-center">
          <button
            onClick={goToContact}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-[15px] font-medium bg-[#1B6B5A] hover:bg-[#145346] text-white transition-colors duration-300"
          >
            {t.closingButton} <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      {/* Botón flotante (solo móvil) */}
      <button
        onClick={() => scrollTo('eventos')}
        className="fixed bottom-5 inset-x-4 z-40 md:hidden px-6 py-3.5 bg-[#1B6B5A] hover:bg-[#145346] text-white text-[15px] font-medium rounded-full shadow-lg transition-colors"
      >
        {t.floatingButton}
      </button>
    </div>
  );
};