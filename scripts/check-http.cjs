// Run from the project root after `npm run build`.
const { spawn } = require('child_process');
const assert = require('assert');
const port = Number(process.env.TEST_PORT || 3217);
const request = (route, options = {}) => fetch(`http://127.0.0.1:${port}${route}`, { ...options, signal: AbortSignal.timeout(2000) });
const server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '-p', String(port)], { stdio: 'pipe' });
let output = '';
server.stdout.on('data', data => { output += data; });
server.stderr.on('data', data => { output += data; });
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
(async () => {
  try {
    let ready = false;
    for (let i = 0; i < 60; i++) {
      if (server.exitCode !== null) throw new Error('Server exited: ' + output);
      try { const response = await request('/'); if (response.ok) { ready = true; break; } } catch {}
      await sleep(500);
    }
    assert(ready, 'Production server did not become reachable: ' + output);
    for (const route of ['/founder', '/get-in-touch', '/projects', '/services/interior-design', '/process', '/inspiration', '/privacy', '/robots.txt', '/sitemap.xml']) {
      const response = await request(route);
      assert.strictEqual(response.status, 200, route);
    }
    const redirect = await request('/contact', { redirect: 'manual' });
    assert.strictEqual(redirect.status, 308, '/contact redirect');
    console.log('Production HTTP routes and contact redirect passed.');
  } catch (error) { console.error(error); process.exitCode = 1; }
  finally { server.kill(); }
})();
