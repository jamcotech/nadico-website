/**
 * Safe, Privacy-Compliant Event Tracking & Analytics Dispatcher for JAMCO Technologies
 * Automatically interfaces with Google Analytics 4 (gtag.js) and Google Tag Manager (dataLayer).
 */

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

  // Initialize dataLayer if not yet initialized
  window.dataLayer = window.dataLayer || [];
  
  const payload = {
    event: eventName,
    ...params,
    timestamp: new Date().toISOString()
  };

  window.dataLayer.push(payload);

  // If gtag is present (GA4 direct script)
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

// Global click delegation for lead generation tracking (WhatsApp, Phone, Demo)
if (typeof window !== 'undefined') {
  window.addEventListener('click', (e) => {
    const target = e.target.closest('a');
    if (!target) return;

    const href = target.getAttribute('href') || '';

    // 1. WhatsApp Click Tracking
    if (href.includes('wa.me') || href.includes('whatsapp.com')) {
      trackEvent('whatsapp_click', {
        destination: href,
        page_location: window.location.pathname
      });
    }

    // 2. Phone Call Click Tracking
    else if (href.startsWith('tel:')) {
      trackEvent('phone_call_click', {
        phone_number: href.replace('tel:', ''),
        page_location: window.location.pathname
      });
    }

    // 3. Live ERP Demo Click Tracking
    else if (href.includes('thereadlyerp.vercel.app')) {
      trackEvent('live_demo_click', {
        demo_url: href,
        page_location: window.location.pathname
      });
    }
  });
}
