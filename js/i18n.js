/* i18n.js — NL/EN translations for Design By Maarten portfolio */
const translations = {
  en: {
    /* Nav */
    "nav.home":      "Home",
    "nav.portfolio": "Portfolio",
    "nav.about":     "About",
    "nav.contact":   "Contact",
    /* Hero */
    "hero.role1":    "Computer science student",
    "hero.role2":    "Photographer",
    "hero.role3":    "Developer",
    "hero.tagline":  "I create websites that work and images that tell stories. Based in Belgium, open to collaboration.",
    "hero.btn1":     "View portfolio",
    "hero.btn2":     "About me",
    "hero.scroll":   "Scroll",
    /* Services */
    "svc.eyebrow":   "What I do",
    "svc.title":     "From concept to result.",
    "svc.sub":       "A broad set of skills applied to projects, assignments and collaborations.",
    "svc.photo.h":   "Photography",
    "svc.photo.p":   "Events, portraits, landscapes and commercial work — with an eye for light, composition and atmosphere.",
    "svc.web.h":     "Web design",
    "svc.web.p":     "Modern, responsive websites with a clear structure, clean design and attention to user experience.",
    "svc.dev.h":     "Development",
    "svc.dev.p":     "Custom applications built with Laravel, PHP, JavaScript and Tailwind CSS — from idea to working product.",
    /* Work */
    "work.eyebrow":  "Featured work",
    "work.title":    "A selection of my projects.",
    "work.all":      "View all",
    /* Process */
    "proc.eyebrow":  "My approach",
    "proc.title":    "How I work.",
    "proc.sub":      "From idea to finished result in three clear steps.",
    "proc.1.h":      "Understand",
    "proc.1.p":      "I start with the goal. What do you want to achieve, for whom and why? Once I understand the problem, I start solving it.",
    "proc.2.h":      "Create",
    "proc.2.p":      "Whether it's code, photos or design — I work with a focus on quality, detail and a clear visual direction.",
    "proc.3.h":      "Deliver",
    "proc.3.p":      "A finished result ready for use. Clean, responsive and properly documented where needed.",
    /* CTA */
    "cta.eyebrow":   "Work together",
    "cta.title":     "Got a project in mind?",
    "cta.sub":       "I'd love to hear from you — website, photo shoot or just a question.",
    "cta.btn1":      "Start a project",
    "cta.btn2":      "About me",
    /* Footer */
    "footer.rights": "All rights reserved.",
    /* About */
    "about.eyebrow": "About me",
    "about.h1":      "I'm Maarten.",
    "about.p1":      "Sporty computer science student from Wechelderzande with a sharp eye for photography and a genuine passion for technology.",
    "about.p2":      "I combine creative thinking with technical curiosity — whether writing clean code, capturing the perfect light or breaking a new running record.",
    "about.p3":      "Alongside my studies I work at a catering company, which taught me to perform under pressure, think customer-first and collaborate smoothly.",
    "about.btn1":    "View my work",
    "about.btn2":    "Download CV",
    "about.avail":   "Available for projects",
    "about.stat1.s": "Applied Computer Science",
    "about.stat1.l": "Thomas More Geel — 2024 to 2027",
    "about.stat2.s": "Photography & Web design",
    "about.stat2.l": "Creative skills alongside my studies",
    "about.stat3.s": "Wechelderzande, BE",
    "about.stat3.l": "Available for local and remote work",
    /* Skills */
    "skills.eyebrow":"Skills",
    "skills.title":  "Tech & tools.",
    "skills.sub":    "Languages and tools I use regularly.",
    "skills.g1":     "Languages",
    "skills.g2":     "Frameworks & CMS",
    "skills.g3":     "Tools & design",
    "skills.g4":     "Currently learning",
    /* Timeline */
    "tl.eyebrow":    "Experience",
    "tl.title":      "Education & work.",
    "tl.sub":        "An overview of my training and work experience so far.",
    "tl.1.h":        "Thomas More — Campus Geel",
    "tl.1.r":        "Applied Computer Science",
    "tl.1.p":        "Degree programme focused on software development, web development and IT systems.",
    "tl.2.h":        "De Bourgondiër — Herentals",
    "tl.2.r":        "Catering staff",
    "tl.2.p":        "Preparing, presenting and serving dishes. Learned to perform under pressure and work customer-focused.",
    "tl.3.h":        "The Concept Group — Turnhout",
    "tl.3.r":        "Helpdesk employee",
    "tl.3.p":        "Solving general IT problems for internal users and clients.",
    "tl.4.h":        "Workaholix",
    "tl.4.r":        "Security staff",
    "tl.4.p":        "Supervision and safety within assigned zones at events.",
    "tl.5.h":        "Carrefour Market — Wechelderzande",
    "tl.5.r":        "Checkout operator",
    "tl.5.p":        "Cash register processing and friendly customer service.",
    "tl.6.h":        "Immaculata Secundair — Oostmalle",
    "tl.6.r":        "Secondary school — Applied Computer Science",
    "tl.6.p":        "First steps in computer science, programming and technical subjects.",
    /* Hobbies */
    "hob.eyebrow":   "Outside the screen",
    "hob.title":     "Hobbies & interests.",
    "hob.sub":       "The mix of sport, creativity and tech makes who I am.",
    "hob.1":         "Photography",
    "hob.1s":        "Landscape & portrait",
    "hob.2":         "Tennis & table tennis",
    "hob.2s":        "Played competitively",
    "hob.3":         "Cycling",
    "hob.3s":        "Long rides, Kempen",
    "hob.4":         "Running",
    "hob.4s":        "5K & interval",
    "hob.5":         "Fitness",
    "hob.5s":        "Strength training",
    "hob.6":         "Hiking",
    "hob.6s":        "Ardennes",
    "hob.7":         "Beach & sunsets",
    "hob.7s":        "Golden hour",
    "hob.8":         "Side projects",
    "hob.8s":        "Web & small tools",
    /* Dreams */
    "drm.eyebrow":   "Future",
    "drm.title":     "Dreams & ambitions.",
    "drm.sub":       "Technology, creativity and travel — ideally all at once.",
    "drm.1.h":       "Become a full-stack developer",
    "drm.1.p":       "After my studies I want to work as a developer where creativity and technology reinforce each other.",
    "drm.2.h":       "Professionalise photography",
    "drm.2.p":       "Photography is today a passion, tomorrow perhaps a side income — event and landscape photography alongside my tech background.",
    "drm.3.h":       "Launch my own project",
    "drm.3.p":       "Eventually I want to bring my own product or service to market — something that creates real value.",
    "drm.4.h":       "Sporting challenges",
    "drm.4.p":       "Run a half marathon, complete a mountain trek and keep winning at the ping-pong table.",
    /* CV */
    "cv.eyebrow":    "Curriculum Vitae",
    "cv.title":      "Want to know more?",
    "cv.p":          "View my full CV online or download it as PDF — education, experience, skills and tools.",
    "cv.btn1":       "View CV",
    "cv.btn2":       "Download PDF",
    /* Portfolio */
    "port.eyebrow":  "Selected work",
    "port.h1":       "My Portfolio",
    "port.desc":     "Photography, web design, school projects and personal assignments. Filter by category and click through for details.",
    "port.all":      "All",
    "port.photo":    "Photography",
    "port.web":      "Web design",
    "port.school":   "School project",
    "port.personal": "Personal",
    "port.collab":   "Work together?",
    /* Contact */
    "con.eyebrow":   "Get in touch",
    "con.h1":        "Contact",
    "con.desc":      "Got a project in mind or just a question? I usually reply within 24 hours.",
    "con.name":      "Name",
    "con.name.ph":   "Your name",
    "con.email":     "Email",
    "con.email.ph":  "you@email.com",
    "con.subject":   "Subject",
    "con.subject.ph":"What is it about?",
    "con.message":   "Message",
    "con.message.ph":"Tell me about your project or question...",
    "con.send":      "Send message",
    "con.info.h":    "Contact details",
    "con.social.h":  "Follow me",
    "con.after.h":   "What happens next?",
    "con.after.p":   "I try to reply within 24 hours. For urgent matters phone is best. I always welcome interesting collaborations.",
  }
};

/* Apply the stored language on page load */
(function () {
  const stored = localStorage.getItem('dbm-lang') || 'nl';
  if (stored === 'en') applyLang('en');
  updateToggle(stored);
})();

function applyLang(lang) {
  if (lang === 'nl') {
    /* Restore original Dutch — stored in data-nl on each element */
    document.querySelectorAll('[data-nl]').forEach(el => {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = el.dataset.nl;
      } else {
        el.textContent = el.dataset.nl;
      }
    });
  } else {
    const t = translations.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (!t[key]) return;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else {
        el.textContent = t[key];
      }
    });
  }
  localStorage.setItem('dbm-lang', lang);
  updateToggle(lang);
}

function updateToggle(lang) {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function switchLang(lang) {
  applyLang(lang);
}
