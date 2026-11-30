import fs from 'node:fs';
import path from 'node:path';

console.log('====================================================');
console.log(' JAMCO TECH - AUTOMATED WEBSITE HEALTH & SEO AUDIT  ');
console.log('====================================================\n');

let passedTests = 0;
let failedTests = 0;
let warnings = 0;

function assert(condition, message, isWarning = false) {
  if (condition) {
    console.log(`  [PASS] ${message}`);
    passedTests++;
  } else if (isWarning) {
    console.log(`  [WARN] ${message}`);
    warnings++;
  } else {
    console.log(`  [FAIL] ${message}`);
    failedTests++;
  }
}

// ----------------------------------------------------
// TEST SUITE 1: Core Asset Verification
// ----------------------------------------------------
console.log('--- Test Suite 1: Brand & Favicon Assets ---');
const requiredAssets = [
  'public/LOGO-001.png',
  'public/favicon.svg',
  'public/favicon.png',
  'public/favicon.ico',
  'public/apple-touch-icon.png',
  'public/robots.txt',
  'public/sitemap.xml'
];

for (const asset of requiredAssets) {
  assert(fs.existsSync(asset), `Asset exists: ${asset}`);
}

// ----------------------------------------------------
// TEST SUITE 2: Security & Vercel Configuration
// ----------------------------------------------------
console.log('\n--- Test Suite 2: Security & Deployment Config ---');
const vercelPath = 'vercel.json';
assert(fs.existsSync(vercelPath), 'vercel.json exists');

if (fs.existsSync(vercelPath)) {
  const vercelConfig = JSON.parse(fs.readFileSync(vercelPath, 'utf-8'));
  assert(Array.isArray(vercelConfig.headers), 'vercel.json has security headers configured');
  
  const allHeaders = vercelConfig.headers.flatMap(h => h.headers || []);
  const headerKeys = allHeaders.map(h => h.key.toLowerCase());

  assert(headerKeys.includes('x-content-type-options'), 'X-Content-Type-Options header present');
  assert(headerKeys.includes('x-frame-options'), 'X-Frame-Options header present');
  assert(headerKeys.includes('x-xss-protection'), 'X-XSS-Protection header present');
  assert(headerKeys.includes('referrer-policy'), 'Referrer-Policy header present');
  assert(headerKeys.includes('strict-transport-security'), 'HSTS Strict-Transport-Security header present');
  assert(headerKeys.includes('permissions-policy'), 'Permissions-Policy header present');
}

// ----------------------------------------------------
// TEST SUITE 3: XML Sitemap & Robots.txt Integrity
// ----------------------------------------------------
console.log('\n--- Test Suite 3: Sitemap & Crawlability ---');
const sitemapContent = fs.readFileSync('public/sitemap.xml', 'utf-8');
assert(sitemapContent.includes('<urlset') && sitemapContent.includes('</urlset>'), 'Sitemap is valid XML format');
assert(sitemapContent.includes('https://jamco.pk/'), 'Sitemap contains homepage URL');
assert(sitemapContent.includes('https://jamco.pk/school-erp'), 'Sitemap contains /school-erp');
assert(sitemapContent.includes('https://jamco.pk/hospital-hms'), 'Sitemap contains /hospital-hms');
assert(sitemapContent.includes('https://jamco.pk/inventory-pos'), 'Sitemap contains /inventory-pos');
assert(sitemapContent.includes('https://jamco.pk/web-development'), 'Sitemap contains /web-development');
assert(sitemapContent.includes('https://jamco.pk/digital-marketing'), 'Sitemap contains /digital-marketing');
assert(sitemapContent.includes('https://jamco.pk/about'), 'Sitemap contains /about');
assert(sitemapContent.includes('https://jamco.pk/contact'), 'Sitemap contains /contact');

const robotsContent = fs.readFileSync('public/robots.txt', 'utf-8');
assert(robotsContent.includes('User-agent: *'), 'Robots.txt has User-agent directive');
assert(robotsContent.includes('Allow: /'), 'Robots.txt allows search crawlers');
assert(robotsContent.includes('Sitemap: https://jamco.pk/sitemap.xml'), 'Robots.txt references sitemap');

// ----------------------------------------------------
// TEST SUITE 4: Pre-rendered HTML Static Fallback Routes
// ----------------------------------------------------
console.log('\n--- Test Suite 4: Dist & Pre-rendered SEO Routes ---');
const distRoutes = [
  'dist/index.html',
  'dist/school-erp.html',
  'dist/hospital-hms.html',
  'dist/inventory-pos.html',
  'dist/web-development.html',
  'dist/digital-marketing.html',
  'dist/about.html',
  'dist/contact.html',
  'dist/404.html'
];

for (const file of distRoutes) {
  if (fs.existsSync(file)) {
    const html = fs.readFileSync(file, 'utf-8');
    const hasTitle = /<title>(.*?)<\/title>/.test(html);
    const hasDesc = /<meta\s+name="description"\s+content="(.*?)"/i.test(html);
    const hasCanonical = /<link\s+rel="canonical"\s+href="(.*?)"/i.test(html);
    const hasOgTitle = /<meta\s+property="og:title"/i.test(html);
    const hasOgImage = /<meta\s+property="og:image"/i.test(html);

    assert(hasTitle, `${file}: <title> tag present`);
    assert(hasDesc, `${file}: <meta description> present`);
    assert(hasCanonical, `${file}: <link canonical> present`);
    assert(hasOgTitle && hasOgImage, `${file}: OpenGraph meta tags present`);

    // Verify JSON-LD Schema
    const schemaMatch = html.match(/<script\s+type="application\/ld\+json">(.*?)<\/script>/s);
    if (file !== 'dist/404.html') {
      if (schemaMatch) {
        try {
          JSON.parse(schemaMatch[1]);
          assert(true, `${file}: Valid JSON-LD Schema syntax`);
        } catch (e) {
          assert(false, `${file}: Invalid JSON-LD Schema syntax: ${e.message}`);
        }
      } else {
        assert(false, `${file}: Missing JSON-LD Schema`);
      }
    }
  } else {
    assert(false, `Pre-rendered file exists: ${file} (Run build first)`, true);
  }
}

// ----------------------------------------------------
// SUMMARY
// ----------------------------------------------------
console.log('\n====================================================');
console.log(` RESULTS: ${passedTests} Passed, ${failedTests} Failed, ${warnings} Warnings`);
console.log('====================================================');

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log('All automated health and SEO checks passed successfully!\n');
  process.exit(0);
}
