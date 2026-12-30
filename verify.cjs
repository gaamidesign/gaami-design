const fs=require('fs'),vm=require('vm'),assert=require('assert');
let handler;
const fakeHttp={createServer(fn){handler=fn;return {listen(){}}}};
const context={require:n=>n==='http'?fakeHttp:require(n),process,console,URL,Date,Array,Number,String};
vm.runInNewContext(fs.readFileSync('server.cjs','utf8').replace(/^\uFEFF/,''),context);
for(const url of ['/','/founder','/get-in-touch','/projects','/about','/services','/services/interior-design','/process','/inspiration','/privacy','/missing']){
 let status=200,body='';const res={writeHead(n){status=n;return this},setHeader(){},end(v){body=v||''}};
 handler({url},res);assert.equal(status,url==='/missing'?404:200);assert(body.length>0);if(url==='/'){assert(!body.includes('START A CONVERSATION'));assert(body.includes('socialIconLink'))}console.log(url,status,body.length);
}
new vm.Script(fs.readFileSync('public/client.js','utf8'));
console.log('Route rendering and client syntax verified.');

