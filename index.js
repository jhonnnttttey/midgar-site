export default {
  async fetch() {
    const html = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Midgar Mineradora WOW</title>
<style>
body{background:#0f172a;color:#fff;font-family:sans-serif;padding:20px}
.box{max-width:420px;margin:auto;background:#1e293b;padding:20px;border-radius:10px}
input,button{width:100%;padding:10px;margin-top:10px;border-radius:6px;border:none;box-sizing:border-box}
input{background:#0f172a;color:#fff;border:1px solid #334155}
button{background:#0284c7;color:#fff;font-weight:bold}
pre{background:#020617;padding:10px;border-radius:6px;height:120px;overflow:auto;font-size:12px;color:#38bdf8}
</style></head><body><div class="box">
<h3>⛏️ Midgar Mineradora</h3>
<input id="w" placeholder="Carteira Wownero (WOW)">
<input id="b" placeholder="Link da Ponte (wss://...trycloudflare.com)">
<button onclick="go()">Ligar Mineração</button>
<pre id="l">Aguardando ponte...</pre>
</div><script>
let ws;
function log(t){const l=document.getElementById('l');l.textContent+='\n> '+t;l.scrollTop=l.scrollHeight;}
function go(){
  if(ws){ws.close();ws=null;return;}
  const w=document.getElementById('w').value.trim();
  let b=document.getElementById('b').value.trim().replace(/^http/,'ws');
  if(!w||!b)return alert('Preencha carteira e ponte');
  log('Conectando '+b);
  ws=new WebSocket(b);
  ws.onopen=()=>{log('Conectado!');ws.send(JSON.stringify({id:1,jsonrpc:'2.0',method:'login',params:{login:w,pass:'x'}}));};
  ws.onmessage=e=>log('Pool: '+e.data.slice(0,80));
  ws.onerror=()=>log('Erro na ponte');
  ws.onclose=()=>{log('Desconectado');ws=null;};
}
</script></body></html>`;
    return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8'}});
  }
};
