// Run against a completed Next.js build, optionally passing the app directory.
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const app = path.resolve(process.argv[2] || '.next/server/app');
function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const name = path.join(dir, entry.name);
    return entry.isDirectory() ? files(name) : name.endsWith('.html') ? [name] : [];
  });
}
const pages = files(app);
assert(pages.length > 10, 'Expected a completed production build');
const read = name => fs.readFileSync(path.join(app, name + '.html'), 'utf8');
const home = read('index');
const founder = read('founder');
const enquiry = read('get-in-touch');
assert(founder.includes('Founder and Principal Designer'), 'Founder title missing');
assert(!founder.includes('Senior Interior Designer'), 'Old founder title present');
for (const text of ['Sravani Pandiri', 'Connect on LinkedIn']) assert(founder.includes(text), text);
for (const text of ['Instagram', 'YouTube', 'Facebook', 'Explore Projects']) assert(home.includes(text), text);
for (const text of ['Full name', 'Phone number', 'Email address', 'Project type', 'Google Map of Hyderabad']) assert(enquiry.includes(text), text);
const missing = new Set();
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  for (const match of html.matchAll(/href="(\/[^"#?]*)[^" ]*"/g)) {
    const route = decodeURIComponent(match[1]);
    if (route.startsWith('/_next/') || route.startsWith('/brand/') || route.startsWith('/photos/')) continue;
    const target = route === '/' ? 'index' : route.slice(1).replace(/\/$/, '');
    if (!fs.existsSync(path.join(app, target + '.html'))) missing.add(route);
  }
}
assert.deepStrictEqual([...missing], [], 'Unresolved internal page links');
console.log(`Checked ${pages.length} rendered pages, internal links, founder, social links and enquiry markup.`);
