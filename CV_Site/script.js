const translations = {
  fr: {
    "toolbar.theme": "Thème",
    "toolbar.language": "Langue",
    "header.subtitle": "Graphiste • Développeur web",
    "sidebar.education": "Éducation",
    "sidebar.bachelorTitle": "Bachelor de design",
    "sidebar.bachelorSchool": "Really Great University",
    "sidebar.masterTitle": "Master de design",
    "sidebar.masterSchool": "Really Great University",
    "sidebar.certifications": "Certifications",
    "sidebar.cert1": "Certified Graphic Designer",
    "sidebar.cert2": "User Experience (UX) Design Certificate",
    "sidebar.skills": "Compétences",
    "sidebar.skill1": "Organisation",
    "sidebar.skill2": "Créativité",
    "sidebar.skill3": "Travail d'équipe",
    "sidebar.skill4": "Respect des délais",
    "sidebar.skill5": "Esprit critique",
    "sidebar.languages": "Langues",
    "sidebar.lang1": "Français (natif)",
    "sidebar.lang2": "Anglais (professionnel)",
    "sidebar.lang3": "Éwé",
    "contact.phone": "Téléphone",
    "contact.website": "Site web",
    "contact.address": "Adresse",
    "main.aboutTitle": "À propos de moi",
    "main.aboutText":
      "Je suis un graphiste et développeur web passionné, spécialisé dans la création d’expériences visuelles modernes, claires et efficaces. J’aime transformer des idées en interfaces élégantes, faciles à utiliser et adaptées aux besoins des utilisateurs.",
    "main.experienceTitle": "Expérience",
    "main.exp1Role": "Graphic designer",
    "main.exp1Company": "Aldenarie & Partners",
    "main.exp1Dates": "Jan 2021 – Jan 2022",
    "main.exp1Text":
      "Création d’identités visuelles complètes, de supports imprimés et de maquettes web. Collaboration avec les équipes marketing pour concevoir des campagnes cohérentes sur différents supports.",
    "main.exp2Role": "Graphic designer",
    "main.exp2Company": "Warner & Spencer",
    "main.exp2Dates": "Jan 2020 – Dec 2020",
    "main.exp2Text":
      "Conception de maquettes de sites web responsives et optimisation des visuels pour les réseaux sociaux. Participation à l’amélioration continue de la charte graphique de l’entreprise.",
    "main.exp3Role": "Graphic designer",
    "main.exp3Company": "Ingoude Company",
    "main.exp3Dates": "Jan 2017 – Dec 2019",
    "main.exp3Text":
      "Réalisation de supports de communication variés (affiches, brochures, bannières web) et adaptation des créations aux contraintes techniques d’impression et du digital.",
    "main.referencesTitle": "Références",
    "main.ref1Role": "Directeur, Aldenaire & Partners",
    "main.ref2Role": "CEO, Ingoude Company",
    "theme.toDark": "Mode sombre",
    "theme.toLight": "Mode clair"
  },
  en: {
    "toolbar.theme": "Theme",
    "toolbar.language": "Language",
    "header.subtitle": "Graphic designer • Web developer",
    "sidebar.education": "Education",
    "sidebar.bachelorTitle": "Bachelor of Design",
    "sidebar.bachelorSchool": "Really Great University",
    "sidebar.masterTitle": "Master of Design",
    "sidebar.masterSchool": "Really Great University",
    "sidebar.certifications": "Certifications",
    "sidebar.cert1": "Certified Graphic Designer",
    "sidebar.cert2": "User Experience (UX) Design Certificate",
    "sidebar.skills": "Skills",
    "sidebar.skill1": "Organization",
    "sidebar.skill2": "Creativity",
    "sidebar.skill3": "Teamwork",
    "sidebar.skill4": "Meeting deadlines",
    "sidebar.skill5": "Critical thinking",
    "sidebar.languages": "Languages",
    "sidebar.lang1": "French (native)",
    "sidebar.lang2": "English (professional)",
    "sidebar.lang3": "Ewe",
    "contact.phone": "Phone",
    "contact.website": "Website",
    "contact.address": "Address",
    "main.aboutTitle": "About me",
    "main.aboutText":
      "I am a passionate graphic designer and web developer who enjoys creating modern, clear and efficient visual experiences. I love turning ideas into elegant, user‑friendly interfaces tailored to real user needs.",
    "main.experienceTitle": "Experience",
    "main.exp1Role": "Graphic Designer",
    "main.exp1Company": "Aldenarie & Partners",
    "main.exp1Dates": "Jan 2021 – Jan 2022",
    "main.exp1Text":
      "Created complete visual identities, print assets and web mock‑ups. Worked closely with marketing teams to design consistent cross‑channel campaigns.",
    "main.exp2Role": "Graphic Designer",
    "main.exp2Company": "Warner & Spencer",
    "main.exp2Dates": "Jan 2020 – Dec 2020",
    "main.exp2Text":
      "Designed responsive website layouts and optimized visuals for social media. Contributed to the continuous improvement of the company’s visual guidelines.",
    "main.exp3Role": "Graphic Designer",
    "main.exp3Company": "Ingoude Company",
    "main.exp3Dates": "Jan 2017 – Dec 2019",
    "main.exp3Text":
      "Produced a wide range of communication materials (posters, brochures, web banners) and adapted designs to both print and digital technical constraints.",
    "main.referencesTitle": "References",
    "main.ref1Role": "Director, Aldenaire & Partners",
    "main.ref2Role": "CEO, Ingoude Company",
    "theme.toDark": "Dark mode",
    "theme.toLight": "Light mode"
  }
};

let currentLang = "fr";
let currentTheme = "light";
let themeToggle;
let langSelect;

document.addEventListener("DOMContentLoaded", () => {
  themeToggle = document.getElementById("theme-toggle");
  langSelect = document.getElementById("language-select");

  const savedTheme = localStorage.getItem("theme");
  const savedLang = localStorage.getItem("lang");

  setLanguage(savedLang === "en" ? "en" : "fr");
  setTheme(savedTheme === "dark" ? "dark" : "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      setTheme(currentTheme === "light" ? "dark" : "light");
    });
  }

  if (langSelect) {
    langSelect.addEventListener("change", (event) => {
      setLanguage(event.target.value === "en" ? "en" : "fr");
    });
  }
});

function setTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  updateThemeToggleLabel();
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.setAttribute("lang", lang);

  if (langSelect) {
    langSelect.value = lang;
  }

  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const translation = translations[lang][key];
    if (translation !== undefined) {
      el.innerHTML = translation;
    }
  });

  localStorage.setItem("lang", lang);
  updateThemeToggleLabel();
}

function updateThemeToggleLabel() {
  if (!themeToggle) return;
  const key = currentTheme === "light" ? "theme.toDark" : "theme.toLight";
  const label =
    translations[currentLang] && translations[currentLang][key]
      ? translations[currentLang][key]
      : "";
  themeToggle.textContent = label;
}