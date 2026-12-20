/* Local stand-in for the starter generator.js (same job, zero dependencies).
   If the organisers' own generator.js uses different field names, app code normalises
   id/ts|timestamp/level|severity/service|source/message|msg in norm(). */
(function(g){
  'use strict';
  const LEVELS=['INFO','INFO','INFO','INFO','INFO','INFO','DEBUG','DEBUG','WARN','WARN','ERROR'];
  const SERVICES=['auth','api','db','cache','worker','gateway','billing','search'];
  const TEMPLATES=['request completed in %ms','user %n logged in','cache miss for key %k','connection pool at %p%','retrying upstream call (attempt %a)','payload validated','job %n queued','timeout after %ms','slow query detected (%ms)','token refreshed for user %n','disk usage at %p%','health check passed','rate limit hit for client %n','deployment %n rolled out'];
  const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)];
  const FILL={ms:()=>(R(900)+1)+'ms',n:()=>R(9999),k:()=>'k_'+R(99999).toString(36),p:()=>R(100),a:()=>R(5)+1};
  let id=0;
  function make(ts){return{id:++id,ts,level:pick(LEVELS),service:pick(SERVICES),message:pick(TEMPLATES).replace(/%([a-z]+)/g,(_,k)=>FILL[k]())}}
  g.LogGenerator={
    initial(n){const t0=Date.now()-n*40,out=new Array(n);for(let i=0;i<n;i++)out[i]=make(t0+i*40);return out},
    next(){return make(Date.now())}
  };
})(window);
