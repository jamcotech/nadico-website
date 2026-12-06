/**
 * Centralized SEO & Structured Schema Master Configuration for JAMCO Technologies
 * Base domain: https://jamco.pk/ (also mirrored on https://jamco-website.vercel.app/)
 */

export const siteBaseUrl = 'https://jamco.pk';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteBaseUrl}/#organization`,
  name: 'JAMCO Technologies',
  alternateName: ['JAMCO Tech', 'جامکو ٹیکنالوجیز'],
  url: `${siteBaseUrl}/`,
  logo: `${siteBaseUrl}/LOGO-001.png`,
  email: 'info@jamco.pk',
  telephone: '+92-333-7221552',
  foundingDate: '2020',
  sameAs: [
    'https://github.com/jamcotech',
    'https://wa.me/923337221552'
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Karachi',
    addressRegion: 'Sindh',
    postalCode: '75000',
    addressCountry: 'PK'
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+92-333-7221552',
    contactType: 'Customer Support & Sales',
    areaServed: 'PK',
    availableLanguage: ['English', 'Urdu']
  }
};

export const seoRoutes = {
  home: {
    title: 'JAMCO Technologies | Best School Management Software in Pakistan & Cloud ERP',
    description: 'JAMCO Technologies provides the Best School Management Software in Pakistan with WhatsApp Alerts, 3-Part Online Fee Challan System, and Cloud ERP for schools in Karachi, Lahore & Islamabad. Starting from Rs. 30/student.',
    keywords: 'Best School Management Software in Pakistan, School ERP with WhatsApp Alerts, Online School Fee Challan System, School Management Software Lahore, School Management Software Karachi, School Management Software Islamabad, Affordable Cloud ERP for Private Schools, JAMCO Technologies, JAMCO Tech, Hospital Management System, Inventory POS, The Readly ERP',
    canonical: `${siteBaseUrl}/`,
    ogImage: `${siteBaseUrl}/LOGO-001.png`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'WebSite',
          '@id': `${siteBaseUrl}/#website`,
          url: `${siteBaseUrl}/`,
          name: 'JAMCO Technologies',
          description: 'Cloud ERP Software, School Management Systems & Digital Technology in Pakistan',
          publisher: { '@id': `${siteBaseUrl}/#organization` }
        },
        {
          '@type': 'SoftwareApplication',
          name: 'JAMCO School Management ERP',
          alternateName: 'The Readly ERP',
          operatingSystem: 'Cloud-based (Web & Mobile)',
          applicationCategory: 'EducationalApplication',
          description: 'Leading School Management System in Pakistan with WhatsApp Alerts, 3-Part Online Fee Challans, Biometric gate attendance, and real-time executive balance sheets.',
          offers: {
            '@type': 'Offer',
            price: '30',
            priceCurrency: 'PKR',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '30',
              priceCurrency: 'PKR',
              unitText: 'student/month'
            }
          }
        }
      ]
    }
  },

  schoolErp: {
    title: 'Best School Management Software in Pakistan | WhatsApp Alerts & 3-Part Challan ERP - JAMCO Tech',
    description: 'The #1 School Management Software in Pakistan with automatic WhatsApp alerts, 3-part bank fee challans, biometric attendance, CAIE/BISE examination engine & student-parent portals.',
    keywords: 'School Management Software Pakistan, School ERP Pakistan, Best School Software Karachi, School Management System Lahore, School Fee Challan System, School WhatsApp Alerts Pakistan, School Management System Rawalpindi, School Software Faisalabad, The Readly ERP',
    canonical: `${siteBaseUrl}/school-erp`,
    ogImage: `${siteBaseUrl}/LOGO-001.png`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'SoftwareApplication',
          name: 'JAMCO School Management ERP',
          operatingSystem: 'Cloud / Web / iOS / Android',
          applicationCategory: 'EducationalApplication',
          description: 'Comprehensive Pakistani School Management Software featuring automatic WhatsApp fee receipts, 3-part bank challans (Meezan, HBL, Allied), exam card generator, biometric attendance, and staff payroll.',
          featureList: [
            '1-Click WhatsApp Fee Alerts & Payment Receipts',
            '3-Part Bank Challan Printing (Meezan, HBL, Allied, 1Link)',
            'Biometric & RFID Student Gate Attendance',
            'Dynamic Exam Grading Engine (BISE & Cambridge CAIE)',
            'Daily Automated Cash & Bank Balance Sheet for Owners',
            'Parent & Teacher Mobile App Portal'
          ],
          offers: {
            '@type': 'Offer',
            price: '30',
            priceCurrency: 'PKR',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '30',
              priceCurrency: 'PKR',
              unitText: 'student/month'
            }
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBaseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'School Management ERP', item: `${siteBaseUrl}/school-erp` }
          ]
        }
      ]
    }
  },

  hospitalHms: {
    title: 'Hospital Management System (HMS) Pakistan | Clinic, OPD, IPD & Pharmacy Software - JAMCO Tech',
    description: 'Cloud-based Hospital Management System (HMS) for clinics, healthcare networks, and hospitals across Pakistan. Includes OPD/IPD tokens, EMR, lab test reporting, and pharmacy POS.',
    keywords: 'Hospital Management System Pakistan, HMS Software Karachi, Clinic Management Software Lahore, OPD Token System, Medical Record Software Pakistan, Pharmacy POS Pakistan, Healthcare ERP Pakistan, Diagnostic Lab Software',
    canonical: `${siteBaseUrl}/hospital-hms`,
    ogImage: `${siteBaseUrl}/LOGO-001.png`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'SoftwareApplication',
          name: 'JAMCO Hospital Management System (HMS)',
          operatingSystem: 'Cloud-based / Web',
          applicationCategory: 'HealthApplication',
          description: 'End-to-end Pakistani hospital and clinic software handling OPD queues, IPD bed allocations, electronic medical records (EMR), laboratory reporting, and pharmacy batch inventory.',
          featureList: [
            'OPD Digital Token & Appointment Queuing',
            'IPD Admission, Bed Allocation & Discharge Summaries',
            'Diagnostic Lab Test Orders & Thermal Print Reports',
            'Pharmacy Expiry Alert & Barcode POS Billing',
            'Doctor Commission Split & Real-time Consultation Ledger'
          ]
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBaseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Hospital Management (HMS)', item: `${siteBaseUrl}/hospital-hms` }
          ]
        }
      ]
    }
  },

  inventoryPos: {
    title: 'Point of Sale (POS) & Inventory Management Software Pakistan | Retail ERP - JAMCO Tech',
    description: 'High-speed POS and cloud inventory management software for retail stores, supermarkets, pharmacies, and wholesale businesses across Pakistan with barcode billing, ledger, and stock alerts.',
    keywords: 'POS Software Pakistan, Inventory Management Software Karachi, Retail POS Lahore, Supermarket Billing Software, FBR Integrated POS Software Pakistan, Barcode POS System, Stock Management Software, Multi-Branch Retail ERP',
    canonical: `${siteBaseUrl}/inventory-pos`,
    ogImage: `${siteBaseUrl}/LOGO-001.png`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'SoftwareApplication',
          name: 'JAMCO Cloud POS & Inventory System',
          operatingSystem: 'Cloud-based / Offline-first Desktop & Web',
          applicationCategory: 'BusinessApplication',
          description: 'Modern barcode retail billing software, multi-warehouse inventory tracking, supplier ledgers, customer credit khata, and profit/loss reporting.',
          featureList: [
            'Rapid Barcode Scanning & Thermal Receipt Printing',
            'Real-Time Multi-Warehouse Stock Transfers',
            'Low Stock Alerts & Automated Purchase Reorders',
            'Customer Credit (Khata) & Vendor Ledger Management',
            'FBR-Ready Fiscal Invoicing Capabilities'
          ]
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBaseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Inventory & POS System', item: `${siteBaseUrl}/inventory-pos` }
          ]
        }
      ]
    }
  },

  webDevelopment: {
    title: 'Custom Web Development Services in Pakistan | Modern React & Cloud Apps - JAMCO Tech',
    description: 'Professional web development services in Pakistan. JAMCO Technologies crafts custom React, Next.js, and cloud-native web applications, corporate websites, and enterprise software solutions.',
    keywords: 'Web Development Company Pakistan, Website Design Karachi, Custom Web Application Lahore, Full Stack Developers Islamabad, Corporate Web Design Pakistan, React Nextjs Web Agency Pakistan, Cloud Web Portal Development',
    canonical: `${siteBaseUrl}/web-development`,
    ogImage: `${siteBaseUrl}/LOGO-001.png`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'Service',
          name: 'Custom Web Development & Cloud Engineering',
          provider: { '@id': `${siteBaseUrl}/#organization` },
          areaServed: 'PK',
          description: 'Bespoke corporate websites, high-speed single-page applications, custom SaaS web platforms, and mobile-responsive portal engineering built with modern frameworks.',
          serviceType: 'Web Development'
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBaseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Web Development', item: `${siteBaseUrl}/web-development` }
          ]
        }
      ]
    }
  },

  digitalMarketing: {
    title: 'Digital Marketing & SEO Services in Pakistan | High-ROI Performance Marketing - JAMCO Tech',
    description: 'Results-driven digital marketing agency in Pakistan. Specialist Google SEO ranking, Meta & Facebook advertising, Google Search Ads (PPC), local SEO Karachi & performance marketing.',
    keywords: 'Digital Marketing Agency Pakistan, SEO Services Karachi, Google Ads Agency Lahore, Social Media Marketing Islamabad, Best SEO Agency Pakistan, Local SEO Services Pakistan, Lead Generation Agency Pakistan',
    canonical: `${siteBaseUrl}/digital-marketing`,
    ogImage: `${siteBaseUrl}/LOGO-001.png`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'Service',
          name: 'Digital Marketing & Search Engine Optimization',
          provider: { '@id': `${siteBaseUrl}/#organization` },
          areaServed: 'PK',
          description: 'Comprehensive digital growth services including on-page and technical SEO, Google Search Ads, Meta performance marketing, and verified business lead generation.',
          serviceType: 'Digital Marketing & SEO'
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBaseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Digital Marketing', item: `${siteBaseUrl}/digital-marketing` }
          ]
        }
      ]
    }
  },

  about: {
    title: 'About JAMCO Technologies | Leading Enterprise Cloud Software & Tech Partner in Pakistan',
    description: 'Discover JAMCO Technologies: Pakistan\'s trusted engineering partner for school ERPs, healthcare software, retail systems, and modern digital development with dedicated local on-site support.',
    keywords: 'About JAMCO Technologies, JAMCO Tech Pakistan, Software Company Karachi, Enterprise Tech Partner Pakistan, Cloud Software Provider Pakistan, Pakistani IT Firm',
    canonical: `${siteBaseUrl}/about`,
    ogImage: `${siteBaseUrl}/LOGO-001.png`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBaseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'About Us', item: `${siteBaseUrl}/about` }
          ]
        }
      ]
    }
  },

  contact: {
    title: 'Contact JAMCO Technologies | Request Free Live Software Demo & Technical Consultation',
    description: 'Get in touch with JAMCO Technologies in Karachi, Pakistan. Call or WhatsApp +92 333 722 1552 for a free live demo of our School ERP, Hospital HMS, POS systems, or custom software.',
    keywords: 'Contact JAMCO Technologies, JAMCO Tech Phone Number, Software Demo Karachi, WhatsApp ERP Support Pakistan, School ERP Demo, Cloud Software Consultation',
    canonical: `${siteBaseUrl}/contact`,
    ogImage: `${siteBaseUrl}/LOGO-001.png`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        organizationSchema,
        {
          '@type': 'ContactPage',
          name: 'Contact JAMCO Technologies',
          description: 'Official direct contact channels for JAMCO Technologies in Karachi, Pakistan. Customer support, live software demonstrations, and sales consultations.',
          url: `${siteBaseUrl}/contact`
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBaseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: `${siteBaseUrl}/contact` }
          ]
        }
      ]
    }
  },

  notFound: {
    title: 'Page Not Found (404) | JAMCO Technologies',
    description: 'The requested page could not be found. Explore JAMCO Technologies School Management ERP, Hospital HMS, Inventory POS, and custom software solutions.',
    keywords: '404 Not Found, JAMCO Technologies',
    canonical: `${siteBaseUrl}/404`,
    ogImage: `${siteBaseUrl}/LOGO-001.png`,
    robots: 'noindex, follow'
  }
};
