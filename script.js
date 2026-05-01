const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("header[id], main section[id]");
const APP_ASSET_VERSION = "20260402134318";

const initSiteLoader = () => {
    if (!document.body) {
        return;
    }

    const existingLoader = document.querySelector(".site-loader");
    if (existingLoader) {
        return;
    }

    const loader = document.createElement("div");
    loader.className = "site-loader";
    loader.setAttribute("aria-hidden", "true");
    loader.innerHTML = `<img class="site-loader-gif" src="img/pawr.gif?v=${APP_ASSET_VERSION}" alt="">`;

    document.body.appendChild(loader);
    document.body.classList.add("site-loader-active");

    const loaderShownAt = window.performance ? window.performance.now() : Date.now();
    let loaderHidden = false;
    const loaderVisibleAfterLoadMs = 1200;

    const hideLoader = () => {
        if (loaderHidden) {
            return;
        }

        loaderHidden = true;
        loader.classList.add("is-hidden");
        document.body.classList.remove("site-loader-active");

        window.setTimeout(() => {
            loader.remove();
        }, 360);
    };

    const hideLoaderWithMinimumDelay = () => {
        const now = window.performance ? window.performance.now() : Date.now();
        const elapsed = now - loaderShownAt;
        const remaining = Math.max(loaderVisibleAfterLoadMs, 350 - elapsed);

        window.setTimeout(hideLoader, remaining);
    };

    if (document.readyState === "complete") {
        hideLoaderWithMinimumDelay();
        return;
    }

    window.addEventListener("load", hideLoaderWithMinimumDelay, { once: true });
    window.setTimeout(hideLoaderWithMinimumDelay, 8000);
};

initSiteLoader();

const galleryGridFull = document.querySelector(".gallery-grid-full");

if (galleryGridFull) {
    const galleryFiles = [
        "201BE880-3B82-4200-A0F1-C5AFD5AE37E1.jpeg",
        "31f1be14-01a7-4da3-8d56-9024a0695262.jpeg",
        "476C9565-156C-4540-8CF7-493DFA57FC27.jpeg",
        "531999CB-6EB5-45D1-BD6E-2E01C61646B6.jpeg",
        "567ba48e-20fb-42b3-96d8-e69754b1246d.jpeg",
        "96DF3787-80A6-41F9-BCE8-B23A6BAC2CF8.jpeg",
        "9c92d051-f460-423b-8a85-633217214fb3.jpeg",
        "b6e88aee-6b13-4037-b4f6-519dd1c52e2f.jpeg",
        "c34ac75e-8f12-4371-8c84-565acc5b8903.jpeg",
        "C84BB1C4-EFC9-4916-A8B6-907B68F11856.jpeg",
        "EDF5FFE4-C82B-48AF-ACC8-32924CC3C72B.jpeg",
        "IMG_0079.jpeg",
        "IMG_0253.jpeg",
        "IMG_0254.jpeg",
        "IMG_0266.jpeg",
        "IMG_0396.jpeg",
        "IMG_0632.jpeg",
        "IMG_0655.png",
        "IMG_0887.jpeg",
        "IMG_0902.jpeg",
        "IMG_1081.jpeg",
        "IMG_1134.jpeg",
        "IMG_1324.jpeg",
        "IMG_1556.jpeg",
        "IMG_1592.jpeg",
        "IMG_1966.jpeg",
        "IMG_2011.jpeg",
        "IMG_2597.jpeg",
        "IMG_2620.jpeg",
        "IMG_2802.jpeg",
        "IMG_3093.jpeg",
        "IMG_3101.jpeg",
        "IMG_3107.jpeg",
        "IMG_3125.jpeg",
        "IMG_3435.jpeg",
        "IMG_3507.jpeg",
        "IMG_3603.jpeg",
        "IMG_3887.jpeg",
        "IMG_4306.jpeg",
        "IMG_4307.jpeg",
        "IMG_4314.jpeg",
        "IMG_4655.jpeg",
        "IMG_4725.jpeg",
        "IMG_4744.jpeg",
        "IMG_4747.jpeg",
        "IMG_5345.jpeg",
        "IMG_5548.jpeg",
        "IMG_5646.jpeg",
        "IMG_5654.jpeg",
        "IMG_5762.jpeg",
        "IMG_5766.jpeg",
        "IMG_5849.jpeg",
        "IMG_5886.jpeg",
        "IMG_5921.jpeg",
        "IMG_5926.jpeg",
        "IMG_5945.jpeg",
        "IMG_6074.jpeg",
        "IMG_6076.jpeg",
        "IMG_6261.jpeg",
        "IMG_6282.jpeg",
        "IMG_6286.jpeg",
        "IMG_6478.jpeg"
    ];

    const galleryFragment = document.createDocumentFragment();

    galleryFiles.forEach((fileName, index) => {
        const figure = document.createElement("figure");
        figure.className = "gallery-item";
        figure.setAttribute("data-reveal", "");

        const image = document.createElement("img");
        image.src = `img/Imagenes%20del%20cliente/${encodeURIComponent(fileName)}?v=${APP_ASSET_VERSION}`;
        image.alt = `Resultado de grooming ${index + 1}`;
        image.loading = "lazy";

        figure.appendChild(image);
        galleryFragment.appendChild(figure);
    });

    galleryGridFull.innerHTML = "";
    galleryGridFull.appendChild(galleryFragment);
}

const revealItems = document.querySelectorAll("[data-reveal]");
const year = document.getElementById("year");
const galleryPreviewImages = document.querySelectorAll(".portfolio .gallery-grid img");
const beforeAfterFigures = document.querySelectorAll(".before-after-grid figure");
const galleryImages = document.querySelectorAll(".gallery-item img");

const langEs = document.getElementById("langEs");
const langEn = document.getElementById("langEn");
const langRu = document.getElementById("langRu");
const langPt = document.getElementById("langPt");

const languageStorageKey = "mrPawLang";
const supportedLanguages = ["es", "en", "ru", "pt"];
const languageButtons = [
    { code: "es", button: langEs },
    { code: "en", button: langEn },
    { code: "ru", button: langRu },
    { code: "pt", button: langPt }
];

let currentLang = "en";

const translations = {
    es: {
        mainPageDocTitle: "Mr Paw Pet Grooming | Grooming móvil para perros y gatos",
        mainPageMetaDescription: "Mr Paw Pet Grooming: grooming móvil para perros y gatos. Galería, reservas y contacto directo.",
        topContactLabel: "Contacto",
        languageSelectorLabel: "Selector de idioma",
        brandHomeLabel: "Ir al inicio de Mr Paw",
        brandLogoAlt: "Logo de Mr Paw",
        brandTagline: "Pet Grooming",
        menuOpenLabel: "Abrir menú",
        menuCloseLabel: "Cerrar menú",
        navHome: "Inicio",
        navAbout: "Quién es Mr Paw",
        navAboutPage: "Nosotros",
        navServices: "Servicios",
        navPortfolio: "Galería",
        navForm: "Agendar",
        navTestimonials: "Testimonios",
        navFaq: "FAQ",
        navBooking: "Cláusulas",
        navContact: "Contacto",
        formPageDocTitle: "Formulario | Mr Paw Pet Grooming",
        formPageMetaDescription: "Completa el formulario de ingreso de tu mascota y acepta los términos antes de agendar.",
        formPageEyebrow: "Formulario",
        formPageTitle: "Cuéntanos sobre tu mascota antes de la cita.",
        formPageText: "Completa los datos y acepta el release form. Recibiremos todo por WhatsApp listo para agendar.",
        formInfoKicker: "Datos de la mascota",
        formInfoTitle: "Información para agendar",
        formOwnerLegend: "Propietario",
        formOwnerName: "Nombre completo",
        formOwnerNamePlaceholder: "Ej: Maria Perez",
        formOwnerPhone: "Telefono",
        formOwnerPhonePlaceholder: "305-000-0000",
        formOwnerAddress: "Direccion de servicio",
        formOwnerAddressPlaceholder: "123 Ocean Dr, Sunny Isles Beach, FL",
        formPetLegend: "Mascota",
        formPetName: "Nombre de la mascota",
        formPetNamePlaceholder: "Buddy",
        formPetSpecies: "Especie",
        formPetSpeciesDefault: "Selecciona...",
        formPetSpeciesDog: "Perro",
        formPetSpeciesCat: "Gato",
        formPetSpeciesOther: "Otro",
        formPetBreed: "Raza",
        formPetBreedPlaceholder: "Golden Retriever",
        formPetAge: "Edad",
        formPetAgePlaceholder: "3 anos",
        formPetWeight: "Peso aproximado (lbs)",
        formPetWeightPlaceholder: "25",
        formPetService: "Servicio solicitado",
        formPetServiceDefault: "Selecciona...",
        formServiceFull: "Grooming completo",
        formServiceBath: "Bano y secado",
        formServiceCut: "Corte y estilizado",
        formServiceNail: "Corte de unas",
        formPetNotes: "Problemas de salud, alergias o notas de comportamiento",
        formPetNotesPlaceholder: "Ej: piel sensible, miedo al secador...",
        formAcceptLabel: "He leido y acepto los terminos y condiciones anteriores.",
        formErrorMsg: "Completa todos los campos obligatorios y acepta los terminos.",
        formSubmitBtn: "Enviar por WhatsApp",
        formWaHeader: "Mr Paw Pet Grooming - Formulario",
        formWaOwner: "Propietario",
        formWaPet: "Mascota",
        formWaName: "Nombre",
        formWaPhone: "Telefono",
        formWaAddress: "Direccion",
        formWaSpecies: "Especie",
        formWaBreed: "Raza",
        formWaAge: "Edad",
        formWaWeight: "Peso",
        formWaService: "Servicio",
        formWaNotes: "Notas",
        formWaAccepted: "Terminos y release form aceptados.",
        heroEyebrow: "Grooming móvil para perros y gatos",
        heroTitle: "El grooming móvil para mascotas #1 en Sunny Isles Beach.",
        heroText: "En Mr Paw Pet Grooming ofrecemos grooming móvil para perros y gatos. Vamos hasta tu puerta para darte una experiencia cómoda, segura y sin estrés.",
        heroCtaMain: "Ver cláusulas",
        heroCtaCall: "Llamar ahora",
        heroPoint1: "Cuidado profesional en la puerta de tu casa",
        heroPoint2: "Atención personalizada por Leon",
        heroPoint3: "Servicio móvil a domicilio",
        heroCardTitle: "Resumen del negocio",
        heroCardCompany: "Empresa:",
        heroCardContact: "Contacto:",
        heroCardPhone: "Teléfono:",
        heroCardGoal: "Objetivo:",
        aboutKicker: "Nuestra esencia",
        aboutTitle: "Quién es",
        aboutText1: "Mr Paw Pet Grooming nació del amor real por los animales y la idea de ofrecer un grooming móvil que se sienta humano, cómodo y premium para cada familia.",
        aboutText2: "Leon cuida a cada mascota como si fuera propia: con paciencia, técnica profesional y una energía tranquila que genera confianza desde el primer minuto.",
        aboutHighlight: "Tu mascota se ve increíble, se siente mejor y tú vives la experiencia sin estrés, sin traslados y con atención 100% personalizada.",
        pillar1Title: "Confianza",
        pillar1Text: "Te explicamos cada paso y trabajamos con un trato cercano, claro y respetuoso.",
        pillar2Title: "Profesionalismo",
        pillar2Text: "Herramientas, higiene y acabados de alto nivel para resultados visibles en cada visita.",
        pillar3Title: "Tranquilidad",
        pillar3Text: "Menos ruido, menos ansiedad y más bienestar al atender a tu mascota en su entorno seguro.",
        whyChooseKicker: "Confianza que se nota",
        whyChooseTitle: "¿Por qué los dueños de mascotas nos eligen?",
        whyChooseLead: "Porque combinamos trato humano, experiencia real y resultados visibles en cada cita de grooming móvil.",
        whyChoosePoint1: "Atención personalizada y calmada para reducir el estrés de tu mascota.",
        whyChoosePoint2: "Puntualidad y comunicación clara antes, durante y después del servicio.",
        whyChoosePoint3: "Productos premium e higiene rigurosa en cada herramienta.",
        whyChoosePoint4: "Comodidad total: grooming profesional directamente en tu puerta.",
        whyChoosePetAlt: "Perro feliz de Mr Paw",
        whyChooseTextAlt: "Mr Paw",
        servicesKicker: "Servicios",
        servicesTitle: "Servicios que ofrecemos",
        service1Title: "Grooming completo",
        service1Text: "Baño, corte, recorte de uñas, limpieza de oídos y detalle final.",
        service2Title: "Baño y secado",
        service2Text: "Limpieza profunda y secado profesional para un pelaje saludable.",
        service3Title: "Corte y estilizado",
        service3Text: "Corte estético adaptado a raza, tipo de pelo y estilo de vida.",
        service4Title: "Grooming para gatos",
        service4Text: "Servicio especializado para gatos con manejo suave y seguro.",
        service5Title: "Servicios adicionales",
        service5Text: "• Desenredado\n• Eliminación de pelo muerto\n• Cepillado de dientes\n• Tratamiento contra pulgas y garrapatas\n• Limpieza dental sin anestesia (NADC) para perros y gatos",
        service6Title: "Productos premium",
        service6Text: "Productos premium e hipoalergénicos para piel y pelaje sensibles.",
        pricingKicker: "Guía de precios",
        pricingTitle: "Precios de grooming",
        pricingText: "Tarifas orientativas por servicio y tamaño. El valor final puede ajustarse según el estado del pelaje y las necesidades de tu mascota.",
        pricingCard1Title: "Grooming completo",
        pricingCard1Includes: "Corte corporal, cepillado, recorte sanitario, recorte de uñas, depilación y limpieza de oídos.",
        pricingCard2Title: "Baño y secado",
        pricingCard2Includes: "Cepillado, baño, recorte de uñas, depilación y limpieza de oídos.",
        pricingIncludesLabel: "Incluye",
        sizeToySmall: "Toy / Pequeño",
        sizeMedium: "Mediano",
        sizeLarge: "Grande",
        sizeExtraLarge: "Extra grande",
        priceVaries: "Varía",
        pricingNoteLabel: "Importante:",
        pricingNote: "Pueden aplicarse cargos adicionales según la raza, el tamaño y la condición de tu perro.",
        fullServicePricingLabel: "Precios de grooming completo",
        bathBlowoutPricingLabel: "Precios de baño y secado",
        pricingDetailTitle: "Tarifa detallada por peso y especie",
        pricingDetailText: "Guía rápida con duración estimada por categoría. El valor final se confirma según condición del pelaje y comportamiento.",
        pricingSmallTitle: "Perros pequeños",
        pricingSmallWeight: "Hasta 20 libras",
        pricingSmallBathMain: "Baño y peinado · $55",
            pricingSmallBathTime: "1 hora",
        pricingSmallFullMain: "Grooming completo · $75",
        pricingSmallFullTime: "1 hora 30 min",
            pricingSmallBath: "Baño y peinado · $55 · 1 h",
        pricingSmallFull: "Grooming completo · $75 · 1 h 30 min",
        pricingMediumTitle: "Perros medianos",
        pricingMediumWeight: "21 a 40 libras",
        pricingMediumBathMain: "Baño y peinado · $65",
        pricingMediumBathTime: "1 hora",
        pricingMediumFullMain: "Grooming completo · $85",
        pricingMediumFullTime: "1 hora 30 min",
        pricingMediumBath: "Baño y peinado · $65 · 1 h",
        pricingMediumFull: "Grooming completo · $85 · 1 h 30 min",
        pricingLargeTitle: "Perros grandes",
        pricingLargeWeight: "41 a 75 libras",
        pricingLargeBathMain: "Baño y peinado · $85",
            pricingLargeBathTime: "1 hora",
        pricingLargeFullMain: "Grooming completo · $95",
        pricingLargeFullTime: "2 horas",
            pricingLargeBath: "Baño y peinado · $85 · 1 h",
        pricingLargeFull: "Grooming completo · $95 · 2 h",
        pricingDogBathIncludes: "Baño y peinado incluye: cepillado, baño, corte y esmerilado de uñas, limpieza y depilación de oídos.",
        pricingDogFullIncludes: "Grooming completo incluye: corte corporal, cepillado, recorte sanitario, corte y esmerilado de uñas, limpieza y depilación de oídos.",
        pricingCatsTitle: "Grooming para gatos",
        pricingCatsWeight: "Cuidado especializado felino",
        pricingCatsMain: "Grooming para gatos · $95 · 2 h",
        pricingCatsKitty: "Grooming para gatitos desde $75",
        pricingCatsAdult: "Aseo adulto desde $100",
        pricingCatsFullCut: "Corte de pelo completo · $120",
        pricingAddOnsTitle: "Add-ons",
        pricingAddon1: "Desenredado desde $30 (30 a 60 min)",
        pricingAddon2: "Eliminación de pelo muerto desde $30 (30 a 60 min)",
        pricingAddon3: "Cepillado de dientes $15",
        pricingAddon4: "Tratamiento contra pulgas y garrapatas $30 (45 min)",
        pricingAddon5: "Limpieza dental sin anestesia (NADC) para perros y gatos",
        portfolioKicker: "Galería",
        portfolioTitle: "Resultados",
        testimonialsKicker: "Testimonios",
        testimonialsTitle: "Lo que dicen nuestros clientes",
        testimonialsText: "Opiniones reales de familias que ya confiaron en Mr Paw Pet Grooming.",
        faqKicker: "Preguntas frecuentes",
        faqTitle: "Preguntas frecuentes antes de tu cita",
        faqQ1: "¿Qué incluye el grooming completo?",
        faqA1: "Incluye baño, corte, recorte sanitario, recorte de uñas, limpieza de oídos y acabado final según el tipo de mascota.",
        faqQ2: "¿Atienden perros y gatos?",
        faqA2: "Sí. Trabajamos con perros y gatos, adaptando técnica, tiempos y manejo a cada caso.",
        faqQ3: "¿Cómo confirmo disponibilidad para mi ubicación?",
        faqA3: "Escríbenos o llámanos para confirmar disponibilidad y coordinar tu cita.",
        faqQ4: "¿Cómo reservo una cita?",
        faqA4: "Revisa y acepta las cláusulas en la sección correspondiente, y luego contáctanos por teléfono o WhatsApp para agendar.",
        faqQ5: "¿El precio puede cambiar?",
        faqA5: "Sí. El valor final puede variar según estado del pelaje, tamaño, comportamiento y necesidades especiales.",
        gallerySmall: "Perros pequeños",
        galleryMedium: "Perros medianos",
        galleryLarge: "Perros grandes",
        galleryCats: "Gatos",
        galleryResultAltTemplate: "Resultado de grooming {n}",
        beforeAltTemplate: "Antes {n}",
        afterAltTemplate: "Después {n}",
        beforeLabel: "Antes",
        afterLabel: "Después",
        beforeAfterTitle: "Antes y después",
        viewFullGallery: "Ver galería completa",
        galleryPageEyebrow: "Galería completa",
        galleryPageTitle: "Galería",
        galleryPageText: "En esta galería encontrarás resultados reales de grooming en perros y gatos, incluyendo estilos de corte, acabados y transformación del pelaje en diferentes casos.",
        galleryPageBack: "Volver a las 6 fotos",
        galleryPageDocTitle: "Galería | Mr Paw Pet Grooming",
        galleryPageMetaDescription: "Galería de Mr Paw Pet Grooming.",
        aboutPageDocTitle: "About Us | Mr Paw Pet Grooming",
        aboutPageMetaDescription: "Conoce la historia, misión y valores de Mr Paw Pet Grooming.",
        aboutPageEyebrow: "About Us",
        aboutPageTitle: "Detrás de cada grooming hay cuidado real, técnica y amor por los animales.",
        aboutPageText: "Mr Paw Pet Grooming nació para ofrecer una experiencia móvil premium, cercana y sin estrés para mascotas y familias.",
        aboutPagePrimaryCta: "Ver cláusulas",
        aboutMissionKicker: "Misión",
        aboutMissionTitle: "Cuidar mascotas con un servicio profesional, humano y sin prisas.",
        aboutMissionText: "Trabajamos para que cada cita sea una experiencia positiva. Adaptamos el servicio a la personalidad y necesidades de cada mascota, priorizando bienestar, higiene y seguridad.",
        aboutVisionKicker: "Visión",
        aboutVisionTitle: "Ser el servicio móvil de grooming más confiable de la zona.",
        aboutVisionText: "Queremos que cada familia asocie a Mr Paw con resultados visibles, trato respetuoso y una experiencia cómoda desde la reserva hasta la entrega.",
        aboutValuesKicker: "Nuestros valores",
        aboutValuesTitle: "Cómo trabajamos cada día",
        aboutValue1Title: "Respeto por cada mascota",
        aboutValue1Text: "Cada mascota tiene su ritmo. Nos tomamos el tiempo para generar confianza y evitar situaciones de estrés innecesario.",
        aboutValue2Title: "Transparencia",
        aboutValue2Text: "Explicamos el servicio antes de iniciar y te mantenemos al tanto de cualquier ajuste según estado del pelaje o comportamiento.",
        aboutValue3Title: "Calidad constante",
        aboutValue3Text: "Usamos técnicas y productos de nivel profesional para asegurar acabados limpios, estéticos y saludables.",
        aboutJourneyKicker: "Nuestra historia",
        aboutJourneyTitle: "Un camino construido con confianza de clientes reales",
        aboutJourneyStep1Title: "Inicio local",
        aboutJourneyStep1Text: "Comenzamos atendiendo familias cercanas con un enfoque personal y resultados consistentes.",
        aboutJourneyStep2Title: "Crecimiento por recomendación",
        aboutJourneyStep2Text: "Las recomendaciones de clientes satisfechos nos permitieron crecer de forma orgánica en la comunidad.",
        aboutJourneyStep3Title: "Servicio premium móvil",
        aboutJourneyStep3Text: "Hoy brindamos una experiencia más completa, cómoda y profesional para perros y gatos.",
        aboutStatsTitle: "Lo que nos define",
        aboutStats1: "Atención personalizada por cita",
        aboutStats2: "Enfoque tranquilo para cada mascota",
        aboutStats3: "Comodidad total en la puerta de tu casa",
        aboutStatsCta: "Habla con nosotros",
        bookingKicker: "Cláusulas",
        bookingTitle: "Cláusulas de servicio",
        bookingText: "Esta sección es solo de lectura. Aquí encontrarás las condiciones del servicio antes de agendar.",
        bookingCardTitle: "Formulario de autorización de grooming",
        bookingCardText: "El bienestar de tu mascota es una prioridad para nosotros. Haremos todo lo posible para que su sesión de grooming sea lo más agradable posible.",
        bookingIntro: "Debido al comportamiento impredecible de los animales, pueden surgir situaciones inesperadas.",
        riskTitle: "Notas importantes de riesgo",
        risk1: "Condición médica: en ocasiones, el grooming puede revelar un problema médico oculto o agravar uno existente. Esto puede ocurrir durante o después del servicio.",
        risk2: "Mascota senior: entiendo que las mascotas senior son frágiles y pueden tener mayor probabilidad de lesión.",
        risk3: "Mascota con nudos severos: debido a que mi mascota tiene enredos severos y/o manto apelmazado, existe mayor riesgo de lesión. El groomer tomará todas las precauciones; sin embargo, en ocasiones pueden surgir problemas durante o después del servicio, como pequeños cortes e irritación por máquina.",
        paymentTitle: "Pago",
        payment1: "Entiendo que, por la naturaleza del grooming de mascotas, los precios cotizados antes de realizar el servicio pueden variar. El precio final dependerá del temperamento de cada mascota y de la condición de su pelaje. Tras la inspección física de mi mascota por parte del groomer, se me informará un precio. Pueden aplicarse cargos adicionales para mascotas con manto apelmazado y/o difíciles de manejar. Cualquier cambio de precio me será informado por llamada o mensaje de texto.",
        payment2: "Entiendo que Mr Paw Pet Grooming Corp tiene el derecho de rechazar el servicio para mí y mi mascota en cualquier momento y por cualquier motivo.",
        liabilityTitle: "Responsabilidad",
        liability1: "Yo (propietario/padre) entiendo que, si mi mascota tiene historial de agresión o mordidas, Mr Paw Pet Grooming Corp se reserva el derecho de rechazar el servicio y todas las mordidas serán reportadas a las autoridades locales según lo exige la ley.",
        liability2: "Entiendo que soy responsable de cualquier gasto médico y daños que resulten de lesiones causadas por mi mascota.",
        liability3: "Renuncio expresamente a cualquier reclamo contra Mr Paw Pet Grooming Corp, excepto aquellos derivados de negligencia comprobada por parte de Mr Paw Pet Grooming Corp.",
        liability4: "He informado a Mr Paw Pet Grooming Corp todos los riesgos conocidos asociados con mi mascota.",
        liability6: "Si se desarrolla algún problema médico mientras mi mascota está bajo el cuidado de Mr Paw Pet Grooming Corp, autorizo a Mr Paw Pet Grooming Corp a hacer lo que sea necesario para la seguridad, salud y bienestar de mi mascota. Además, asumo la responsabilidad financiera total por todos los gastos incurridos.",
        acknowledgementText: "He leído toda la información de este documento sobre riesgos, responsabilidad y requisitos de pago, y acepto cumplirla.",
        contactKicker: "Contacto",
        contactTitle: "Teléfono, correo, redes y mapa",
        contactLead: "Estamos para ayudarte. Escríbenos, llámanos o visítanos en redes.",
        contactBusiness: "Proyecto",
        contactPerson: "Groomer",
        contactPhone: "Teléfono",
        contactEmail: "Correo",
        contactArea: "Área de servicio",
        contactAreaValue: "Sunny Isles Beach, Aventura, Bal Harbour, Bay Harbor Islands, Miami Beach, North Miami Beach, Hallandale y Hollywood",
        contactHours: "Horario",
        contactHoursValue: "Diario: 8 a.m.\u20137 p.m.",
        serviceMapTitle: "Mapa de servicio de Mr Paw",
        socialNavLabel: "Redes sociales",
        facebookAriaLabel: "Ver Facebook",
        instagramAriaLabel: "Ver Instagram",
        mapsAriaLabel: "Abrir Google Maps",
        whatsappAriaLabel: "Contactar por WhatsApp",
        facebookTitle: "Facebook",
        instagramTitle: "Instagram",
        mapsTitle: "Google Maps",
        whatsappTitle: "WhatsApp",
        footerTagline: "Grooming móvil para perros y gatos",
        welcomePopupKicker: "Bienvenido a Mr Paw",
        welcomePopupTitle: "Antes de agendar",
        welcomePopupText: "Recuerda leer las cláusulas de servicio antes de reservar tu cita.",
        welcomePopupReadClauses: "Leer cláusulas",
        welcomePopupContinue: "Continuar en el sitio",
        welcomePopupCloseAria: "Cerrar aviso de bienvenida",
        lightboxDialogAria: "Imagen ampliada de la galería",
        lightboxCloseAria: "Cerrar imagen ampliada",
        openImageAria: "Abrir imagen ampliada"
    },
    en: {
        mainPageDocTitle: "Mr Paw Pet Grooming | Mobile Grooming for Dogs and Cats",
        mainPageMetaDescription: "Mr Paw Pet Grooming: mobile grooming for dogs and cats. Gallery, bookings, and direct contact.",
        topContactLabel: "Contact",
        languageSelectorLabel: "Language selector",
        brandHomeLabel: "Go to Mr Paw home",
        brandLogoAlt: "Mr Paw logo",
        brandTagline: "Pet Grooming",
        menuOpenLabel: "Open menu",
        menuCloseLabel: "Close menu",
        navHome: "Home",
        navAbout: "Who is Mr Paw",
        navAboutPage: "About Us",
        navServices: "Services",
        navPortfolio: "Gallery",
        navForm: "Schedule",
        navTestimonials: "Testimonials",
        navFaq: "FAQ",
        navBooking: "Clauses",
        navContact: "Contact",
        formPageDocTitle: "Form | Mr Paw Pet Grooming",
        formPageMetaDescription: "Fill out your pet intake form and accept the terms before booking.",
        formPageEyebrow: "Intake Form",
        formPageTitle: "Tell us about your pet before the appointment.",
        formPageText: "Fill in the details and accept the release form. We will receive everything by WhatsApp ready to schedule.",
        formInfoKicker: "Pet information",
        formInfoTitle: "Details to schedule",
        formOwnerLegend: "Owner",
        formOwnerName: "Full name",
        formOwnerNamePlaceholder: "Jane Doe",
        formOwnerPhone: "Phone",
        formOwnerPhonePlaceholder: "305-000-0000",
        formOwnerAddress: "Service address",
        formOwnerAddressPlaceholder: "123 Ocean Dr, Sunny Isles Beach, FL",
        formPetLegend: "Pet",
        formPetName: "Pet name",
        formPetNamePlaceholder: "Buddy",
        formPetSpecies: "Species",
        formPetSpeciesDefault: "Select...",
        formPetSpeciesDog: "Dog",
        formPetSpeciesCat: "Cat",
        formPetSpeciesOther: "Other",
        formPetBreed: "Breed",
        formPetBreedPlaceholder: "Golden Retriever",
        formPetAge: "Age",
        formPetAgePlaceholder: "3 years",
        formPetWeight: "Approximate weight (lbs)",
        formPetWeightPlaceholder: "25",
        formPetService: "Service requested",
        formPetServiceDefault: "Select...",
        formServiceFull: "Full Grooming",
        formServiceBath: "Bath and Dry",
        formServiceCut: "Cut and Style",
        formServiceNail: "Nail Trim",
        formPetNotes: "Health issues, allergies or behavioral notes",
        formPetNotesPlaceholder: "e.g. sensitive skin, fearful of dryers...",
        formAcceptLabel: "I have read and accept the terms and conditions above.",
        formErrorMsg: "Please fill in all required fields and accept the terms.",
        formSubmitBtn: "Send via WhatsApp",
        formWaHeader: "Mr Paw Pet Grooming - Intake Form",
        formWaOwner: "Owner",
        formWaPet: "Pet",
        formWaName: "Name",
        formWaPhone: "Phone",
        formWaAddress: "Address",
        formWaSpecies: "Species",
        formWaBreed: "Breed",
        formWaAge: "Age",
        formWaWeight: "Weight",
        formWaService: "Service",
        formWaNotes: "Notes",
        formWaAccepted: "Terms and release form accepted.",
        heroEyebrow: "Mobile Pet Grooming for Dogs and Cats",
        heroTitle: "Rated # 1 Mobile Pet Grooming In Sunny Isles Beach",
        heroText: "At Mr Paw Pet Grooming, we provide premium mobile grooming for dogs and cats. We come to your door for a convenient, safe and stress-free experience.",
        heroCtaMain: "Read clauses",
        heroCtaCall: "Call now",
        heroPoint1: "Professional care right at your doorstep",
        heroPoint2: "Personalized service by Leon",
        heroPoint3: "Mobile service at your doorstep",
        heroCardTitle: "Business snapshot",
        heroCardCompany: "Company:",
        heroCardContact: "Contact:",
        heroCardPhone: "Phone:",
        heroCardGoal: "Goal:",
        aboutKicker: "Our essence",
        aboutTitle: "Who is",
        aboutText1: "Mr Paw Pet Grooming was born from genuine love for animals and the vision of offering mobile grooming that feels human, comfortable and premium for every family.",
        aboutText2: "Leon cares for every pet as if it were his own: with patience, professional technique and a calm energy that builds trust from the very first minute.",
        aboutHighlight: "Your pet looks amazing, feels better, and you enjoy a stress-free experience with no driving and fully personalized care.",
        pillar1Title: "Trust",
        pillar1Text: "We explain every step and provide warm, clear and respectful care from day one.",
        pillar2Title: "Professionalism",
        pillar2Text: "Top-level tools, hygiene and finishing for visible results in every visit.",
        pillar3Title: "Peace of mind",
        pillar3Text: "Less noise, less anxiety and more wellbeing by grooming your pet in its safe environment.",
        whyChooseKicker: "Visible trust",
        whyChooseTitle: "Why do pet owners choose us?",
        whyChooseLead: "Because we combine human care, real experience, and visible results in every mobile grooming appointment.",
        whyChoosePoint1: "Personalized, calm handling to reduce stress for your pet.",
        whyChoosePoint2: "Punctual arrivals and clear communication before, during, and after service.",
        whyChoosePoint3: "Premium products and strict hygiene standards for every tool.",
        whyChoosePoint4: "Total convenience: professional grooming right at your doorstep.",
        whyChoosePetAlt: "Happy Mr Paw dog",
        whyChooseTextAlt: "Mr Paw",
        servicesKicker: "Services",
        servicesTitle: "Main services we provide",
        service1Title: "Full Service Grooming",
        service1Text: "Bath, haircut, nail trim, ear cleaning and finishing details.",
        service2Title: "Bath and Blowout",
        service2Text: "Deep cleaning and professional dry for healthier coat.",
        service3Title: "Haircut and Styling",
        service3Text: "Custom cut adapted to breed, coat and lifestyle.",
        service4Title: "Cat Grooming",
        service4Text: "Specialized cat service with gentle and safe handling.",
        service5Title: "Add-ons",
        service5Text: "• Dematting\n• De-shedding\n• Teeth brushing\n• Flea and tick treatment\n• Non-anesthetic dental cleaning (NADC) for dogs and cats",
        service6Title: "Premium Products",
        service6Text: "Premium hypoallergenic products for sensitive skin and coats.",
        pricingKicker: "Pricing guide",
        pricingTitle: "Grooming prices",
        pricingText: "Estimated rates by service and size. Final pricing may adjust depending on coat condition and your pet's specific needs.",
        pricingCard1Title: "Full Service Grooming",
        pricingCard1Includes: "Body haircut, brushing, sanitary trim, nail trim and grinding, ear plucking and cleaning.",
        pricingCard2Title: "Bath and Blowout",
        pricingCard2Includes: "Brushing, bath, nail trim and grinding, ear plucking and cleaning.",
        pricingIncludesLabel: "Includes",
        sizeToySmall: "Toy / Small",
        sizeMedium: "Medium",
        sizeLarge: "Large",
        sizeExtraLarge: "Extra large",
        priceVaries: "Varies",
        pricingNoteLabel: "Important:",
        pricingNote: "Additional charges may apply depending on breed, size and coat condition.",
        pricingDetailTitle: "Detailed rates by size",
        pricingDetailText: "Quick guide with estimated duration by category. Final quote is confirmed based on coat condition and behavior.",
        pricingSmallTitle: "Small dogs",
        pricingSmallWeight: "Up to 20 pounds",
        pricingSmallBathMain: "Bath and blowout · $55",
            pricingSmallBathTime: "1 hour",
        pricingSmallFullMain: "Full service grooming · $75",
        pricingSmallFullTime: "1 hour 30 min",
            pricingSmallBath: "Bath and blowout · $55 · 1 h",
        pricingSmallFull: "Full service grooming · $75 · 1 h 30 min",
        pricingMediumTitle: "Medium dogs",
        pricingMediumWeight: "21 to 40 pounds",
        pricingMediumBathMain: "Bath and blowout · $65",
        pricingMediumBathTime: "1 hour",
        pricingMediumFullMain: "Full service grooming · $85",
        pricingMediumFullTime: "1 hour 30 min",
        pricingMediumBath: "Bath and blowout · $65 · 1 h",
        pricingMediumFull: "Full service grooming · $85 · 1 h 30 min",
        pricingLargeTitle: "Large dogs",
        pricingLargeWeight: "41 to 75 pounds",
        pricingLargeBathMain: "Bath and blowout · $85",
            pricingLargeBathTime: "1 hour",
        pricingLargeFullMain: "Full service grooming · $95",
        pricingLargeFullTime: "2 hours",
            pricingLargeBath: "Bath and blowout · $85 · 1 h",
        pricingLargeFull: "Full service grooming · $95 · 2 h",
        pricingDogBathIncludes: "Bath and blowout includes: brushing, bath, nail trim and grinding, ear cleaning and ear plucking.",
        pricingDogFullIncludes: "Full service grooming includes: body haircut, brushing, sanitary trim, nail trim and grinding, ear cleaning and ear plucking.",
        pricingCatsTitle: "Cat grooming",
        pricingCatsWeight: "Specialized feline care",
        pricingCatsMain: "Cat grooming · $95 · 2 h",
        pricingCatsKitty: "Kitten grooming from $75",
        pricingCatsAdult: "Adult grooming from $100",
        pricingCatsFullCut: "Full haircut · $120",
        pricingAddOnsTitle: "Add-ons",
        pricingAddon1: "Dematting from $30 (30 to 60 min)",
        pricingAddon2: "De-shedding from $30 (30 to 60 min)",
        pricingAddon3: "Teeth brushing $15",
        pricingAddon4: "Flea and tick treatment $30 (45 min)",
        pricingAddon5: "Non-anesthetic dental cleaning (NADC) for dogs and cats",
        portfolioKicker: "Portfolio",
        portfolioTitle: "Results",
        testimonialsKicker: "Testimonials",
        testimonialsTitle: "What Our Clients Say",
        testimonialsText: "Real reviews from families that already trusted Mr Paw Pet Grooming.",
        faqKicker: "Frequently asked questions",
        faqTitle: "FAQ before your appointment",
        faqQ1: "What is included in Full Service Grooming?",
        faqA1: "It includes bath, haircut, sanitary trim, nail trim, ear cleaning and final finishing based on your pet's needs.",
        faqQ2: "Do you groom both dogs and cats?",
        faqA2: "Yes. We work with both dogs and cats, adapting technique, timing and handling for each pet.",
        faqQ3: "How do I confirm availability for my location?",
        faqA3: "Message or call us to confirm availability and coordinate your appointment.",
        faqQ4: "How do I book an appointment?",
        faqA4: "Review the clauses in their section, then contact us by phone or WhatsApp to schedule.",
        faqQ5: "Can pricing change?",
        faqA5: "Yes. Final pricing may vary based on coat condition, size, behavior and special needs.",
        gallerySmall: "Small Dogs",
        galleryMedium: "Medium Dogs",
        galleryLarge: "Large Dogs",
        galleryCats: "Cats",
        beforeLabel: "Before",
        afterLabel: "After",
        beforeAfterTitle: "Before and after",
        viewFullGallery: "See full gallery",
        galleryPageEyebrow: "Full Portfolio",
        galleryPageTitle: "Gallery",
        galleryPageText: "In this gallery you can review real grooming results for dogs and cats, including haircut styles, finishing details, and coat transformations across different cases.",
        galleryPageBack: "Back to the 6 photos",
        galleryPageDocTitle: "Gallery | Mr Paw Pet Grooming",
        galleryPageMetaDescription: "Gallery of Mr Paw Pet Grooming.",
        aboutPageDocTitle: "About Us | Mr Paw Pet Grooming",
        aboutPageMetaDescription: "Learn more about the story, mission and values behind Mr Paw Pet Grooming.",
        aboutPageEyebrow: "About Us",
        aboutPageTitle: "Behind every grooming session there is real care, technique and love for animals.",
        aboutPageText: "Mr Paw Pet Grooming was created to deliver a premium, friendly and stress-free mobile grooming experience for pets and families.",
        aboutPagePrimaryCta: "Read clauses",
        aboutMissionKicker: "Mission",
        aboutMissionTitle: "Care for pets with professional, human and unrushed service.",
        aboutMissionText: "We work so every appointment becomes a positive experience. We adapt each service to your pet's personality and needs, prioritizing wellbeing, hygiene and safety.",
        aboutVisionKicker: "Vision",
        aboutVisionTitle: "To be the most trusted mobile grooming service in the area.",
        aboutVisionText: "We want every family to associate Mr Paw with visible results, respectful treatment and a smooth experience from booking to handoff.",
        aboutValuesKicker: "Our values",
        aboutValuesTitle: "How we work every day",
        aboutValue1Title: "Respect for every pet",
        aboutValue1Text: "Every pet has its own rhythm. We take the time to build trust and avoid unnecessary stress.",
        aboutValue2Title: "Transparency",
        aboutValue2Text: "We explain each service before starting and keep you informed of any adjustment based on coat condition or behavior.",
        aboutValue3Title: "Consistent quality",
        aboutValue3Text: "We use professional-grade techniques and products to ensure clean, aesthetic and healthy finishes.",
        aboutJourneyKicker: "Our journey",
        aboutJourneyTitle: "A path built on trust from real clients",
        aboutJourneyStep1Title: "Local beginning",
        aboutJourneyStep1Text: "We started by serving nearby families with a personal approach and consistent outcomes.",
        aboutJourneyStep2Title: "Word-of-mouth growth",
        aboutJourneyStep2Text: "Recommendations from happy clients helped us grow organically in the community.",
        aboutJourneyStep3Title: "Premium mobile service",
        aboutJourneyStep3Text: "Today we deliver a more complete, convenient and professional experience for dogs and cats.",
        aboutStatsTitle: "What defines us",
        aboutStats1: "Personalized attention in every appointment",
        aboutStats2: "Calm one-to-one approach for each pet",
        aboutStats3: "Total convenience right at your doorstep",
        aboutStatsCta: "Talk to us",
        bookingKicker: "Clauses",
        bookingTitle: "Service clauses",
        bookingText: "This is a read-only section. Here you can review the service conditions before scheduling.",
        bookingCardTitle: "Pet Grooming Release Form",
        bookingCardText: "Your pet's well being is a top priority to us. We want to assure you that every effort will be taken to make your pet's grooming session as pleasant as possible.",
        bookingIntro: "Due to the unpredictable behavior of animals, unexpected situations may arise.",
        riskTitle: "Important risk notes",
        risk1: "Medical Condition: Occasionally, grooming can expose a hidden medical problem or aggravate a current one. This can occur during or after grooming.",
        risk2: "Senior Pet: I understand that senior pets are fragile and may have a greater chance of injury.",
        risk3: "Fuzzy Pet: Because my pet is severely tangled and/or matted, it is at greater risk of injury. All precautions will be taken by the groomer; however, problems occasionally arise, during or after grooming, such as nicks and clipper irritation.",
        paymentTitle: "Payment",
        payment1: "I understand that due to the nature of pet grooming, all quoted prices prior to actually grooming my pet may vary. Final price will depend on the temperament of each pet and the condition of its coat. Upon physical inspection of my pet by the groomer, a price will be provided. Extra charges may apply for pets that are matted and/or difficult to manage. However, price changes will be informed to me either by a phone call or text message.",
        payment2: "I understand Mr Paw Pet Grooming Corp has the right to refuse service to me and my pet at any time for any reason.",
        liabilityTitle: "Liability",
        liability1: "I (owner/parent) understand that if my pet has a history of aggression or biting, Mr Paw Pet Grooming Corp reserves the right to refuse service and all bites will be reported to the local authorities as required by law.",
        liability2: "I understand that I am liable for any medical care expenses and damages that result from injuries caused by my pet.",
        liability3: "I expressly waive and relinquish any and all claims against Mr Paw Pet Grooming Corp, except for those arising from proven negligence on the part of Mr Paw Pet Grooming Corp.",
        liability4: "I have disclosed to Mr Paw Pet Grooming Corp all known dangers associated with my pet.",
        liability6: "If any medical problems develop while my pet is in the care of Mr Paw Pet Grooming Corp, I authorize Mr Paw Pet Grooming Corp to do whatever is necessary for the safety, health and well being of my pet. Further, I assume full financial responsibility for any and all expenses incurred.",
        acknowledgementText: "I have read all of the information on this document concerning risks, liability and payment requirements and agree and comply.",
        contactKicker: "Contact",
        contactTitle: "Phone, email, social media and map",
        contactLead: "We're here to help. Write, call, or find us on social media.",
        contactBusiness: "Project",
        contactPerson: "Groomer",
        contactPhone: "Phone",
        contactEmail: "Email",
        contactArea: "Service area",
        contactAreaValue: "Sunny Isles Beach, Aventura, Bal Harbour, Bay Harbor Islands, Miami Beach, North Miami Beach, Hallandale and Hollywood",
        contactHours: "Hours",
        contactHoursValue: "Daily: 8 a.m.\u20137 p.m.",
        serviceMapTitle: "Mr Paw service map",
        socialNavLabel: "Social media",
        facebookAriaLabel: "View Facebook",
        instagramAriaLabel: "View Instagram",
        mapsAriaLabel: "Open Google Maps",
        whatsappAriaLabel: "Contact on WhatsApp",
        facebookTitle: "Facebook",
        instagramTitle: "Instagram",
        mapsTitle: "Google Maps",
        whatsappTitle: "WhatsApp",
        galleryResultAltTemplate: "Grooming result {n}",
        beforeAltTemplate: "Before {n}",
        afterAltTemplate: "After {n}",
        fullServicePricingLabel: "Full service grooming pricing",
        bathBlowoutPricingLabel: "Bath and blowout pricing",
        footerTagline: "Mobile Grooming for Dogs and Cats",
        welcomePopupKicker: "Welcome to Mr Paw",
        welcomePopupTitle: "Before scheduling",
        welcomePopupText: "Please remember to read the service clauses before booking your appointment.",
        welcomePopupReadClauses: "Read clauses",
        welcomePopupContinue: "Continue browsing",
        welcomePopupCloseAria: "Close welcome notice",
        lightboxDialogAria: "Expanded gallery image",
        lightboxCloseAria: "Close expanded image",
        openImageAria: "Open expanded image"
    }
};

translations.ru = {
    mainPageDocTitle: "Mr Paw Pet Grooming | Мобильный груминг для собак и кошек",
    mainPageMetaDescription: "Mr Paw Pet Grooming: мобильный груминг для собак и кошек. Галерея, запись и прямой контакт.",
    topContactLabel: "Контакт",
    languageSelectorLabel: "Выбор языка",
    brandHomeLabel: "Перейти на главную Mr Paw",
    brandLogoAlt: "Логотип Mr Paw",
    brandTagline: "Груминг питомцев",
    menuOpenLabel: "Открыть меню",
    menuCloseLabel: "Закрыть меню",
    navHome: "Главная",
    navAbout: "Кто такой Mr Paw",
    navAboutPage: "О нас",
    navServices: "Услуги",
    navPortfolio: "Галерея",
    navForm: "Записаться",
    navTestimonials: "Отзывы",
    navFaq: "FAQ",
    navBooking: "Условия",
    navContact: "Контакт",
    formPageDocTitle: "Форма | Mr Paw Pet Grooming",
    formPageMetaDescription: "Заполните форму питомца и примите условия перед записью.",
    formPageEyebrow: "Форма",
    formPageTitle: "Расскажите о питомце до визита.",
    formPageText: "Заполните данные и примите release form. Мы получим все в WhatsApp и подтвердим запись.",
    formInfoKicker: "Данные питомца",
    formInfoTitle: "Информация для записи",
    formOwnerLegend: "Владелец",
    formOwnerName: "Полное имя",
    formOwnerNamePlaceholder: "Ivan Petrov",
    formOwnerPhone: "Телефон",
    formOwnerPhonePlaceholder: "305-000-0000",
    formOwnerAddress: "Адрес обслуживания",
    formOwnerAddressPlaceholder: "123 Ocean Dr, Sunny Isles Beach, FL",
    formPetLegend: "Питомец",
    formPetName: "Имя питомца",
    formPetNamePlaceholder: "Buddy",
    formPetSpecies: "Вид",
    formPetSpeciesDefault: "Выберите...",
    formPetSpeciesDog: "Собака",
    formPetSpeciesCat: "Кошка",
    formPetSpeciesOther: "Другое",
    formPetBreed: "Порода",
    formPetBreedPlaceholder: "Golden Retriever",
    formPetAge: "Возраст",
    formPetAgePlaceholder: "3 года",
    formPetWeight: "Примерный вес (lbs)",
    formPetWeightPlaceholder: "25",
    formPetService: "Нужная услуга",
    formPetServiceDefault: "Выберите...",
    formServiceFull: "Полный груминг",
    formServiceBath: "Купание и сушка",
    formServiceCut: "Стрижка и стиль",
    formServiceNail: "Подрезка когтей",
    formPetNotes: "Проблемы со здоровьем, аллергии или поведенческие заметки",
    formPetNotesPlaceholder: "например: чувствительная кожа, боится фена...",
    formAcceptLabel: "Я прочитал(а) и принимаю условия выше.",
    formErrorMsg: "Заполните обязательные поля и примите условия.",
    formSubmitBtn: "Отправить в WhatsApp",
    formWaHeader: "Mr Paw Pet Grooming - Форма",
    formWaOwner: "Владелец",
    formWaPet: "Питомец",
    formWaName: "Имя",
    formWaPhone: "Телефон",
    formWaAddress: "Адрес",
    formWaSpecies: "Вид",
    formWaBreed: "Порода",
    formWaAge: "Возраст",
    formWaWeight: "Вес",
    formWaService: "Услуга",
    formWaNotes: "Заметки",
    formWaAccepted: "Условия и release form приняты.",
    heroEyebrow: "Мобильный груминг для собак и кошек",
    heroTitle: "Мобильный груминг для питомцев №1 в Sunny Isles Beach.",
    heroText: "В Mr Paw Pet Grooming мы предлагаем премиальный мобильный груминг для собак и кошек. Мы приезжаем к вашей двери, чтобы обеспечить удобный, безопасный и безстрессовый опыт.",
    heroCtaMain: "Читать условия",
    heroCtaCall: "Позвонить сейчас",
    heroPoint1: "Профессиональный уход прямо у вашей двери",
    heroPoint2: "Персональный сервис от Леона",
    heroPoint3: "Выездной сервис на дом",
    heroCardTitle: "Кратко о проекте",
    heroCardCompany: "Компания:",
    heroCardContact: "Контакт:",
    heroCardPhone: "Телефон:",
    heroCardGoal: "Цель:",
    aboutKicker: "Наша суть",
    aboutTitle: "Кто такой",
    aboutText1: "Mr Paw Pet Grooming появился из искренней любви к животным и идеи предлагать мобильный груминг, который ощущается как заботливый, комфортный и премиальный для каждой семьи.",
    aboutText2: "Леон заботится о каждом питомце как о своем: с терпением, профессиональной техникой и спокойной энергией, которая создает доверие с первой минуты.",
    aboutHighlight: "Ваш питомец выглядит прекрасно, чувствует себя лучше, а вы получаете опыт без стресса, без поездок и с полностью персонализированным подходом.",
    pillar1Title: "Доверие",
    pillar1Text: "Мы объясняем каждый шаг и обеспечиваем теплый, ясный и уважительный подход с первого дня.",
    pillar2Title: "Профессионализм",
    pillar2Text: "Инструменты, гигиена и качество финиша профессионального уровня для заметного результата при каждом визите.",
    pillar3Title: "Спокойствие",
    pillar3Text: "Меньше шума, меньше тревоги и больше комфорта, когда груминг проходит в привычной среде вашего питомца.",
    whyChooseKicker: "Доверие, которое видно",
    whyChooseTitle: "Почему владельцы питомцев выбирают нас?",
    whyChooseLead: "Потому что мы сочетаем человеческое отношение, реальный опыт и заметные результаты в каждом выездном сеансе груминга.",
    whyChoosePoint1: "Спокойный персональный подход, чтобы снизить стресс питомца.",
    whyChoosePoint2: "Пунктуальность и понятная коммуникация до, во время и после сервиса.",
    whyChoosePoint3: "Премиальные продукты и строгая гигиена каждого инструмента.",
    whyChoosePoint4: "Максимальное удобство: профессиональный груминг прямо у вашей двери.",
    whyChoosePetAlt: "Счастливая собака Mr Paw",
    whyChooseTextAlt: "Mr Paw",
    servicesKicker: "Услуги",
    servicesTitle: "Основные услуги",
    service1Title: "Полный груминг",
    service1Text: "Купание, стрижка, подрезка когтей, чистка ушей и финальные детали.",
    service2Title: "Купание и сушка",
    service2Text: "Глубокая очистка и профессиональная сушка для более здоровой шерсти.",
    service3Title: "Стрижка и стиль",
    service3Text: "Индивидуальная стрижка с учетом породы, шерсти и образа жизни.",
    service4Title: "Груминг кошек",
    service4Text: "Специализированный сервис для кошек с мягким и безопасным обращением.",
    service5Title: "Дополнительные услуги",
    service5Text: "• Распутывание колтунов\n• Удаление подшерстка\n• Чистка зубов\n• Обработка от блох и клещей\n• Чистка зубов без анестезии (NADC) для собак и кошек",
    service6Title: "Премиальные продукты",
    service6Text: "Премиальные гипоаллергенные средства для чувствительной кожи и шерсти.",
    pricingKicker: "Гид по ценам",
    pricingTitle: "Цены на груминг",
    pricingText: "Ориентировочные тарифы по услуге и размеру. Финальная цена может меняться в зависимости от состояния шерсти и индивидуальных потребностей питомца.",
    pricingCard1Title: "Полный груминг",
    pricingCard1Includes: "Стрижка корпуса, расчесывание, гигиеническая стрижка, подрезка и шлифовка когтей, выщипывание и чистка ушей, анальные железы.",
    pricingCard2Title: "Купание и сушка",
    pricingCard2Includes: "Расчесывание, купание, подрезка и шлифовка когтей, выщипывание и чистка ушей, анальные железы.",
    pricingIncludesLabel: "Включает",
    sizeToySmall: "Toy / Маленький",
    sizeMedium: "Средний",
    sizeLarge: "Большой",
    sizeExtraLarge: "Очень большой",
    priceVaries: "По договоренности",
    pricingNoteLabel: "Важно:",
    pricingNote: "Может взиматься дополнительная плата в зависимости от породы, размера и состояния шерсти.",
    pricingDetailTitle: "Подробные тарифы по размеру и виду",
    pricingDetailText: "Краткий гид с примерной длительностью по категориям. Финальная стоимость подтверждается по состоянию шерсти и поведению.",
    pricingSmallTitle: "Маленькие собаки",
    pricingSmallWeight: "До 20 фунтов",
    pricingSmallBathMain: "Купание и сушка · $55",
        pricingSmallBathTime: "1 час",
    pricingSmallFullMain: "Полный груминг · $75",
    pricingSmallFullTime: "1 час 30 мин",
        pricingSmallBath: "Купание и сушка · $55 · 1 ч",
    pricingSmallFull: "Полный груминг · $75 · 1 ч 30 мин",
    pricingMediumTitle: "Средние собаки",
    pricingMediumWeight: "21-40 фунтов",
    pricingMediumBathMain: "Купание и сушка · $65",
    pricingMediumBathTime: "1 час",
    pricingMediumFullMain: "Полный груминг · $85",
    pricingMediumFullTime: "1 час 30 мин",
    pricingMediumBath: "Купание и сушка · $65 · 1 ч",
    pricingMediumFull: "Полный груминг · $85 · 1 ч 30 мин",
    pricingLargeTitle: "Большие собаки",
    pricingLargeWeight: "41-75 фунтов",
    pricingLargeBathMain: "Купание и сушка · $85",
        pricingLargeBathTime: "1 час",
    pricingLargeFullMain: "Полный груминг · $95",
    pricingLargeFullTime: "2 часа",
        pricingLargeBath: "Купание и сушка · $85 · 1 ч",
    pricingLargeFull: "Полный груминг · $95 · 2 ч",
    pricingDogBathIncludes: "Купание и сушка включает: расчесывание, купание, подрезку и шлифовку когтей, чистку и выщипывание ушей.",
    pricingDogFullIncludes: "Полный груминг включает: стрижку корпуса, расчесывание, гигиеническую стрижку, подрезку и шлифовку когтей, чистку и выщипывание ушей.",
    pricingCatsTitle: "Груминг кошек",
    pricingCatsWeight: "Специализированный уход за кошками",
    pricingCatsMain: "Груминг кошек · $95 · 2 ч",
    pricingCatsKitty: "Груминг котенка от $75",
    pricingCatsAdult: "Груминг взрослой кошки от $100",
    pricingCatsFullCut: "Полная стрижка · $120",
    pricingAddOnsTitle: "Дополнительно",
    pricingAddon1: "Распутывание колтунов от $30 (30-60 мин)",
    pricingAddon2: "Удаление подшерстка от $30 (30-60 мин)",
    pricingAddon3: "Чистка зубов $15",
    pricingAddon4: "Обработка от блох и клещей $30 (45 мин)",
    pricingAddon5: "Чистка зубов без анестезии (NADC) для собак и кошек",
    portfolioKicker: "Портфолио",
    portfolioTitle: "Результаты",
    testimonialsKicker: "Отзывы",
    testimonialsTitle: "Что говорят наши клиенты",
    testimonialsText: "Реальные отзывы семей, которые уже доверили Mr Paw Pet Grooming.",
    faqKicker: "Часто задаваемые вопросы",
    faqTitle: "FAQ перед записью",
    faqQ1: "Что входит в полный груминг?",
    faqA1: "Он включает купание, стрижку, санитарную стрижку, подрезку когтей, чистку ушей и финальную обработку с учетом потребностей питомца.",
    faqQ2: "Вы работаете и с собаками, и с кошками?",
    faqA2: "Да. Мы работаем и с собаками, и с кошками, адаптируя технику, время и подход к каждому питомцу.",
    faqQ3: "Как подтвердить доступность для моего района?",
    faqA3: "Напишите или позвоните нам, чтобы подтвердить доступность и согласовать визит.",
    faqQ4: "Как записаться?",
    faqA4: "Ознакомьтесь с условиями в соответствующем разделе, затем свяжитесь с нами по телефону или WhatsApp для записи.",
    faqQ5: "Может ли цена измениться?",
    faqA5: "Да. Финальная цена может зависеть от состояния шерсти, размера, поведения и особых потребностей.",
    gallerySmall: "Маленькие собаки",
    galleryMedium: "Средние собаки",
    galleryLarge: "Большие собаки",
    galleryCats: "Кошки",
    beforeLabel: "До",
    afterLabel: "После",
    beforeAfterTitle: "До и после",
    viewFullGallery: "Смотреть полную галерею",
    galleryPageEyebrow: "Полное портфолио",
    galleryPageTitle: "Галерея",
    galleryPageText: "В этой галерее вы можете увидеть реальные результаты груминга собак и кошек, включая стили стрижек, детали финиша и преображения шерсти в разных случаях.",
    galleryPageBack: "Назад к 6 фото",
    galleryPageDocTitle: "Галерея | Mr Paw Pet Grooming",
    galleryPageMetaDescription: "Галерея Mr Paw Pet Grooming.",
    aboutPageDocTitle: "О нас | Mr Paw Pet Grooming",
    aboutPageMetaDescription: "Узнайте больше об истории, миссии и ценностях Mr Paw Pet Grooming.",
    aboutPageEyebrow: "О нас",
    aboutPageTitle: "За каждым сеансом груминга стоят настоящая забота, техника и любовь к животным.",
    aboutPageText: "Mr Paw Pet Grooming создан, чтобы давать премиальный, дружелюбный и безстрессовый мобильный груминг для питомцев и семей.",
    aboutPagePrimaryCta: "Читать условия",
    aboutMissionKicker: "Миссия",
    aboutMissionTitle: "Заботиться о питомцах профессионально, по-человечески и без спешки.",
    aboutMissionText: "Мы работаем так, чтобы каждый визит был позитивным опытом. Мы адаптируем услугу под характер и потребности вашего питомца, ставя в приоритет комфорт, гигиену и безопасность.",
    aboutVisionKicker: "Видение",
    aboutVisionTitle: "Быть самым надежным выездным сервисом груминга в районе.",
    aboutVisionText: "Мы хотим, чтобы каждая семья связывала Mr Paw с заметным результатом, уважительным отношением и комфортным опытом от записи до завершения услуги.",
    aboutValuesKicker: "Наши ценности",
    aboutValuesTitle: "Как мы работаем каждый день",
    aboutValue1Title: "Уважение к каждому питомцу",
    aboutValue1Text: "У каждого питомца свой ритм. Мы уделяем время, чтобы выстроить доверие и избегать лишнего стресса.",
    aboutValue2Title: "Прозрачность",
    aboutValue2Text: "Мы объясняем услугу до начала и сообщаем о любых корректировках по состоянию шерсти или поведению.",
    aboutValue3Title: "Стабильное качество",
    aboutValue3Text: "Мы используем профессиональные техники и продукты, чтобы обеспечивать чистый, эстетичный и здоровый результат.",
    aboutJourneyKicker: "Наша история",
    aboutJourneyTitle: "Путь, построенный на доверии реальных клиентов",
    aboutJourneyStep1Title: "Локальный старт",
    aboutJourneyStep1Text: "Мы начали с обслуживания близлежащих семей с персональным подходом и стабильным результатом.",
    aboutJourneyStep2Title: "Рост по рекомендациям",
    aboutJourneyStep2Text: "Рекомендации довольных клиентов помогли нам органично расти в сообществе.",
    aboutJourneyStep3Title: "Премиальный выездной сервис",
    aboutJourneyStep3Text: "Сегодня мы предлагаем более полный, удобный и профессиональный сервис для собак и кошек.",
    aboutStatsTitle: "Что нас определяет",
    aboutStats1: "Персональное внимание на каждом визите",
    aboutStats2: "Спокойный формат один на один для каждого питомца",
    aboutStats3: "Полный комфорт прямо у вашей двери",
    aboutStatsCta: "Свяжитесь с нами",
    bookingKicker: "Условия",
    bookingTitle: "Условия сервиса",
    bookingText: "Это раздел только для чтения. Здесь вы можете ознакомиться с условиями перед записью.",
    bookingCardTitle: "Обязательное чтение условий",
    bookingCardText: "Пожалуйста, внимательно прочитайте все информационные пункты:",
    term1: "Я подтверждаю, что моего питомца можно безопасно обслуживать.",
    term2: "Я принимаю, что финальная цена может изменяться в зависимости от состояния шерсти и поведения.",
    term3: "Я обязуюсь сообщить об аллергиях, медицинских состояниях или особых потребностях.",
    term4: "Я принимаю политику отмены и изменения расписания.",
    term5: "Я разрешаю связаться со мной по телефону, SMS или WhatsApp для подтверждения записи.",
    contactKicker: "Контакт",
    contactTitle: "Телефон, почта, соцсети и карта",
    contactLead: "Мы готовы помочь. Напишите, позвоните или найдите нас в соцсетях.",
    contactBusiness: "Проект",
    contactPerson: "Грумер",
    contactPhone: "Телефон",
    contactEmail: "Эл. почта",
    contactArea: "Зона обслуживания",
    contactAreaValue: "Sunny Isles Beach, Aventura, Bal Harbour, Bay Harbor Islands, Miami Beach, North Miami Beach, Hallandale и Hollywood",
    contactHours: "Часы работы",
    contactHoursValue: "Ежедневно: 8:00\u201319:00",
    serviceMapTitle: "Карта зоны обслуживания Mr Paw",
    socialNavLabel: "Социальные сети",
    facebookAriaLabel: "Открыть Facebook",
    instagramAriaLabel: "Открыть Instagram",
    mapsAriaLabel: "Открыть Google Maps",
    whatsappAriaLabel: "Связаться в WhatsApp",
    facebookTitle: "Facebook",
    instagramTitle: "Instagram",
    mapsTitle: "Google Maps",
    whatsappTitle: "WhatsApp",
    galleryResultAltTemplate: "Результат груминга {n}",
    beforeAltTemplate: "До {n}",
    afterAltTemplate: "После {n}",
    fullServicePricingLabel: "Цены на полный груминг",
    bathBlowoutPricingLabel: "Цены на купание и сушку",
    footerTagline: "Мобильный груминг для собак и кошек",
    welcomePopupKicker: "Добро пожаловать в Mr Paw",
    welcomePopupTitle: "Перед записью",
    welcomePopupText: "Пожалуйста, прочитайте условия сервиса перед бронированием визита.",
    welcomePopupReadClauses: "Читать условия",
    welcomePopupContinue: "Продолжить просмотр",
    welcomePopupCloseAria: "Закрыть приветственное окно",
    lightboxDialogAria: "Увеличенное изображение из галереи",
    lightboxCloseAria: "Закрыть увеличенное изображение",
    openImageAria: "Открыть увеличенное изображение"
};

translations.pt = {
    mainPageDocTitle: "Mr Paw Pet Grooming | Grooming movel para caes e gatos",
    mainPageMetaDescription: "Mr Paw Pet Grooming: grooming movel para caes e gatos. Galeria, agendamentos e contato direto.",
    topContactLabel: "Contato",
    languageSelectorLabel: "Seletor de idioma",
    brandHomeLabel: "Ir para a pagina inicial da Mr Paw",
    brandLogoAlt: "Logo da Mr Paw",
    brandTagline: "Pet Grooming",
    menuOpenLabel: "Abrir menu",
    menuCloseLabel: "Fechar menu",
    navHome: "Inicio",
    navAbout: "Quem e Mr Paw",
    navAboutPage: "Sobre nos",
    navServices: "Servicos",
    navPortfolio: "Galeria",
    navForm: "Agendar",
    navTestimonials: "Depoimentos",
    navFaq: "FAQ",
    navBooking: "Clausulas",
    navContact: "Contato",
    formPageDocTitle: "Formulario | Mr Paw Pet Grooming",
    formPageMetaDescription: "Preencha o formulario do seu pet e aceite os termos antes de agendar.",
    formPageEyebrow: "Formulario",
    formPageTitle: "Conte sobre seu pet antes do atendimento.",
    formPageText: "Preencha os dados e aceite o release form. Receberemos tudo pelo WhatsApp para confirmar o agendamento.",
    formInfoKicker: "Dados do pet",
    formInfoTitle: "Informacoes para agendar",
    formOwnerLegend: "Tutor",
    formOwnerName: "Nome completo",
    formOwnerNamePlaceholder: "Maria Silva",
    formOwnerPhone: "Telefone",
    formOwnerPhonePlaceholder: "305-000-0000",
    formOwnerAddress: "Endereco de servico",
    formOwnerAddressPlaceholder: "123 Ocean Dr, Sunny Isles Beach, FL",
    formPetLegend: "Pet",
    formPetName: "Nome do pet",
    formPetNamePlaceholder: "Buddy",
    formPetSpecies: "Especie",
    formPetSpeciesDefault: "Selecione...",
    formPetSpeciesDog: "Cao",
    formPetSpeciesCat: "Gato",
    formPetSpeciesOther: "Outro",
    formPetBreed: "Raca",
    formPetBreedPlaceholder: "Golden Retriever",
    formPetAge: "Idade",
    formPetAgePlaceholder: "3 anos",
    formPetWeight: "Peso aproximado (lbs)",
    formPetWeightPlaceholder: "25",
    formPetService: "Servico solicitado",
    formPetServiceDefault: "Selecione...",
    formServiceFull: "Grooming completo",
    formServiceBath: "Banho e secagem",
    formServiceCut: "Tosa e estilizacao",
    formServiceNail: "Corte de unhas",
    formPetNotes: "Problemas de saude, alergias ou observacoes de comportamento",
    formPetNotesPlaceholder: "ex: pele sensivel, medo de secador...",
    formAcceptLabel: "Li e aceito os termos e condicoes acima.",
    formErrorMsg: "Preencha os campos obrigatorios e aceite os termos.",
    formSubmitBtn: "Enviar por WhatsApp",
    formWaHeader: "Mr Paw Pet Grooming - Formulario",
    formWaOwner: "Tutor",
    formWaPet: "Pet",
    formWaName: "Nome",
    formWaPhone: "Telefone",
    formWaAddress: "Endereco",
    formWaSpecies: "Especie",
    formWaBreed: "Raca",
    formWaAge: "Idade",
    formWaWeight: "Peso",
    formWaService: "Servico",
    formWaNotes: "Observacoes",
    formWaAccepted: "Termos e release form aceitos.",
    heroEyebrow: "Grooming movel para caes e gatos",
    heroTitle: "O grooming movel para pets #1 em Sunny Isles Beach.",
    heroText: "Na Mr Paw Pet Grooming oferecemos grooming movel premium para caes e gatos. Vamos ate a sua porta para uma experiencia comoda, segura e sem estresse.",
    heroCtaMain: "Ler clausulas",
    heroCtaCall: "Ligar agora",
    heroPoint1: "Cuidado profissional na porta da sua casa",
    heroPoint2: "Atendimento personalizado com Leon",
    heroPoint3: "Servico movel em domicilio",
    heroCardTitle: "Resumo do negocio",
    heroCardCompany: "Empresa:",
    heroCardContact: "Contato:",
    heroCardPhone: "Telefone:",
    heroCardGoal: "Objetivo:",
    aboutKicker: "Nossa essencia",
    aboutTitle: "Quem e",
    aboutText1: "A Mr Paw Pet Grooming nasceu do amor verdadeiro pelos animais e da visao de oferecer um grooming movel humano, confortavel e premium para cada familia.",
    aboutText2: "Leon cuida de cada pet como se fosse dele: com paciencia, tecnica profissional e uma energia calma que gera confianca desde o primeiro minuto.",
    aboutHighlight: "Seu pet fica incrivel, se sente melhor, e voce vive uma experiencia sem estresse, sem deslocamentos e com atendimento totalmente personalizado.",
    pillar1Title: "Confianca",
    pillar1Text: "Explicamos cada etapa e oferecemos um atendimento proximo, claro e respeitoso desde o inicio.",
    pillar2Title: "Profissionalismo",
    pillar2Text: "Ferramentas, higiene e acabamento de alto nivel para resultados visiveis em cada visita.",
    pillar3Title: "Tranquilidade",
    pillar3Text: "Menos ruido, menos ansiedade e mais bem-estar ao atender seu pet no ambiente seguro dele.",
    whyChooseKicker: "Confianca visivel",
    whyChooseTitle: "Por que os tutores escolhem a gente?",
    whyChooseLead: "Porque unimos atendimento humano, experiencia real e resultados visiveis em cada agendamento de grooming movel.",
    whyChoosePoint1: "Atendimento personalizado e calmo para reduzir o estresse do seu pet.",
    whyChoosePoint2: "Pontualidade e comunicacao clara antes, durante e depois do servico.",
    whyChoosePoint3: "Produtos premium e higiene rigorosa em cada ferramenta.",
    whyChoosePoint4: "Comodidade total: grooming profissional direto na sua porta.",
    whyChoosePetAlt: "Cachorro feliz da Mr Paw",
    whyChooseTextAlt: "Mr Paw",
    servicesKicker: "Servicos",
    servicesTitle: "Principais servicos que oferecemos",
    service1Title: "Grooming completo",
    service1Text: "Banho, tosa, corte de unhas, limpeza de ouvidos e acabamento final.",
    service2Title: "Banho e secagem",
    service2Text: "Limpeza profunda e secagem profissional para uma pelagem mais saudavel.",
    service3Title: "Tosa e estilizacao",
    service3Text: "Corte personalizado adaptado a raca, pelagem e estilo de vida.",
    service4Title: "Grooming para gatos",
    service4Text: "Servico especializado para gatos com manejo gentil e seguro.",
    service5Title: "Adicionais",
    service5Text: "• Desembolo\n• Retirada de subpelo\n• Escovacao de dentes\n• Tratamento contra pulgas e carrapatos\n• Limpeza dental sem anestesia (NADC) para caes e gatos",
    service6Title: "Produtos premium",
    service6Text: "Produtos premium hipoalergenicos para peles e pelagens sensiveis.",
    pricingKicker: "Guia de precos",
    pricingTitle: "Precos de grooming",
    pricingText: "Tarifas estimadas por servico e porte. O valor final pode variar conforme a condicao da pelagem e as necessidades especificas do seu pet.",
    pricingCard1Title: "Grooming completo",
    pricingCard1Includes: "Tosa corporal, escovacao, tosa higienica, corte e lixamento de unhas, depilacao e limpeza de ouvidos, glandulas anais.",
    pricingCard2Title: "Banho e secagem",
    pricingCard2Includes: "Escovacao, banho, corte e lixamento de unhas, depilacao e limpeza de ouvidos, glandulas anais.",
    pricingIncludesLabel: "Inclui",
    sizeToySmall: "Toy / Pequeno",
    sizeMedium: "Medio",
    sizeLarge: "Grande",
    sizeExtraLarge: "Extra grande",
    priceVaries: "Varia",
    pricingNoteLabel: "Importante:",
    pricingNote: "Cobrancas adicionais podem ser aplicadas conforme raca, porte e condicao da pelagem.",
    pricingDetailTitle: "Tarifas detalhadas por porte e especie",
    pricingDetailText: "Guia rapido com duracao estimada por categoria. O valor final e confirmado conforme condicao da pelagem e comportamento.",
    pricingSmallTitle: "Caes pequenos",
    pricingSmallWeight: "Ate 20 libras",
    pricingSmallBathMain: "Banho e secagem · $55",
        pricingSmallBathTime: "1 hora",
    pricingSmallFullMain: "Grooming completo · $75",
    pricingSmallFullTime: "1 hora 30 min",
        pricingSmallBath: "Banho e secagem · $55 · 1 h",
    pricingSmallFull: "Grooming completo · $75 · 1 h 30 min",
    pricingMediumTitle: "Caes medios",
    pricingMediumWeight: "21 a 40 libras",
    pricingMediumBathMain: "Banho e secagem · $65",
    pricingMediumBathTime: "1 hora",
    pricingMediumFullMain: "Grooming completo · $85",
    pricingMediumFullTime: "1 hora 30 min",
    pricingMediumBath: "Banho e secagem · $65 · 1 h",
    pricingMediumFull: "Grooming completo · $85 · 1 h 30 min",
    pricingLargeTitle: "Caes grandes",
    pricingLargeWeight: "41 a 75 libras",
    pricingLargeBathMain: "Banho e secagem · $85",
        pricingLargeBathTime: "1 hora",
    pricingLargeFullMain: "Grooming completo · $95",
    pricingLargeFullTime: "2 horas",
        pricingLargeBath: "Banho e secagem · $85 · 1 h",
    pricingLargeFull: "Grooming completo · $95 · 2 h",
    pricingDogBathIncludes: "Banho e secagem inclui: escovacao, banho, corte e lixamento de unhas, limpeza e depilacao de ouvidos.",
    pricingDogFullIncludes: "Grooming completo inclui: tosa corporal, escovacao, tosa higienica, corte e lixamento de unhas, limpeza e depilacao de ouvidos.",
    pricingCatsTitle: "Grooming para gatos",
    pricingCatsWeight: "Cuidado felino especializado",
    pricingCatsMain: "Grooming para gatos · $95 · 2 h",
    pricingCatsKitty: "Grooming para filhotes a partir de $75",
    pricingCatsAdult: "Grooming para adultos a partir de $100",
    pricingCatsFullCut: "Tosa completa · $120",
    pricingAddOnsTitle: "Adicionais",
    pricingAddon1: "Desembolo a partir de $30 (30 a 60 min)",
    pricingAddon2: "Retirada de subpelo a partir de $30 (30 a 60 min)",
    pricingAddon3: "Escovacao de dentes $15",
    pricingAddon4: "Tratamento contra pulgas e carrapatos $30 (45 min)",
    pricingAddon5: "Limpeza dental sem anestesia (NADC) para caes e gatos",
    portfolioKicker: "Portifolio",
    portfolioTitle: "Resultados",
    testimonialsKicker: "Depoimentos",
    testimonialsTitle: "O que nossos clientes dizem",
    testimonialsText: "Avaliacoes reais de familias que ja confiaram na Mr Paw Pet Grooming.",
    faqKicker: "Perguntas frequentes",
    faqTitle: "FAQ antes do seu agendamento",
    faqQ1: "O que esta incluido no grooming completo?",
    faqA1: "Inclui banho, tosa, corte sanitário, corte de unhas, limpeza de ouvidos e acabamento final conforme as necessidades do seu pet.",
    faqQ2: "Vocês atendem caes e gatos?",
    faqA2: "Sim. Trabalhamos com caes e gatos, adaptando tecnica, tempo e manejo para cada pet.",
    faqQ3: "Como confirmo disponibilidade para minha localizacao?",
    faqA3: "Envie uma mensagem ou ligue para confirmar disponibilidade e combinar seu atendimento.",
    faqQ4: "Como faco um agendamento?",
    faqA4: "Revise as clausulas na secao correspondente e depois fale com a gente por telefone ou WhatsApp para agendar.",
    faqQ5: "O preco pode mudar?",
    faqA5: "Sim. O valor final pode variar conforme condicao da pelagem, porte, comportamento e necessidades especiais.",
    gallerySmall: "Caes pequenos",
    galleryMedium: "Caes medios",
    galleryLarge: "Caes grandes",
    galleryCats: "Gatos",
    beforeLabel: "Antes",
    afterLabel: "Depois",
    beforeAfterTitle: "Antes e depois",
    viewFullGallery: "Ver galeria completa",
    galleryPageEyebrow: "Portifolio completo",
    galleryPageTitle: "Galeria",
    galleryPageText: "Nesta galeria voce pode ver resultados reais de grooming para caes e gatos, incluindo estilos de tosa, detalhes de acabamento e transformacoes de pelagem em diferentes casos.",
    galleryPageBack: "Voltar para as 6 fotos",
    galleryPageDocTitle: "Galeria | Mr Paw Pet Grooming",
    galleryPageMetaDescription: "Galeria da Mr Paw Pet Grooming.",
    aboutPageDocTitle: "Sobre nos | Mr Paw Pet Grooming",
    aboutPageMetaDescription: "Conheca melhor a historia, missao e valores da Mr Paw Pet Grooming.",
    aboutPageEyebrow: "Sobre nos",
    aboutPageTitle: "Por tras de cada sessao de grooming existe cuidado real, tecnica e amor pelos animais.",
    aboutPageText: "A Mr Paw Pet Grooming foi criada para entregar uma experiencia de grooming movel premium, proxima e sem estresse para pets e familias.",
    aboutPagePrimaryCta: "Ler clausulas",
    aboutMissionKicker: "Missao",
    aboutMissionTitle: "Cuidar dos pets com um servico profissional, humano e sem pressa.",
    aboutMissionText: "Trabalhamos para que cada atendimento seja uma experiencia positiva. Adaptamos o servico a personalidade e as necessidades de cada pet, priorizando bem-estar, higiene e seguranca.",
    aboutVisionKicker: "Visao",
    aboutVisionTitle: "Ser o servico movel de grooming mais confiavel da regiao.",
    aboutVisionText: "Queremos que cada familia associe a Mr Paw a resultados visiveis, atendimento respeitoso e uma experiencia fluida do agendamento ate a entrega.",
    aboutValuesKicker: "Nossos valores",
    aboutValuesTitle: "Como trabalhamos todos os dias",
    aboutValue1Title: "Respeito por cada pet",
    aboutValue1Text: "Cada pet tem seu proprio ritmo. Dedicamos tempo para construir confianca e evitar estresse desnecessario.",
    aboutValue2Title: "Transparencia",
    aboutValue2Text: "Explicamos cada servico antes de comecar e mantemos voce informado sobre qualquer ajuste conforme condicao da pelagem ou comportamento.",
    aboutValue3Title: "Qualidade consistente",
    aboutValue3Text: "Usamos tecnicas e produtos profissionais para garantir acabamentos limpos, esteticos e saudaveis.",
    aboutJourneyKicker: "Nossa trajetoria",
    aboutJourneyTitle: "Um caminho construido com a confianca de clientes reais",
    aboutJourneyStep1Title: "Inicio local",
    aboutJourneyStep1Text: "Comecamos atendendo familias proximas com abordagem pessoal e resultados consistentes.",
    aboutJourneyStep2Title: "Crescimento por indicacao",
    aboutJourneyStep2Text: "Indicacoes de clientes satisfeitos ajudaram nosso crescimento organico na comunidade.",
    aboutJourneyStep3Title: "Servico movel premium",
    aboutJourneyStep3Text: "Hoje entregamos uma experiencia mais completa, comoda e profissional para caes e gatos.",
    aboutStatsTitle: "O que nos define",
    aboutStats1: "Atendimento personalizado em cada agendamento",
    aboutStats2: "Abordagem calma um a um para cada pet",
    aboutStats3: "Comodidade total direto na sua porta",
    aboutStatsCta: "Fale com a gente",
    bookingKicker: "Clausulas",
    bookingTitle: "Clausulas de servico",
    bookingText: "Esta e uma secao apenas para leitura. Aqui voce pode revisar as condicoes do servico antes de agendar.",
    bookingCardTitle: "Formulario de autorizacao de grooming",
    bookingCardText: "O bem-estar do seu pet e prioridade para nos. Faremos todo o possivel para que a sessao de grooming seja o mais agradavel possivel.",
    bookingIntro: "Devido ao comportamento imprevisivel dos animais, situacoes inesperadas podem acontecer.",
    riskTitle: "Notas importantes de risco",
    risk1: "Condicao medica: ocasionalmente, o grooming pode revelar um problema medico oculto ou agravar um problema existente. Isso pode acontecer durante ou apos o servico.",
    risk2: "Pet senior: entendo que pets senior sao mais frageis e podem ter maior chance de lesao.",
    risk3: "Pet com nos severos: como meu pet esta com pelos severamente embolados e/ou com nos, existe maior risco de lesao. O groomer tomara todas as precaucoes; porem, problemas podem surgir durante ou apos o servico, como pequenos cortes e irritacao de maquina.",
    paymentTitle: "Pagamento",
    payment1: "Entendo que, devido a natureza do grooming de pets, todos os precos informados antes da execucao do servico podem variar. O preco final dependera do temperamento de cada pet e da condicao da pelagem. Apos a avaliacao fisica do meu pet pelo groomer, um preco sera informado. Podem ser cobradas taxas extras para pets com nos e/ou dificeis de manejar. Qualquer alteracao de preco sera informada por ligacao telefonica ou mensagem de texto.",
    payment2: "Entendo que a Mr Paw Pet Grooming Corp tem o direito de recusar atendimento para mim e para meu pet a qualquer momento e por qualquer motivo.",
    liabilityTitle: "Responsabilidade",
    liability1: "Eu (proprietario/responsavel) entendo que, se meu pet tiver historico de agressividade ou mordida, a Mr Paw Pet Grooming Corp se reserva o direito de recusar atendimento e todas as mordidas serao reportadas as autoridades locais conforme exigido por lei.",
    liability2: "Entendo que sou responsavel por quaisquer despesas medicas e danos resultantes de lesoes causadas pelo meu pet.",
    liability3: "Renuncio expressamente a toda e qualquer reclamacao contra a Mr Paw Pet Grooming Corp, exceto aquelas decorrentes de negligencia comprovada por parte da Mr Paw Pet Grooming Corp.",
    liability4: "Informei a Mr Paw Pet Grooming Corp sobre todos os riscos conhecidos associados ao meu pet.",
    liability6: "Se qualquer problema medico surgir enquanto meu pet estiver sob os cuidados da Mr Paw Pet Grooming Corp, autorizo a Mr Paw Pet Grooming Corp a fazer o que for necessario para a seguranca, saude e bem-estar do meu pet. Alem disso, assumo total responsabilidade financeira por todas as despesas incorridas.",
    acknowledgementText: "Li todas as informacoes deste documento sobre riscos, responsabilidade e requisitos de pagamento, e concordo em cumpri-las.",
    contactKicker: "Contato",
    contactTitle: "Telefone, email, redes sociais e mapa",
    contactLead: "Estamos aqui para ajudar. Escreva, ligue ou nos encontre nas redes sociais.",
    contactBusiness: "Projeto",
    contactPerson: "Groomer",
    contactPhone: "Telefone",
    contactEmail: "Email",
    contactArea: "Area de servico",
    contactAreaValue: "Sunny Isles Beach, Aventura, Bal Harbour, Bay Harbor Islands, Miami Beach, North Miami Beach, Hallandale e Hollywood",
    contactHours: "Horário",
    contactHoursValue: "Diariamente: 8 a.m.\u20137 p.m.",
    serviceMapTitle: "Mapa de servico da Mr Paw",
    socialNavLabel: "Redes sociais",
    facebookAriaLabel: "Ver Facebook",
    instagramAriaLabel: "Ver Instagram",
    mapsAriaLabel: "Abrir Google Maps",
    whatsappAriaLabel: "Falar no WhatsApp",
    facebookTitle: "Facebook",
    instagramTitle: "Instagram",
    mapsTitle: "Google Maps",
    whatsappTitle: "WhatsApp",
    galleryResultAltTemplate: "Resultado de grooming {n}",
    beforeAltTemplate: "Antes {n}",
    afterAltTemplate: "Depois {n}",
    fullServicePricingLabel: "Precos de grooming completo",
    bathBlowoutPricingLabel: "Precos de banho e secagem",
    footerTagline: "Grooming movel para caes e gatos",
    welcomePopupKicker: "Bem-vindo a Mr Paw",
    welcomePopupTitle: "Antes de agendar",
    welcomePopupText: "Lembre-se de ler as clausulas de servico antes de marcar seu atendimento.",
    welcomePopupReadClauses: "Ler clausulas",
    welcomePopupContinue: "Continuar no site",
    welcomePopupCloseAria: "Fechar aviso de boas-vindas",
    lightboxDialogAria: "Imagem ampliada da galeria",
    lightboxCloseAria: "Fechar imagem ampliada",
    openImageAria: "Abrir imagem ampliada"
};

const getStoredLanguage = () => {
    try {
        const storedLanguage = (window.localStorage.getItem(languageStorageKey) || "").toLowerCase();
        if (supportedLanguages.includes(storedLanguage)) {
            return storedLanguage;
        }
    } catch {
        // Ignore storage access issues and fall back to document language.
    }

    const documentLanguage = (document.documentElement.lang || "").toLowerCase();
    if (supportedLanguages.includes(documentLanguage)) {
        return documentLanguage;
    }

    return "en";
};

const persistLanguage = (lang) => {
    try {
        window.localStorage.setItem(languageStorageKey, lang);
    } catch {
        // Ignore storage access issues.
    }
};

const applyTranslatedAttributes = (lang) => {
    const dictionary = translations[lang] || translations.en;

    const attributeMappings = [
        ["data-i18n-aria-label", "aria-label"],
        ["data-i18n-title-attr", "title"],
        ["data-i18n-alt", "alt"],
        ["data-i18n-placeholder", "placeholder"]
    ];

    attributeMappings.forEach(([dataAttribute, attributeName]) => {
        document.querySelectorAll(`[${dataAttribute}]`).forEach((node) => {
            const key = node.getAttribute(dataAttribute);
            const value = dictionary[key] || translations.en[key];

            if (value) {
                node.setAttribute(attributeName, value);
            }
        });
    });
};

const applyImageTranslations = (lang) => {
    const dictionary = translations[lang] || translations.en;
    const galleryResultAltTemplate = dictionary.galleryResultAltTemplate || translations.en.galleryResultAltTemplate;

    galleryPreviewImages.forEach((image, index) => {
        image.alt = galleryResultAltTemplate.replace("{n}", String(index + 1));
    });

    document.querySelectorAll(".gallery-grid-full img").forEach((image, index) => {
        image.alt = galleryResultAltTemplate.replace("{n}", String(index + 1));
    });

    beforeAfterFigures.forEach((figure, index) => {
        const image = figure.querySelector("img");
        if (!image) {
            return;
        }

        const pairNumber = Math.floor(index / 2) + 1;
        const template = index % 2 === 0
            ? (dictionary.beforeAltTemplate || translations.en.beforeAltTemplate)
            : (dictionary.afterAltTemplate || translations.en.afterAltTemplate);

        image.alt = template.replace("{n}", String(pairNumber));
    });

    updateGalleryImageAriaLabels(lang);
};

const updateGalleryImageAriaLabels = (lang) => {
    const dictionary = translations[lang] || translations.en;
    const openImageAria = dictionary.openImageAria || translations.en.openImageAria;

    galleryImages.forEach((image) => {
        const baseAlt = image.alt ? `${image.alt}. ` : "";
        image.setAttribute("aria-label", `${baseAlt}${openImageAria}`);
    });
};

const updateGalleryLightboxLabels = (lang) => {
    const dictionary = translations[lang] || translations.en;
    const lightbox = document.getElementById("galleryLightbox");
    if (!lightbox) {
        return;
    }

    lightbox.setAttribute("aria-label", dictionary.lightboxDialogAria || translations.en.lightboxDialogAria);

    const closeButton = lightbox.querySelector(".gallery-lightbox-close");
    if (closeButton) {
        closeButton.setAttribute("aria-label", dictionary.lightboxCloseAria || translations.en.lightboxCloseAria);
    }
};

const updateMenuToggleLabel = () => {
    if (!menuToggle) {
        return;
    }

    const dictionary = translations[currentLang] || translations.en;
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    const translationKey = isOpen ? "menuCloseLabel" : "menuOpenLabel";
    menuToggle.setAttribute("aria-label", dictionary[translationKey] || translations.en[translationKey]);
};

const updateLanguageButtonsState = (lang) => {
    languageButtons.forEach(({ code, button }) => {
        if (!button) {
            return;
        }

        button.classList.toggle("active", code === lang);
    });
};

const updateFloatingSocialOffsets = () => {
    const root = document.documentElement;
    if (!root) {
        return;
    }

    const navbar = document.querySelector(".navbar");
    const serviceStrip = document.querySelector(".service-strip");

    const navbarHeight = navbar ? Math.ceil(navbar.getBoundingClientRect().height) : 0;
    const serviceStripHeight = serviceStrip ? Math.ceil(serviceStrip.getBoundingClientRect().height) : 0;

    const topAtTop = Math.max(72, navbarHeight + serviceStripHeight + 8);
    const topScrolled = Math.max(58, navbarHeight + 10);

    root.style.setProperty("--floating-socials-top", `${topAtTop}px`);
    root.style.setProperty("--floating-socials-top-scrolled", `${topScrolled}px`);
};

const applyLanguage = (lang) => {
    const selectedLanguage = supportedLanguages.includes(lang) ? lang : "en";
    const dictionary = translations[selectedLanguage] || translations.en;

    currentLang = selectedLanguage;
    document.documentElement.lang = selectedLanguage;
    persistLanguage(selectedLanguage);

    document.querySelectorAll("[data-i18n]").forEach((node) => {
        const key = node.getAttribute("data-i18n");
        const value = dictionary[key] || translations.en[key];
        if (value) {
            node.textContent = value;
        }
    });

    const pageTitleKey = document.body ? document.body.getAttribute("data-i18n-title") : null;
    if (pageTitleKey && (dictionary[pageTitleKey] || translations.en[pageTitleKey])) {
        document.title = dictionary[pageTitleKey] || translations.en[pageTitleKey];
    }

    const metaDescription = document.querySelector('meta[name="description"]');
    const metaDescriptionKey = metaDescription ? metaDescription.getAttribute("data-i18n-content") : null;
    if (metaDescription && metaDescriptionKey && (dictionary[metaDescriptionKey] || translations.en[metaDescriptionKey])) {
        metaDescription.setAttribute("content", dictionary[metaDescriptionKey] || translations.en[metaDescriptionKey]);
    }

    applyTranslatedAttributes(selectedLanguage);
    applyImageTranslations(selectedLanguage);
    updateGalleryLightboxLabels(selectedLanguage);
    updateMenuToggleLabel();
    updateLanguageButtonsState(selectedLanguage);

    window.requestAnimationFrame(updateFloatingSocialOffsets);
};

languageButtons.forEach(({ code, button }) => {
    if (!button) {
        return;
    }

    button.addEventListener("click", () => applyLanguage(code));
});

if (year) {
    year.textContent = String(new Date().getFullYear());
}

const closeMobileMenu = () => {
    if (!menuToggle || !navMenu) {
        return;
    }

    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    updateMenuToggleLabel();
};

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        updateMenuToggleLabel();
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            closeMobileMenu();
        });
    });

    const mobileMenuMedia = window.matchMedia("(max-width: 780px)");

    window.addEventListener("resize", () => {
        if (!mobileMenuMedia.matches) {
            closeMobileMenu();
        }
    });

    document.addEventListener("click", (event) => {
        if (!mobileMenuMedia.matches) {
            return;
        }

        const target = event.target;
        if (!(target instanceof Node)) {
            return;
        }

        if (navMenu.contains(target) || menuToggle.contains(target)) {
            return;
        }

        closeMobileMenu();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });
}

const highlightActiveSection = () => {
    const currentScroll = window.scrollY + 130;

    sections.forEach((section) => {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        const id = section.getAttribute("id");

        if (currentScroll >= top && currentScroll < bottom) {
            navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
        }
    });
};

const syncFloatingSocialOffset = () => {
    if (!document.body) {
        return;
    }

    document.body.classList.toggle("is-scrolled", window.scrollY > 24);
};

const getClausesTarget = () => {
    const clausesSection = document.getElementById("clausulas");
    if (clausesSection) {
        return "#clausulas";
    }

    return "index.html#clausulas";
};

const welcomePopupSeenStorageKey = "mrPawWelcomePopupSeen";

const hasSeenWelcomePopup = () => {
    try {
        return window.localStorage.getItem(welcomePopupSeenStorageKey) === "1";
    } catch (error) {
        return false;
    }
};

const markWelcomePopupAsSeen = () => {
    try {
        window.localStorage.setItem(welcomePopupSeenStorageKey, "1");
    } catch (error) {
        // Ignore storage errors.
    }
};

const initWelcomePopup = () => {
    if (!document.body) {
        return;
    }

    if (!document.getElementById("clausulas")) {
        return;
    }

    if (hasSeenWelcomePopup()) {
        return;
    }

    markWelcomePopupAsSeen();

    const popup = document.createElement("div");
    popup.className = "welcome-popup-backdrop";
    popup.id = "welcomePopup";
    popup.setAttribute("role", "dialog");
    popup.setAttribute("aria-modal", "true");
    popup.setAttribute("aria-labelledby", "welcomePopupTitle");

    popup.innerHTML = `
        <div class="welcome-popup-card">
            <button class="welcome-popup-close" type="button" aria-label="Close welcome notice" data-i18n-aria-label="welcomePopupCloseAria">&times;</button>
            <p class="welcome-popup-kicker" data-i18n="welcomePopupKicker">Welcome to Mr Paw</p>
            <h2 class="welcome-popup-title" id="welcomePopupTitle" data-i18n="welcomePopupTitle">Before scheduling</h2>
            <p class="welcome-popup-text" data-i18n="welcomePopupText">Please remember to read the service clauses before booking your appointment.</p>
            <div class="welcome-popup-actions">
                <button class="welcome-popup-btn welcome-popup-btn-primary" type="button" data-action="read-clauses" data-i18n="welcomePopupReadClauses">Read clauses</button>
                <button class="welcome-popup-btn welcome-popup-btn-soft" type="button" data-action="close-popup" data-i18n="welcomePopupContinue">Continue browsing</button>
            </div>
        </div>
    `;

    document.body.appendChild(popup);
    document.body.classList.add("welcome-popup-open");

    const closeButton = popup.querySelector('[data-action="close-popup"]');
    const readClausesButton = popup.querySelector('[data-action="read-clauses"]');
    const closeIconButton = popup.querySelector(".welcome-popup-close");

    const closePopup = () => {
        popup.remove();
        document.body.classList.remove("welcome-popup-open");
        document.removeEventListener("keydown", onKeydown);
    };

    const onKeydown = (event) => {
        if (event.key === "Escape") {
            closePopup();
        }
    };

    const openClauses = () => {
        const clausesSection = document.getElementById("clausulas");
        if (clausesSection) {
            closePopup();

            window.requestAnimationFrame(() => {
                const sectionTop = clausesSection.getBoundingClientRect().top + window.scrollY;
                const targetTop = Math.max(0, sectionTop + 14);

                window.scrollTo({ top: targetTop, behavior: "smooth" });

                if (window.history && typeof window.history.replaceState === "function") {
                    window.history.replaceState(null, "", "#clausulas");
                }
            });
            return;
        }

        window.location.href = getClausesTarget();
    };

    popup.addEventListener("click", (event) => {
        if (event.target === popup) {
            closePopup();
        }
    });

    closeButton?.addEventListener("click", closePopup);
    closeIconButton?.addEventListener("click", closePopup);
    readClausesButton?.addEventListener("click", openClauses);
    document.addEventListener("keydown", onKeydown);

    setTimeout(() => {
        popup.classList.add("show");
        readClausesButton?.focus();
    }, 40);
};

const initGalleryLightbox = () => {
    if (!document.body || !galleryImages.length) {
        return;
    }

    if (document.getElementById("galleryLightbox")) {
        return;
    }

    const lightbox = document.createElement("div");
    lightbox.className = "gallery-lightbox";
    lightbox.id = "galleryLightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Expanded gallery image");
    lightbox.setAttribute("hidden", "");

    lightbox.innerHTML = `
        <div class="gallery-lightbox-inner" role="document">
            <button class="gallery-lightbox-close" type="button" aria-label="Close expanded image">&times;</button>
            <img class="gallery-lightbox-image" src="" alt="">
        </div>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector(".gallery-lightbox-image");
    const closeButton = lightbox.querySelector(".gallery-lightbox-close");

    if (!(lightboxImage instanceof HTMLImageElement) || !(closeButton instanceof HTMLButtonElement)) {
        return;
    }

    let lastFocusedImage = null;

    const closeLightbox = () => {
        lightbox.classList.remove("show");
        lightbox.setAttribute("hidden", "");
        document.body.classList.remove("gallery-lightbox-open");
        lightboxImage.removeAttribute("src");

        if (lastFocusedImage instanceof HTMLElement) {
            lastFocusedImage.focus();
        }

        lastFocusedImage = null;
    };

    const openLightbox = (image) => {
        const src = image.currentSrc || image.src;
        if (!src) {
            return;
        }

        lastFocusedImage = image;
        lightboxImage.src = src;
        lightboxImage.alt = image.alt || "";
        lightbox.removeAttribute("hidden");
        lightbox.classList.add("show");
        document.body.classList.add("gallery-lightbox-open");
        closeButton.focus();
    };

    galleryImages.forEach((image) => {
        image.classList.add("gallery-zoomable");
        image.setAttribute("role", "button");
        image.setAttribute("tabindex", "0");
        image.setAttribute("aria-haspopup", "dialog");

        image.addEventListener("click", () => {
            openLightbox(image);
        });

        image.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(image);
            }
        });
    });

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && lightbox.classList.contains("show")) {
            closeLightbox();
        }
    });

    updateGalleryImageAriaLabels(currentLang);
    updateGalleryLightboxLabels(currentLang);
};

window.addEventListener("scroll", highlightActiveSection);
window.addEventListener("load", highlightActiveSection);
window.addEventListener("scroll", syncFloatingSocialOffset, { passive: true });
window.addEventListener("load", syncFloatingSocialOffset);
window.addEventListener("resize", updateFloatingSocialOffsets);
window.addEventListener("load", updateFloatingSocialOffsets);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15, rootMargin: "0px 0px -25px 0px" }
);

revealItems.forEach((item) => revealObserver.observe(item));
updateFloatingSocialOffsets();
syncFloatingSocialOffset();
initGalleryLightbox();
initWelcomePopup();
applyLanguage(getStoredLanguage());










