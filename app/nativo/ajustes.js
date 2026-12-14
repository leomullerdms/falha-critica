// Aplica nativo/ajustes.json num texto de index.html. Usado pelo app de PC e pelo script que copia o site.
const A=require('./ajustes.json');
function ajustar(html,{exigir=false}={}){
 const faltando=[];
 for(const [de,para,todas] of A.itens){
  if(!html.includes(de)){faltando.push(de.slice(0,60));continue}
  html=todas?html.split(de).join(para):html.replace(de,()=>para);
 }
 if(exigir&&faltando.length)throw new Error('Ajustes não encontrados no index.html: '+faltando.join(' | '));
 return html;
}
module.exports={ajustar};
