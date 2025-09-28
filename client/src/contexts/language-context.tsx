import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "af";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface Translations {
  [key: string]: {
    en: string;
    af: string;
  };
}

const translations: Translations = {
  // Navigation
  "nav.home": { en: "Home", af: "Tuis" },
  "nav.grades": { en: "Grades", af: "Grade" },
  "nav.about": { en: "About", af: "Omtrent" },
  "nav.contact": { en: "Contact", af: "Kontak" },
  "nav.parent-portal": { en: "Parent Portal", af: "Ouer Portaal" },
  
  // Home page
  "home.title": { en: "VIP School Learning Hub", af: "VIP Skool Leer Sentrum" },
  "home.subtitle": { en: "Empowering Grade R-3 students with world-class education", af: "Bemagtiging van Graad R-3 leerders met wêreldklas onderwys" },
  "home.welcome": { en: "Welcome to VIP School", af: "Welkom by VIP Skool" },
  "home.description": { en: "Your gateway to exceptional primary education for young learners", af: "Jou toegangspoort tot uitsonderlike primêre onderwys vir jong leerders" },
  "home.hero.title": { en: "Welcome to Our", af: "Welkom by Ons" },
  "home.hero.titleHighlight": { en: "Learning Adventure!", af: "Leer Avontuur!" },
  "home.hero.description": { en: "Join us on an exciting educational journey designed specifically for Grade R through Grade 3 students. Explore interactive games, engaging activities, and fun learning experiences!", af: "Sluit aan by ons opwindende opvoedkundige reis wat spesiaal ontwerp is vir Graad R tot Graad 3 leerders. Verken interaktiewe speletjies, boeiende aktiwiteite, en pret leer ervarings!" },
  "home.cta.startLearning": { en: "Start Learning Now", af: "Begin Leer Nou" },
  "home.cta.parentPortal": { en: "Parent Portal", af: "Ouer Portaal" },
  "home.illustration.text": { en: "Interactive Learning Illustration", af: "Interaktiewe Leer Illustrasie" },
  "home.grades.title": { en: "Choose Your Grade Level", af: "Kies Jou Graad Vlak" },
  "home.grades.description": { en: "Select your grade to access age-appropriate learning activities, games, and educational content", af: "Kies jou graad om toegang te kry tot ouderdomstoepaslike leer aktiwiteite, speletjies, en opvoedkundige inhoud" },
  "home.subjects.title": { en: "Learning Subjects", af: "Leer Vakke" },
  "home.subjects.description": { en: "Explore our comprehensive curriculum designed to make learning fun and engaging", af: "Verken ons omvattende kurrikulum wat ontwerp is om leer pret en boeiend te maak" },
  "home.subjects.literacy.name": { en: "Literacy", af: "Geletterdheid" },
  "home.subjects.literacy.description": { en: "Reading, Writing & Phonics", af: "Lees, Skryf & Klankleer" },
  "home.subjects.numeracy.name": { en: "Numeracy", af: "Syferkundigheid" },
  "home.subjects.numeracy.description": { en: "Math & Problem Solving", af: "Wiskunde & Probleem Oplossing" },
  "home.subjects.lifeskills.name": { en: "Life Skills", af: "Lewensvaardighede" },
  "home.subjects.lifeskills.description": { en: "Social & Health Education", af: "Sosiale & Gesondheid Opvoeding" },
  "home.subjects.literacy.cta": { en: "Start Reading Adventure", af: "Begin Lees Avontuur" },
  "home.subjects.numeracy.cta": { en: "Explore Math World", af: "Verken Wiskunde Wêreld" },
  "home.subjects.lifeskills.cta": { en: "Discover Life Skills", af: "Ontdek Lewensvaardighede" },
  
  // Grades
  "grade.r": { en: "Grade R", af: "Graad R" },
  "grade.1": { en: "Grade 1", af: "Graad 1" },
  "grade.2": { en: "Grade 2", af: "Graad 2" },
  "grade.3": { en: "Grade 3", af: "Graad 3" },
  "grade.explore": { en: "Explore Grade", af: "Verken Graad" },
  "grade.age": { en: "Age", af: "Ouderdom" },
  "grade.years": { en: "years", af: "jaar" },
  
  // Subjects
  "subject.mathematics": { en: "Mathematics", af: "Wiskunde" },
  "subject.home-language": { en: "Home Language", af: "Huistaal" },
  "subject.first-additional-language": { en: "First Additional Language", af: "Eerste Addisionele Taal" },
  "subject.life-skills": { en: "Life Skills", af: "Lewensvaardighede" },
  "subject.creative-arts": { en: "Creative Arts", af: "Kreatiewe Kunste" },
  "subject.physical-education": { en: "Physical Education", af: "Liggaamlike Opvoeding" },
  
  // Mathematics topics
  "math.numbers": { en: "Numbers", af: "Getalle" },
  "math.counting": { en: "Counting", af: "Tel" },
  "math.addition": { en: "Addition", af: "Optel" },
  "math.subtraction": { en: "Subtraction", af: "Aftrek" },
  "math.shapes": { en: "Shapes", af: "Vorms" },
  "math.patterns": { en: "Patterns", af: "Patrone" },
  "math.measurement": { en: "Measurement", af: "Meting" },
  "math.time": { en: "Time", af: "Tyd" },
  "math.money": { en: "Money", af: "Geld" },
  "math.data": { en: "Data Handling", af: "Data Hantering" },
  "math.geometry": { en: "Geometry", af: "Meetkunde" },
  "math.problem-solving": { en: "Problem Solving", af: "Probleem Oplossing" },
  
  // Math descriptions
  "math.numbers.desc": { en: "Learn number recognition, counting, and number values from 1-100", af: "Leer getalherkenning, tel en getalwaardes van 1-100" },
  "math.addition.desc": { en: "Master addition with concrete objects, pictures, and symbols", af: "Bemeester optel met konkrete voorwerpe, prentjies en simbole" },
  "math.subtraction.desc": { en: "Understand subtraction through take-away and counting back", af: "Verstaan aftrek deur wegneem en terug tel" },
  "math.shapes.desc": { en: "Identify and describe 2D and 3D shapes in the environment", af: "Identifiseer en beskryf 2D en 3D vorms in die omgewing" },
  "math.patterns.desc": { en: "Create and extend patterns with objects, sounds, and movements", af: "Skep en verleng patrone met voorwerpe, klanke en bewegings" },
  "math.measurement.desc": { en: "Compare, order, and measure length, mass, and capacity", af: "Vergelyk, rangskik en meet lengte, massa en kapasiteit" },
  
  // Common words
  "common.learn-more": { en: "Learn More", af: "Leer Meer" },
  "common.start-learning": { en: "Start Learning", af: "Begin Leer" },
  "common.continue": { en: "Continue", af: "Gaan Voort" },
  "common.back": { en: "Back", af: "Terug" },
  "common.next": { en: "Next", af: "Volgende" },
  "common.previous": { en: "Previous", af: "Vorige" },
  "common.loading": { en: "Loading...", af: "Laai..." },
  "common.search": { en: "Search", af: "Soek" },
  "common.filter": { en: "Filter", af: "Filter" },
  "common.select": { en: "Select", af: "Kies" },
  
  // About page
  "about.mission": { en: "Our Mission", af: "Ons Missie" },
  "about.values": { en: "Core Values", af: "Kernwaardes" },
  "about.team": { en: "Our Team", af: "Ons Span" },
  "about.contact": { en: "Contact", af: "Kontak" },
  "about.mission.text": { en: "To provide world-class primary education that empowers young minds", af: "Om wêreldklas primêre onderwys te bied wat jong verstand bemagtig" },
  
  // Language selector
  "language.english": { en: "English", af: "Engels" },
  "language.afrikaans": { en: "Afrikaans", af: "Afrikaans" },
  "language.switch": { en: "Switch Language", af: "Verander Taal" }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  // Load saved language preference
  useEffect(() => {
    const savedLanguage = localStorage.getItem("vip-school-language") as Language;
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "af")) {
      setLanguage(savedLanguage);
    }
  }, []);

  // Save language preference
  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("vip-school-language", lang);
  };

  // Translation function
  const t = (key: string, fallback?: string): string => {
    const translation = translations[key];
    if (translation && translation[language]) {
      return translation[language];
    }
    return fallback || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}