import fs from 'node:fs';
import path from 'node:path';

const distIndex = path.resolve('dist/index.html');

const routeMetadata = {
  'school-management-system.html': {
    title: 'School Management Software in Pakistan | JAMCO School ERP System',
    description: 'Complete School Management Software in Pakistan with fee management, student attendance, examination results, and parent/teacher portals.',
    keywords: 'School Management Software in Pakistan, School ERP Software in Pakistan, School Fee Management System, Student Attendance Management Software, School Administration Software, JAMCO Technologies',
    canonical: 'https://jamco.pk/school-management-system',
    schema: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "JAMCO School Management ERP",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Cloud / Web / iOS / Android",
      "description": "Complete School Management Software in Pakistan featuring fee management, attendance tracking, examination results, and Admin, Teacher, Student & Parent portals.",
      "offers": {
        "@type": "Offer",
        "price": "30",
        "priceCurrency": "PKR"
      }
    }
  },
  'school-erp.html': {
    title: 'Best School Management Software in Pakistan | WhatsApp Alerts & 3-Part Challan ERP - JAMCO Tech',
    description: 'The #1 School Management Software in Pakistan with automatic WhatsApp alerts, 3-part bank fee challans, biometric attendance, CAIE/BISE examination engine & student-parent portals.',
    keywords: 'School Management Software Pakistan, School ERP Pakistan, Best School Software Karachi, School Management System Lahore, School Fee Challan System, School WhatsApp Alerts Pakistan, School Management System Rawalpindi, School Software Faisalabad, The Readly ERP',
    canonical: 'https://jamco.pk/school-erp',
    schema: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "JAMCO School Management ERP",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Cloud / Web / iOS / Android",
      "description": "Comprehensive Pakistani School Management Software featuring automatic WhatsApp fee receipts, 3-part bank challans, and dynamic BISE/Cambridge exam grading.",
      "offers": {
        "@type": "Offer",
        "price": "30",
        "priceCurrency": "PKR"
      }
    }
  },
  'hospital-hms.html': {
    title: 'Hospital Management System (HMS) Pakistan | Clinic, OPD, IPD & Pharmacy Software - JAMCO Tech',
    description: 'Cloud-based Hospital Management System (HMS) for clinics, healthcare networks, and hospitals across Pakistan. Includes OPD/IPD tokens, EMR, lab test reporting, and pharmacy POS.',
    keywords: 'Hospital Management System Pakistan, HMS Software Karachi, Clinic Management Software Lahore, OPD Token System, Medical Record Software Pakistan, Pharmacy POS Pakistan, Healthcare ERP Pakistan',
    canonical: 'https://jamco.pk/hospital-hms',
    schema: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "JAMCO Hospital Management System (HMS)",
      "applicationCategory": "HealthApplication",
      "operatingSystem": "Cloud-based / Web",
      "description": "End-to-end Pakistani hospital and clinic software handling OPD queues, IPD bed allocations, electronic medical records (EMR), laboratory reporting, and pharmacy batch inventory."
    }
  },
  'inventory-pos.html': {
    title: 'Point of Sale (POS) & Inventory Management Software Pakistan | Retail ERP - JAMCO Tech',
    description: 'High-speed POS and cloud inventory management software for retail stores, supermarkets, pharmacies, and wholesale businesses across Pakistan with barcode billing, ledger, and stock alerts.',
    keywords: 'POS Software Pakistan, Inventory Management Software Karachi, Retail POS Lahore, Supermarket Billing Software, FBR Integrated POS Software Pakistan, Barcode POS System, Stock Management Software',
    canonical: 'https://jamco.pk/inventory-pos',
    schema: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "JAMCO Cloud POS & Inventory System",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Cloud-based / Offline-first Desktop & Web",
      "description": "Modern barcode retail billing software, multi-warehouse inventory tracking, supplier ledgers, customer credit khata, and profit/loss reporting."
    }
  },
  'web-development.html': {
    title: 'Custom Web Development Services in Pakistan | Modern React & Cloud Apps - JAMCO Tech',
    description: 'Professional web development services in Pakistan. JAMCO Technologies crafts custom React, Next.js, and cloud-native web applications, corporate websites, and enterprise software solutions.',
    keywords: 'Web Development Company Pakistan, Website Design Karachi, Custom Web Application Lahore, Full Stack Developers Islamabad, Corporate Web Design Pakistan, React Nextjs Web Agency Pakistan',
    canonical: 'https://jamco.pk/web-development',
    schema: {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Custom Web Development & Cloud Engineering",
      "serviceType": "Web Development",
      "provider": {
        "@type": "Organization",
        "name": "JAMCO Technologies"
      }
    }
  },
  'digital-marketing.html': {
    title: 'Digital Marketing & SEO Services in Pakistan | High-ROI Performance Marketing - JAMCO Tech',
    description: 'Results-driven digital marketing agency in Pakistan. Specialist Google SEO ranking, Meta & Facebook advertising, Google Search Ads (PPC), local SEO Karachi & performance marketing.',
    keywords: 'Digital Marketing Agency Pakistan, SEO Services Karachi, Google Ads Agency Lahore, Social Media Marketing Islamabad, Best SEO Agency Pakistan, Local SEO Services Pakistan',
    canonical: 'https://jamco.pk/digital-marketing',
    schema: {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Digital Marketing & Search Engine Optimization",
      "serviceType": "Digital Marketing & SEO",
      "provider": {
        "@type": "Organization",
        "name": "JAMCO Technologies"
      }
    }
  },
  'about.html': {
    title: 'About JAMCO Technologies | Leading Enterprise Cloud Software & Tech Partner in Pakistan',
    description: 'Discover JAMCO Technologies: Pakistan\'s trusted engineering partner for school ERPs, healthcare software, retail systems, and modern digital development with dedicated local on-site support.',
    keywords: 'About JAMCO Technologies, JAMCO Tech Pakistan, Software Company Karachi, Enterprise Tech Partner Pakistan, Cloud Software Provider Pakistan',
    canonical: 'https://jamco.pk/about',
    schema: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About JAMCO Technologies",
      "url": "https://jamco.pk/about"
    }
  },
  'contact.html': {
    title: 'Contact JAMCO Technologies | Request Free Live Software Demo & Technical Consultation',
    description: 'Get in touch with JAMCO Technologies in Karachi, Pakistan. Call or WhatsApp +92 333 722 1552 for a free live demo of our School ERP, Hospital HMS, POS systems, or custom software.',
    keywords: 'Contact JAMCO Technologies, JAMCO Tech Phone Number, Software Demo Karachi, WhatsApp ERP Support Pakistan, School ERP Demo',
    canonical: 'https://jamco.pk/contact',
    schema: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact JAMCO Technologies",
      "url": "https://jamco.pk/contact"
    }
  },
  '404.html': {
    title: 'Page Not Found (404) | JAMCO Technologies',
    description: 'The requested page could not be found. Explore JAMCO Technologies School Management ERP, Hospital HMS, Inventory POS, and custom software solutions.',
    keywords: '404 Not Found, JAMCO Technologies',
    canonical: 'https://jamco.pk/404',
    robots: 'noindex, follow',
    schema: null
  }
};

if (fs.existsSync(distIndex)) {
  const baseHtml = fs.readFileSync(distIndex, 'utf-8');

  for (const [filename, meta] of Object.entries(routeMetadata)) {
    let html = baseHtml;

    // 1. Replace Title
    html = html.replace(/<title>.*?<\/title>/s, `<title>${meta.title}</title>`);

    // 2. Replace Meta Description
    html = html.replace(
      /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
      `<meta name="description" content="${meta.description}">`
    );

    // 3. Replace Meta Keywords
    html = html.replace(
      /<meta\s+name="keywords"\s+content=".*?"\s*\/?>/i,
      `<meta name="keywords" content="${meta.keywords}">`
    );

    // 4. Replace Canonical URL
    html = html.replace(
      /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
      `<link rel="canonical" href="${meta.canonical}">`
    );

    // 5. Replace OpenGraph Title & Description
    html = html.replace(
      /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:title" content="${meta.title}">`
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:description" content="${meta.description}">`
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:url" content="${meta.canonical}">`
    );

    // 6. Replace Twitter Card Title & Description
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
      `<meta name="twitter:title" content="${meta.title}">`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
      `<meta name="twitter:description" content="${meta.description}">`
    );

    // 7. Robots tag (if specified, e.g. for 404)
    if (meta.robots) {
      if (html.includes('<meta name="robots"')) {
        html = html.replace(/<meta\s+name="robots"\s+content=".*?"\s*\/?>/i, `<meta name="robots" content="${meta.robots}">`);
      } else {
        html = html.replace('</head>', `  <meta name="robots" content="${meta.robots}">\n</head>`);
      }
    }

    // 8. Replace JSON-LD Schema
    if (meta.schema) {
      const schemaString = JSON.stringify(meta.schema, null, 2);
      html = html.replace(
        /<script\s+type="application\/ld\+json">.*?<\/script>/s,
        `<script type="application/ld+json">\n${schemaString}\n  </script>`
      );
    } else if (meta.schema === null) {
      html = html.replace(/<script\s+type="application\/ld\+json">.*?<\/script>\s*/s, '');
    }

    const outputPath = path.resolve('dist', filename);
    fs.writeFileSync(outputPath, html, 'utf-8');
  }

  console.log(`Postbuild: Successfully generated ${Object.keys(routeMetadata).length} optimized static HTML route files with unique SEO metadata & schema.`);
} else {
  console.error('Postbuild: dist/index.html not found! Run vite build first.');
}
