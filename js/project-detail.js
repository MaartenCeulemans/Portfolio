/**
 * project-detail.js – data, rendering and lightbox for project-detail.html
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Project Data
  ------------------------------------------------------------------ */
  const projects = [
    {
      id: 1,
      title: 'Berglandschap Serie',
      category: 'Fotografie',
      description: "Een indrukwekkende reeks landschapsfoto's gemaakt tijdens een expeditie door de Alpen.",
      year: '2024',
      client: 'National Geographic NL',
      tags: ['Landschap', 'Natuur', 'Reisfotografie'],
      details:
        'Dit project was een meeslepende expeditie door de Zwitserse en Oostenrijkse Alpen. Gedurende twee weken heb ik de ruige schoonheid van de bergen vastgelegd bij uiteenlopende lichtomstandigheden – van gouden zonsopgangen tot dramatische onweersbuien.',
      images: [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',
        'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
      ],
    },
    {
      id: 2,
      title: 'Brand Identity Redesign',
      category: 'Webdesign',
      description: 'Complete visuele identiteit voor een snelgroeiende tech startup in Amsterdam.',
      year: '2024',
      client: 'TechStart BV',
      tags: ['Branding', 'UI/UX', 'Logo Design'],
      details:
        'Voor deze opdracht heb ik een volledige merkidentiteit ontwikkeld, inclusief logo, kleurpalet, typografie en een uitgebreid brand guideline document. Het doel was een moderne, vertrouwenwekkende uitstraling die aansluit bij de innovatieve kernwaarden van het bedrijf.',
      images: [
        'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
        'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
        'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&q=80',
        'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&q=80',
      ],
    },
    {
      id: 3,
      title: 'E-commerce Platform',
      category: 'Programming',
      description: 'Full-stack webshop met custom CMS, gebouwd voor een mode-retailer.',
      year: '2024',
      client: 'FashionStore NL',
      tags: ['React', 'Node.js', 'E-commerce', 'CMS'],
      details:
        'Een volledig op maat gebouwd e-commerce platform met geïntegreerd content management systeem. De webshop verwerkt honderden bestellingen per dag en beschikt over geavanceerde filterfuncties, real-time voorraadbeheer en een naadloze checkout-ervaring.',
      images: [
        'https://images.unsplash.com/photo-1555066931-4365d14431b9?w=800&q=80',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
        'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80',
      ],
    },
    {
      id: 4,
      title: 'Portret Collectie',
      category: 'Fotografie',
      description: 'Authentieke portretfotografie sessies met diverse ondernemers en creatieven.',
      year: '2023',
      client: 'Diverse opdrachtgevers',
      tags: ['Portret', 'Studio', 'Zakelijk'],
      details:
        "Een serie zakelijke portretfoto's voor ondernemers en creatieven die hun persoonlijk merk willen versterken. Elke sessie begint met een uitgebreid gesprek om de persoonlijkheid en ambities van de klant te begrijpen, zodat de foto's dat authentiek weerspiegelen.",
      images: [
        'https://images.unsplash.com/photo-1471879832106-c7ab9e0cee23?w=800&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
        'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80',
      ],
    },
    {
      id: 5,
      title: 'Mobile App UI',
      category: 'Webdesign',
      description: 'Intuïtief interface design voor een fitness app met meer dan 50.000 gebruikers.',
      year: '2023',
      client: 'FitLife App',
      tags: ['Mobile', 'UI Design', 'Figma', 'Prototyping'],
      details:
        'Voor FitLife App heb ik het volledige gebruikersinterface herontwikkeld. Na uitgebreid gebruikersonderzoek en meerdere iteraties is een schone, motiverende interface ontstaan die de retentie met 40% heeft verhoogd.',
      images: [
        'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&q=80',
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
        'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80',
        'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
      ],
    },
    {
      id: 6,
      title: 'Analytics Dashboard',
      category: 'Programming',
      description: 'Real-time data visualisatie platform voor een marketing bureau.',
      year: '2023',
      client: 'DataDriven Agency',
      tags: ['Dashboard', 'Data Viz', 'React', 'API'],
      details:
        'Een krachtig analytics dashboard dat data van meerdere bronnen samenvoegt in één overzichtelijke interface. Het platform biedt real-time rapportages, aanpasbare widgets en geautomatiseerde exports, wat klanten uren handmatig werk per week bespaart.',
      images: [
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
        'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80',
        'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&q=80',
      ],
    },
  ];

  /* ------------------------------------------------------------------
     Resolve current project from ?id= query param
  ------------------------------------------------------------------ */
  const params       = new URLSearchParams(window.location.search);
  const id           = parseInt(params.get('id'), 10) || 1;
  const project      = projects.find((p) => p.id === id) || projects[0];
  const projectIndex = projects.indexOf(project);

  /* ------------------------------------------------------------------
     Populate static fields
  ------------------------------------------------------------------ */
  document.title = project.title + ' – Portfolio';

  document.getElementById('proj-category').textContent    = project.category;
  document.getElementById('proj-title').textContent       = project.title;
  document.getElementById('proj-description').textContent = project.description;
  document.getElementById('proj-year').textContent        = project.year;
  document.getElementById('proj-client').textContent      = project.client;
  document.getElementById('proj-details').textContent     = project.details;

  /* Tags */
  const tagsContainer = document.getElementById('proj-tags');
  project.tags.forEach((tag) => {
    const span = document.createElement('span');
    span.className   = 'px-3 py-1 bg-background-secondary text-text-primary text-sm rounded-full';
    span.textContent = tag;
    tagsContainer.appendChild(span);
  });

  /* ------------------------------------------------------------------
     Gallery
  ------------------------------------------------------------------ */
  const gallery = document.getElementById('proj-gallery');

  project.images.forEach((src, i) => {
    const div = document.createElement('div');
    div.className = 'img-zoom relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer group';
    div.addEventListener('click', () => openLightbox(i));
    div.innerHTML = `
      <img src="${src}" alt="${project.title} – Foto ${i + 1}" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-text-primary/0 group-hover:bg-text-primary/20 transition-colors duration-300 flex items-center justify-center">
        <span class="text-white opacity-0 group-hover:opacity-100 transition-opacity text-lg font-medium">Klik om te vergroten</span>
      </div>`;
    gallery.appendChild(div);
  });

  /* ------------------------------------------------------------------
     Prev / Next navigation
  ------------------------------------------------------------------ */
  const prev = projects[projectIndex - 1];
  const next = projects[projectIndex + 1];

  const chevronLeft  = `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>`;
  const chevronRight = `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`;
  const btnClass     = 'w-12 h-12 rounded-full bg-background-secondary flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all duration-300';

  document.getElementById('prev-link').innerHTML = prev
    ? `<a href="project-detail.html?id=${prev.id}" class="group flex items-center gap-4 hover:text-accent transition-colors">
         <div class="${btnClass}">${chevronLeft}</div>
         <div class="hidden md:block text-left">
           <p class="text-sm text-text-primary/60 mb-1">Vorig project</p>
           <p class="font-medium text-text-primary group-hover:text-accent transition-colors">${prev.title}</p>
         </div>
       </a>`
    : '<div class="w-12 h-12"></div>';

  document.getElementById('next-link').innerHTML = next
    ? `<a href="project-detail.html?id=${next.id}" class="group flex items-center gap-4 hover:text-accent transition-colors">
         <div class="hidden md:block text-right">
           <p class="text-sm text-text-primary/60 mb-1">Volgend project</p>
           <p class="font-medium text-text-primary group-hover:text-accent transition-colors">${next.title}</p>
         </div>
         <div class="${btnClass}">${chevronRight}</div>
       </a>`
    : '<div class="w-12 h-12"></div>';

  /* ------------------------------------------------------------------
     Lightbox
  ------------------------------------------------------------------ */
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateLightbox() {
    document.getElementById('lightbox-img').src          = project.images[currentIndex];
    document.getElementById('lightbox-counter').textContent = `${currentIndex + 1} / ${project.images.length}`;
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % project.images.length;
    updateLightbox();
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + project.images.length) % project.images.length;
    updateLightbox();
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft')  prevImage();
  });

  // Expose to inline onclick attributes in HTML
  window.closeLightbox = closeLightbox;
  window.nextImage     = nextImage;
  window.prevImage     = prevImage;
})();