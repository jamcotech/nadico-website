import React, { useEffect } from 'react';

/**
 * Universal SEO & Meta Management Component for JAMCO Technologies
 * Handles dynamic title, meta tags, OpenGraph, Twitter Cards, canonicals & JSON-LD schema.
 */
export default function SEO({
  title,
  description,
  keywords,
  canonical,
  ogImage = '/LOGO-001.png',
  schema
}) {
  useEffect(() => {
    // 1. Update Document Title
    if (title) {
      document.title = title;
    }

    // Helper to update or create meta tags
    const setMetaTag = (attrName, attrValue, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // Helper to update or create link tags
    const setLinkTag = (rel, href) => {
      if (!href) return;
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    // 2. Standard Meta Tags
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords);

    // 3. Canonical URL
    if (canonical) {
      setLinkTag('canonical', canonical);
    }

    // 4. OpenGraph Tags
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonical || window.location.href);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:site_name', 'JAMCO Technologies');
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:locale', 'en_PK');

    // 5. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);

    // 6. JSON-LD Dynamic Schema
    const schemaScriptId = 'dynamic-jsonld-schema';
    let schemaScript = document.getElementById(schemaScriptId);
    if (schema) {
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.id = schemaScriptId;
        schemaScript.type = 'application/ld+json';
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(schema, null, 2);
    } else if (schemaScript) {
      schemaScript.remove();
    }
  }, [title, description, keywords, canonical, ogImage, schema]);

  return null;
}
