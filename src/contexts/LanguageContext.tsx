import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'pt' | 'es';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  pt: {
    // Nav
    'nav.about': 'Sobre Nós',
    'nav.materials': 'Materiais',
    'nav.process': 'Processo',
    'nav.international': 'Internacional',
    'nav.testimonials': 'Depoimentos',
    'nav.contact': 'Contato',

    // Hero
    'hero.title': 'Mobilidade que Impulsiona Campeões.',
    'hero.subtitle': 'Cadeiras de rodas personalizadas para atletas e pessoas que exigem desempenho, resistência e atendimento especializado.',
    'hero.cta.video': 'Solicitar Videochamada',
    'hero.cta.whatsapp': 'Falar por WhatsApp',

    // About
    'about.tag': 'Quem Somos',
    'about.title': 'Cada Atleta É Único. Sua Cadeira Também.',
    'about.p1': 'Na ParaPlay, não fabricamos produtos em massa. Cada cadeira de rodas é projetada individualmente, considerando o corpo, as necessidades e os objetivos de cada cliente.',
    'about.p2': 'Com anos de experiência em reparação e fabricação, construímos nossa reputação através de recomendações. Nossos clientes confiam em nós porque oferecemos atendimento personalizado — incluindo negociações por videochamada para clientes de todo o Brasil e do mundo.',
    'about.p3': 'Cada cliente recebe atenção individual porque cada corpo e cada atleta é diferente.',
    'about.stat1.number': '500+',
    'about.stat1.label': 'Cadeiras Entregues',
    'about.stat2.number': '15+',
    'about.stat2.label': 'Anos de Experiência',
    'about.stat3.number': '3',
    'about.stat3.label': 'Países Atendidos',

    // Materials
    'materials.tag': 'Materiais & Tecnologia',
    'materials.title': 'Engenharia a Serviço da Superação',
    'materials.aluminum.title': 'Alumínio de Alta Resistência',
    'materials.aluminum.desc': 'Estruturas leves e extremamente resistentes para máximo desempenho.',
    'materials.iron.title': 'Ferro Reforçado',
    'materials.iron.desc': 'Durabilidade e robustez para uso intensivo e longa vida útil.',
    'materials.imported.title': 'Componentes Importados',
    'materials.imported.desc': 'Peças de alta qualidade importadas para garantir excelência.',
    'materials.design.title': 'Design Estrutural Personalizado',
    'materials.design.desc': 'Cada cadeira é projetada sob medida para o atleta.',
    'materials.china.title': 'Importação da China',
    'materials.china.desc': 'Possibilidade de componentes importados com qualidade certificada.',
    'materials.tech.title': 'Tecnologia Adaptada',
    'materials.tech.desc': 'Tecnologia de ponta adaptada às necessidades de cada atleta.',

    // Process
    'process.tag': 'Processo Personalizado',
    'process.title': 'Não Fabricamos em Massa. Criamos Soluções Únicas.',
    'process.step1.title': 'Contato Inicial',
    'process.step1.desc': 'Entre em contato pelo Instagram ou WhatsApp.',
    'process.step2.title': 'Videochamada Personalizada',
    'process.step2.desc': 'Realizamos uma videochamada para entender suas necessidades.',
    'process.step3.title': 'Avaliação Técnica',
    'process.step3.desc': 'Avaliação individual para definir especificações.',
    'process.step4.title': 'Design e Fabricação',
    'process.step4.desc': 'Projeto e fabricação com materiais de alta qualidade.',
    'process.step5.title': 'Ajuste Final',
    'process.step5.desc': 'Ajuste final e acompanhamento pós-entrega.',

    // International
    'international.tag': 'Alcance Internacional',
    'international.title': 'Conectando o Brasil com o Mundo',
    'international.export': 'Exportações para Chile e Peru',
    'international.import': 'Importações da China',
    'international.logistics': 'Logística Internacional',
    'international.remote': 'Atendimento remoto por videochamada',
    'international.cta': 'Solicitar Orçamento Internacional',

    // Instagram
    'instagram.tag': 'Nossa Comunidade',
    'instagram.title': 'Nossa Comunidade Fala por Nós',
    'instagram.cta': 'Seguir no Instagram',

    // Testimonials
    'testimonials.tag': 'Depoimentos',
    'testimonials.title': 'Histórias que Inspiram',

    // Contact
    'contact.tag': 'Contato',
    'contact.title': 'Fale Conosco',
    'contact.address': 'Goiânia – GO, Brasil',
    'contact.phone': 'Telefone',
    'contact.email': 'E-mail',
    'contact.whatsapp': 'WhatsApp',

    // Footer
    'footer.rights': 'Todos os direitos reservados.',
    'footer.tagline': 'Mobilidade sem limites.',

    // WhatsApp menu
    'whatsapp.title': 'Como podemos ajudar?',
    'whatsapp.repair': 'Reparação',
    'whatsapp.new': 'Nova cadeira personalizada',
    'whatsapp.athlete': 'Informação para atletas',
    'whatsapp.export': 'Exportação',
    'whatsapp.videocall': 'Agendar videochamada',

    // Phrases
    'phrase.1': 'Cada atleta é único. Sua cadeira também.',
    'phrase.2': 'Engenharia a serviço da superação.',
    'phrase.3': 'Mobilidade sem limites.',
    'phrase.4': 'Projetado para render. Construído para durar.',
  },
  es: {
    // Nav
    'nav.about': 'Sobre Nosotros',
    'nav.materials': 'Materiales',
    'nav.process': 'Proceso',
    'nav.international': 'Internacional',
    'nav.testimonials': 'Testimonios',
    'nav.contact': 'Contacto',

    // Hero
    'hero.title': 'Movilidad que Impulsa Campeones.',
    'hero.subtitle': 'Sillas de ruedas personalizadas para atletas y personas que exigen rendimiento, resistencia y atención especializada.',
    'hero.cta.video': 'Solicitar Videollamada',
    'hero.cta.whatsapp': 'Hablar por WhatsApp',

    // About
    'about.tag': 'Quiénes Somos',
    'about.title': 'Cada Atleta Es Único. Su Silla También.',
    'about.p1': 'En ParaPlay, no fabricamos productos en masa. Cada silla de ruedas es diseñada individualmente, considerando el cuerpo, las necesidades y los objetivos de cada cliente.',
    'about.p2': 'Con años de experiencia en reparación y fabricación, construimos nuestra reputación a través de recomendaciones. Nuestros clientes confían en nosotros porque ofrecemos atención personalizada — incluyendo negociaciones por videollamada para clientes de todo Brasil y del mundo.',
    'about.p3': 'Cada cliente recibe atención individual porque cada cuerpo y cada atleta es diferente.',
    'about.stat1.number': '500+',
    'about.stat1.label': 'Sillas Entregadas',
    'about.stat2.number': '15+',
    'about.stat2.label': 'Años de Experiencia',
    'about.stat3.number': '3',
    'about.stat3.label': 'Países Atendidos',

    // Materials
    'materials.tag': 'Materiales y Tecnología',
    'materials.title': 'Ingeniería al Servicio de la Superación',
    'materials.aluminum.title': 'Aluminio de Alta Resistencia',
    'materials.aluminum.desc': 'Estructuras ligeras y extremadamente resistentes para máximo rendimiento.',
    'materials.iron.title': 'Hierro Reforzado',
    'materials.iron.desc': 'Durabilidad y robustez para uso intensivo y larga vida útil.',
    'materials.imported.title': 'Componentes Importados',
    'materials.imported.desc': 'Piezas de alta calidad importadas para garantizar excelencia.',
    'materials.design.title': 'Diseño Estructural Personalizado',
    'materials.design.desc': 'Cada silla es diseñada a medida para el atleta.',
    'materials.china.title': 'Importación desde China',
    'materials.china.desc': 'Posibilidad de componentes importados con calidad certificada.',
    'materials.tech.title': 'Tecnología Adaptada',
    'materials.tech.desc': 'Tecnología de punta adaptada a las necesidades de cada atleta.',

    // Process
    'process.tag': 'Proceso Personalizado',
    'process.title': 'No Fabricamos en Masa. Creamos Soluciones Únicas.',
    'process.step1.title': 'Contacto Inicial',
    'process.step1.desc': 'Contáctenos por Instagram o WhatsApp.',
    'process.step2.title': 'Videollamada Personalizada',
    'process.step2.desc': 'Realizamos una videollamada para entender sus necesidades.',
    'process.step3.title': 'Evaluación Técnica',
    'process.step3.desc': 'Evaluación individual para definir especificaciones.',
    'process.step4.title': 'Diseño y Fabricación',
    'process.step4.desc': 'Proyecto y fabricación con materiales de alta calidad.',
    'process.step5.title': 'Ajuste Final',
    'process.step5.desc': 'Ajuste final y seguimiento post-entrega.',

    // International
    'international.tag': 'Alcance Internacional',
    'international.title': 'Conectando Brasil con el Mundo',
    'international.export': 'Exportaciones a Chile y Perú',
    'international.import': 'Importaciones desde China',
    'international.logistics': 'Logística Internacional',
    'international.remote': 'Atención remota por videollamada',
    'international.cta': 'Solicitar Presupuesto Internacional',

    // Instagram
    'instagram.tag': 'Nuestra Comunidad',
    'instagram.title': 'Nuestra Comunidad Habla por Nosotros',
    'instagram.cta': 'Seguir en Instagram',

    // Testimonials
    'testimonials.tag': 'Testimonios',
    'testimonials.title': 'Historias que Inspiran',

    // Contact
    'contact.tag': 'Contacto',
    'contact.title': 'Contáctenos',
    'contact.address': 'Goiânia – GO, Brasil',
    'contact.phone': 'Teléfono',
    'contact.email': 'Correo',
    'contact.whatsapp': 'WhatsApp',

    // Footer
    'footer.rights': 'Todos los derechos reservados.',
    'footer.tagline': 'Movilidad sin límites.',

    // WhatsApp menu
    'whatsapp.title': '¿Cómo podemos ayudar?',
    'whatsapp.repair': 'Reparación',
    'whatsapp.new': 'Nueva silla personalizada',
    'whatsapp.athlete': 'Información para atletas',
    'whatsapp.export': 'Exportación',
    'whatsapp.videocall': 'Agendar videollamada',

    // Phrases
    'phrase.1': 'Cada atleta es único. Su silla también.',
    'phrase.2': 'Ingeniería al servicio de la superación.',
    'phrase.3': 'Movilidad sin límites.',
    'phrase.4': 'Diseñado para rendir. Construido para durar.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>('pt');

  const t = (key: string): string => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
