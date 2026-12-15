export type Language = 'de' | 'es';

export interface Translations {
  // Navigation
  nav: {
    home: string;
    about: string;
    approach: string;
    services: string;
    contact: string;
    brandSubtitle: string;
  };
  
  // Hero Section
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    bookAppointment: string;
    discoverServices: string;
  };

  // Manifesto Section
  manifesto: {
    lines: string[];
    paragraphs: string[];
    cards: { title: string; text: string }[];
    cta: { question: string; sessions: string; workshops: string };
  };

  // Services Grid
  servicesGrid: {
    items: { title: string; modality: string; keyPhrases: string[]; paragraph1: string; paragraph2: string; link: string }[];
    closing: string;
  };
  
  // Features
  features: {
    holisticHealing: {
      title: string;
      description: string;
    };
    crystalReiki: {
      title: string;
      description: string;
    };
    personalCare: {
      title: string;
      description: string;
    };
    bioenergeticMassage: {
      title: string;
      description: string;
    };
  };

  // Approach Section
  approach: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    introParagraphs: string[];
    introClosing: string;
    philosophyTitle: string;
    philosophy: string[];
    credentialsTitle: string;
    credentialBlocks: { title: string; text: string }[];
    principlesTitle: string;
    principles: { title: string; text: string }[];
    vision: string;
    closing: string;
    ctaButton: string;
  };

  // About Section
  about: {
    badge: string;
    title: string;
    titleHighlight: string;
    description1: string;
    description2: string;
    description3: string;
    description4: string;
    description5: string;
    closingText: string;
    closingText2: string;
    certifiedTraining: string;
    reikiMasterCert: string;
    experience: string;
    holisticHealing: string;
    bookPersonalAppointment: string;
    certifiedReikiMaster: string;
  };
  
  // Workshop Banner
  workshopBanner: {
    badge: string;
    title: string;
    titleHighlight: string;
    description: string;
    buttonText: string;
  };
  
  // Service Details
  serviceDetails: {
    bioenergetischeMassage: {
      title: string;
      subtitle: string;
      description1: string;
      description2: string;
      treatmentTypes: string;
      fullBodyWithHead: string;
      backAndHead: string;
      frontAndHead: string;
      effectsAndBenefits: string;
      energyFlow: string;
      energyFlowDesc: string;
      relaxation: string;
      relaxationDesc: string;
      regeneration: string;
      regenerationDesc: string;
      suitableFor: string;
      suitableForList: string[];
    };
    reiki: {
      title: string;
      subtitle: string;
      description1: string;
      description2: string;
      treatmentForms: string;
      directReiki: string;
      distanceReiki: string;
      crystalReikiCombo: string;
      reikiPrinciples: string;
      principlesIntro: string;
      principles: string[];
      directTreatment: string;
      directTreatmentDesc: string;
      directTreatmentBenefits: string[];
      distanceTreatment: string;
      distanceTreatmentDesc: string;
      distanceTreatmentBenefits: string[];
      reikiEffects: string;
      physicalLevel: string;
      physicalBenefits: string[];
      emotionalLevel: string;
      emotionalBenefits: string[];
    };
    kristalltherapie: {
      title: string;
      subtitle: string;
      description1: string;
      description2: string;
      popularCrystals: string;
      amethyst: string;
      amethystDesc: string;
      roseQuartz: string;
      roseQuartzDesc: string;
      clearQuartz: string;
      clearQuartzDesc: string;
      treatmentProcess: string;
      consultation: string;
      consultationDesc: string;
      placement: string;
      placementDesc: string;
      reikiStep: string;
      reikiStepDesc: string;
      integration: string;
      integrationDesc: string;
      chakraHealing: string;
      chakraHealingDesc: string;
      chakraList: string[];
      crystalMeditation: string;
      crystalMeditationDesc: string;
      crystalMeditationBenefits: string[];
      applications: string;
      physical: string;
      physicalBenefits: string[];
      emotional: string;
      emotionalBenefits: string[];
      spiritual: string;
      spiritualBenefits: string[];
    };
    fortbildungskurse: {
      title: string;
      subtitle: string;
      description1: string;
      description2: string;
      courseFormats: string;
      weekendIntensive: string;
      individualLessons: string;
      smallGroups: string;
      availableCourses: string;
      reikiGrade1: {
        title: string;
        subtitle: string;
        contents: string;
        contentsList: string[];
        details: string;
        detailsList: string[];
      };
      reikiGrade2: {
        title: string;
        subtitle: string;
        contents: string;
        contentsList: string[];
        requirements: string;
        requirementsList: string[];
      };
      crystalTherapy: {
        title: string;
        subtitle: string;
        contents: string;
        contentsList: string[];
        included: string;
        includedList: string[];
      };
      whyLearnWithMe: string;
      experienceCompetence: string;
      experienceList: string[];
      personalSupport: string;
      supportList: string[];
    };
    makrameeWorkshops: {
      hero: {
        badge: string;
        title: string;
        text: string;
        smallLine: string;
        ctaEvents: string;
        ctaWaitlist: string;
      };
      pathsTitle: string;
      paths: { number: string; title: string; modality: string; phrase: string; text: string }[];
      pathsClosing: string;
      eventsTitle: string;
      eventsNote: string;
      events: { date: string; time: string; modality: string; language: string; duration: string; price: string; spots: string; status: 'available' | 'few' | 'soldout' }[];
      reserveButton: string;
      notifyButton: string;
      paymentButton: string;
      paymentNote: string;
      cancelPolicy: string;
      bookingTitle: string;
      bookingIntro: string;
      bookingCalUrl: string;
      bookingSessions: string[];
      form: { name: string; namePlaceholder: string; email: string; emailPlaceholder: string; event: string; eventPlaceholder: string; language: string; languageOptions: string[]; message: string; messagePlaceholder: string; privacy: string; privacyLink: string; submit: string; success: string };
      waitlistTitle: string;
      waitlistText: string;
      waitlistForm: { name: string; email: string; interests: string; interestOptions: string[]; language: string; languageOptions: string[]; privacy: string; submit: string; smallPrint: string };
      howTitle: string;
      howText: string[];
      faqTitle: string;
      faqItems: { question: string; answer: string }[];
      closingButton: string;
      floatingButton: string;
    };
  };
  
  // Contact Section
  contact: {
    badge: string;
    title: string;
    titleHighlight: string;
    description: string;
    phone: string;
    phoneDesc: string;
    location: string;
    locationDesc: string;
    address: string[];
    hours: string;
    hoursDesc: string;
    schedule: string[];
    bookAppointment: string;
    name: string;
    namePlaceholder: string;
    telephone: string;
    telephonePlaceholder: string;
    desiredTreatment: string;
    treatmentOptions: string[];
    message: string;
    messagePlaceholder: string;
    sendInquiry: string;
  };
  
  // Footer
  footer: {
    description: string;
    services: string;
    servicesList: string[];
    contact: string;
    copyright: string;
  };
  
  // Common
  common: {
    backToServices: string;
    backToWorkshops: string;
  };
}