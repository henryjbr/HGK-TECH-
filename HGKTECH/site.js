const $=id=>document.getElementById(id)
const data=[
['Implantação de ERP','Do planejamento à entrada em produção do Datasul.','Mapeamos os processos de cada área, configuramos os módulos e apoiamos a migração de dados. Antes da entrada em produção, testamos os fluxos com os usuários e treinamos a equipe.','M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5'],
['Consultoria de negócios','Levantamento e melhoria de processos entre áreas.','Acompanhamos o caminho de uma operação, como um pedido de venda até o recebimento. Identificamos controles paralelos e etapas repetidas e propomos ajustes nas rotinas e nas regras do Datasul.','M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4'],
['Desenvolvimento Progress','Programas sob medida para as rotinas do ERP.','Desenvolvemos relatórios, importadores e automações em Progress OpenEdge. Validamos as regras com os usuários e testamos os programas em homologação antes de colocá-los em produção.','M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18'],
['Suporte mensal','Atendimento contínuo aos usuários do Datasul.','Organizamos os chamados por impacto na operação, orientamos os usuários e investigamos a origem dos erros. Quando uma falha se repete, avaliamos ajustes de processo ou de configuração.','M3 15v-4a9 9 0 0118 0v6q0 5-8 5M3 11h4v7H5q-2 0-2-2zM21 11h-4v7h4M11 22h3'],
['Revitalização do Datasul','Revisão de parâmetros e recursos do sistema em uso.','Comparamos a configuração do ERP com os processos atuais da empresa. Revisamos cadastros, permissões e parâmetros e identificamos funções do Datasul que podem substituir planilhas e controles manuais.','M21 4v6h-6M3 20v-6h6M21 10a9 9 0 00-17-2M3 14a9 9 0 0017 2'],
['Sistemas satélites','Aplicações próprias integradas ao ERP Datasul.','Criamos portais e ferramentas para tarefas como aprovação de compras e consulta de pedidos. Definimos quais informações cada aplicação lê e devolve ao ERP e como tratar eventuais falhas de integração.','M2 2h8v8H2zM14 14h8v8h-8zM14 6h4v4M6 14v4h4']]
const modal=document.querySelector('dialog')
const plans=[
 ['Começar a usar o Datasul','Plano de implantação por área e definição de responsáveis','Roteiro de migração e conferência de cadastros','Testes com a equipe e orientação para a entrada em produção'],
 ['Reduzir o retrabalho entre equipes','Mapa das etapas, decisões e responsáveis','Identificação de tarefas repetidas e controles paralelos','Plano de melhorias por prioridade e esforço'],
 ['Automatizar uma rotina do ERP','Especificação das regras e exceções do processo','Programa em Progress com mensagens de validação','Roteiro de testes e orientações de uso'],
 ['Apoiar os usuários no dia a dia','Definição das áreas atendidas e das prioridades','Registro das causas e soluções dos chamados','Recomendações para evitar problemas recorrentes'],
 ['Adequar o Datasul aos processos atuais','Diagnóstico de cadastros, parâmetros e permissões','Revisão de funções disponíveis no ERP','Plano de ajustes e validação com os usuários'],
 ['Conectar um portal ou outro sistema ao Datasul','Desenho da troca de dados entre as aplicações','Interface para consulta ou execução da rotina','Registro de inconsistências para acompanhamento pela equipe']
]
const guide=$('guide')
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
function openGuide(){
 panels()
 guide.showModal()
}
guide.onclick=e=>{if(e.target===guide||e.target.closest('.close'))guide.close()}
for(const id of ['guideOpen','guideContact','guideFooter'])$(id).onclick=openGuide
plans.forEach(([priority],i)=>{
 const b=document.createElement('button')
 b.innerHTML=priority+arrow
 b.onclick=()=>{guide.close();$('cards').children[i].click()}
 $('goals').append(b)
})
data.forEach(([title,desc,body,path],i)=>{
$('topic').add(new Option(title))
let card=document.createElement('button')
card.innerHTML='<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg><svg><use href="#out"/></svg><strong>'+title+'</strong><p>'+desc+'</p>'
card.onclick=()=>{panels();$('service').textContent=title;$('description').textContent=body
 $('deliveries').replaceChildren(...plans[i].slice(1).map(item=>{
  const li=document.createElement('li');li.textContent=item;return li
 }))
 $('direct').href='https://wa.me/5511982499029?text='+encodeURIComponent('Olá, HGKTECH! Gostaria de saber mais sobre '+title+'.')
 modal.showModal()
 modal.scrollTop=0}
$('cards').append(card)
})
const guideLink=document.createElement('button')
guideLink.id='guideLink'
guideLink.innerHTML='Não sabe qual serviço escolher? <strong>Abrir guia</strong>'+arrow
guideLink.onclick=openGuide
$('cards').append(guideLink)
$('talk').onclick=()=>{$('topic').value=$('service').textContent;modal.close()}
modal.onclick=e=>{if(e.target===modal||e.target.closest('.close'))modal.close()}
$('form').onsubmit=e=>{e.preventDefault();window.open('https://wa.me/5511982499029?text='+encodeURIComponent('Olá, HGKTECH! '+($('company').value.trim() ? $('company').value.trim()+' aqui. ' : '')+'Gostaria de conversar sobre '+$('topic').value+'. '+$('message').value.trim()),'_blank','noopener')}
const partners=[
 ['ProKi','proki.png','https://www.proki.com.br/'],
 ['Madrial Tec','madrial.png','https://madrialtec.com.br/'],
 ['BPM Tecnologia','bpm.svg','https://bpm.tec.br/']
]
for(const [name,logo,url] of partners){
 const link=document.createElement('a')
 link.href=url
 link.target='_blank'
 link.rel='noopener noreferrer'
 link.innerHTML='<img alt="" src="'+logo+'">'+name+'<svg aria-hidden="true"><use href="#out"/></svg>'
 $('partnerLinks').append(link)
}
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')
const entries=[['Nossas soluções','#solucoes'],['Nosso método','#metodo'],['Na prática','#pratica'],['Perguntas frequentes','#duvidas'],['A HGKTECH','#sobre'],['Fale conosco','#contato','whatsapp contato']]
function search(){
 const q=normalize($('term').value),box=$('results')
 box.replaceChildren()
 function row(title,url,logo){
 const link=document.createElement('a')
 link.href=url
 if(logo){link.target='_blank';link.rel='noopener';link.innerHTML='<img alt="" src="'+logo+'">'}
 link.append(title)
 link.insertAdjacentHTML('beforeend','<svg><use href="#out"/></svg>')
 if(url==='#solucoes')link.onclick=e=>{e.preventDefault();showServices()}
 box.append(link)
 return link
 }
 const matches=partners.filter(([name])=>normalize('parceiros '+name).includes(q))
 if(matches.length){box.innerHTML='<strong>Parceiros</strong>';matches.forEach(([name,logo,url])=>row(name,url,logo))}
 const pages=entries.filter(e=>normalize(e.join(' ')).includes(q))
 if(pages.length){box.insertAdjacentHTML('beforeend','<strong>Navegação</strong>');pages.forEach(([name,url])=>row(name,url))}
 if(q)data.forEach(([title,desc,body],i)=>{
 if(normalize([title,desc,body,...plans[i]].join(' ')).includes(q))row(title,'#solucoes').onclick=e=>{e.preventDefault();$('cards').children[i].click()}
 })
 if(q){
  document.querySelectorAll('#duvidas details').forEach(item=>{
   if(!normalize(item.textContent).includes(q))return
   const link=row(item.querySelector('summary').textContent,'#duvidas')
   link.onclick=e=>{e.preventDefault();item.open=true;item.scrollIntoView({block:'center'})}
  })
  scenarios.forEach((demo,i)=>{
   if(normalize([demo.title,demo.question,demo.text,buttons[i].textContent].join(' ')).includes(q))
    row(demo.title,'#pratica').onclick=()=>renderDemo(i)
  })
  if(normalize('guia de soluções escolher serviço').includes(q))row('Guia de soluções','#contato').onclick=e=>{e.preventDefault();openGuide()}
 }
 if(!box.children.length)box.textContent='Nenhum resultado. Tente outro termo.'
}
function panels(id){
 const menuOpen=['menu','services','partners'].includes(id)
 $('partnerLinks').hidden=id!=='partners'
 $('partners').setAttribute('aria-expanded',id==='partners')
 $('cards').hidden=id!=='services'
 $('solutions').setAttribute('aria-expanded',id==='services')
 $('heroSolutions').setAttribute('aria-expanded',id==='services')

 $('search').hidden=id!=='find'
 $('nav').classList.toggle('open',menuOpen)
 for(let key of ['menu','find'])$(key).setAttribute('aria-expanded',key==='menu'?menuOpen:id==='find')
 if(id==='find'){$('term').value='';search();$('term').focus()}
}
$('term').oninput=search
$('term').onkeydown=e=>{if(e.key==='Enter')$('results').querySelector('a')?.click()}

function showServices(){
 panels('services')
 $('cards').firstElementChild.focus({preventScroll:true})
}
$('solutions').onclick=()=>panels($('cards').hidden?'services':(matchMedia('(max-width:960px)').matches?'menu':''))
if(location.hash==='#solucoes')showServices()


$('footSolutions').onclick=showServices
$('heroSolutions').onclick=()=>$('cards').hidden?showServices():panels()

$('partners').onclick=()=>panels($('partnerLinks').hidden?'partners':(matchMedia('(max-width:960px)').matches?'menu':''))

document.addEventListener('click',e=>{
 if(e.target.closest('#solutions,#partners,#footSolutions,#heroSolutions,#cards,#results'))return
 const toggle=e.target.closest('#menu,#find')
 if(toggle)panels(toggle.getAttribute('aria-expanded')==='true'?'':toggle.id)
 else if(!e.target.closest('#search')||e.target.closest('a,#dismiss'))panels('')
})
$('results').addEventListener('click',e=>{if(e.target.closest('a')&&!$('search').hidden)panels()})
document.onkeydown=e=>{
 if(e.key==='Escape'){
 if(!$('search').hidden)$('find').focus()
 else if($('nav').classList.contains('open'))(matchMedia('(max-width:960px)').matches?$('menu'):($('cards').hidden?$('partners'):$('solutions'))).focus()
 panels()
 }}
// A distância até as bordas controla a entrada e a saída nos dois sentidos.
// A navegação fixa, os diálogos e os controles de pausa permanecem visíveis.
const sections = [...document.querySelectorAll('main > section[id]')]
const navLinks = document.querySelectorAll('nav > a')
const blocks = [...document.querySelectorAll(`
  .hero .copy, .hero .art, #metodo img, #metodo .split > div > :is(small,h2),
  #metodo li, #pratica .pad > :is(small,h2,p), .scenarios, .story, .monitor,
  #sobre .split > *, #diferenciais .pad > :is(small,h2), .points article,
  #diferenciais .btn, #duvidas .split > div:first-child, #duvidas details,
  .contact-intro, #form, .contact-links, .footgrid > div
`)]
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
const bar = document.querySelector('header')
let scheduled = false
function updatePage() {
  scheduled = false
  const height = innerHeight
  const headerHeight = bar.offsetHeight
  let id = 'inicio'
  for (const section of sections) {
    if (section.getBoundingClientRect().top < height * .35) id = section.id
  }

  // Primeiro todas as leituras de posição, depois as alterações de estilo.
  const boxes = reduceMotion.matches ? [] : blocks.map(block => block.getBoundingClientRect())
  bar.classList.toggle('solid', scrollY > 25)
  for (const link of navLinks) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
  boxes.forEach((box, i) => {
    const above = box.bottom - headerHeight
    const below = height - box.top
    const range = Math.min(170, height * .22, Math.max(85, box.height * .62))
    const visibility = Math.min(1, Math.max(0, Math.min(above, below) / range))
    const style = blocks[i].style
    const alpha = visibility.toFixed(2)
    const lift = ((above < below ? -18 : 18) * (1 - visibility)).toFixed(1) + 'px'
    if (style.getPropertyValue('--visibility') !== alpha) style.setProperty('--visibility', alpha)
    if (style.getPropertyValue('--lift') !== lift) style.setProperty('--lift', lift)
  })
}
function scheduleUpdate() {
  if (scheduled) return
  scheduled = true
  requestAnimationFrame(updatePage)
}
updatePage()
blocks.forEach(block => block.classList.add('reveal'))
window.addEventListener('scroll', scheduleUpdate, {passive: true})
window.addEventListener('resize', scheduleUpdate)
reduceMotion.addEventListener('change', scheduleUpdate)
// Recalcula as posições ao abrir uma pergunta ou mudar a demonstração.
new ResizeObserver(scheduleUpdate).observe(document.body)

// O formulário já oferece o WhatsApp, sem o atalho por cima dos campos.
new IntersectionObserver(([entry]) => {
 $('quick').hidden = entry.isIntersecting
}).observe($('contato'))

const scenarios=[
 {
 title:'Monitor de integrações',question:'Onde a troca de dados parou?',
 text:'Um painel pode reunir os registros enviados ao Datasul e separar os que precisam de revisão. A equipe identifica o motivo da falha sem conferir cada registro manualmente.',
 service:5,done:'integrados',unit:'registros',action:'Ver sistemas satélites',
 rows:[
 ['Catálogo de produtos',42,2,'Dois itens estão sem correspondência no Datasul. A equipe pode revisar os códigos antes de reenviar os registros.'],
 ['Cadastro de clientes',32,0,'Todos os cadastros deste lote foram integrados. Nenhuma ação pendente.'],
 ['Tabelas de preços',26,1,'Uma tabela tem datas de vigência sobrepostas. É preciso confirmar qual período deve prevalecer.']]
 },
 {
 title:'Revisão de acessos',question:'Os acessos acompanham as mudanças de função?',
 text:'Ao comparar as permissões atuais com as atividades de cada cargo, os gestores conseguem revisar exceções e decidir quais acessos manter.',
 service:4,done:'revisados',unit:'perfis',action:'Conhecer a revitalização do Datasul',
 rows:[
 ['Perfis por função',18,3,'Três perfis incluem funções de outra área. O gestor pode confirmar se essas permissões ainda são necessárias.'],
 ['Perfis por unidade',12,1,'Um perfil permite consultar duas unidades. A abrangência precisa ser confirmada pelo responsável.'],
 ['Acessos temporários',10,0,'Os perfis temporários já foram conferidos com os responsáveis.']]
 },
 {
 title:'Fechamento mensal',question:'O que falta para concluir o mês?',
 text:'Uma lista compartilhada mostra quais conferências já terminaram e quais ainda dependem de outra equipe. Assim, cada responsável sabe onde concentrar o trabalho.',
 service:1,done:'concluídas',unit:'tarefas',action:'Conhecer a consultoria de negócios',
 rows:[
 ['Conferência de saldos',8,2,'Duas contas apresentam diferenças entre os relatórios de origem e o razão. A equipe contábil precisa conferir os critérios dos relatórios.'],
 ['Custos industriais',6,1,'A última conferência depende da validação do apontamento de produção pela equipe de custos.'],
 ['Validação fiscal',6,0,'As conferências previstas para a equipe fiscal foram concluídas.']]
 }
]
const buttons=[...document.querySelectorAll('.scenarios button')]
function renderDemo(i){
 const demo=scenarios[i]
 buttons.forEach((b,n)=>b.setAttribute('aria-pressed',i===n))
 $('question').textContent=demo.question
 $('answer').textContent=demo.text
 $('demoService').innerHTML=demo.action+arrow
 $('demoService').onclick=()=>$('cards').children[demo.service].click()
 $('demoTitle').textContent=demo.title
 const total=demo.rows.reduce((sum,row)=>sum+row[1],0)
 const pending=demo.rows.reduce((sum,row)=>sum+row[2],0)
 const rate=Math.round(100*(total-pending)/total)
 $('fraction').textContent=rate+'%'
 $('ring').style.setProperty('--rate',rate+'%')
 $('metric').textContent=(total-pending)+' de '+total+' '+demo.unit+' '+demo.done
 $('outstanding').textContent=pending+' pendências'
 const rows=demo.rows.map(([label,count,remaining,detail])=>{
  const button=document.createElement('button')
  button.innerHTML='<span>'+label+'</span><b>'+(count-remaining)+'/'+count+'</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>'
  button.setAttribute('aria-controls','recordInfo')
  button.onclick=()=>{
   rows.forEach(r=>r.setAttribute('aria-pressed',r===button))
   $('recordInfo').textContent=detail
  }
  return button
 })
 $('records').replaceChildren(...rows)
 rows[0].click()
}
buttons.forEach((b,i)=>b.onclick=()=>renderDemo(i))
renderDemo(0)
