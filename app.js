const C=[
['casamento','Casamento','wc:Convites|wd:Cerimônia e festa|wl:Padrinhos e lembranças','x0'],
['festas','Aniversário e festas','af:Festa temática e embalagens|al:Lembrancinhas','x20'],
['mozao','Presentes para o mozão','mf:Fotos e álbuns|mc:Chaveiros e kits|mr:Roupas e presentes|mj:Jogos e quebra-cabeças','x26'],
['criancas','Crianças e escola','ke:Volta às aulas|kj:Jogos e diversão','96'],
['papelaria','Papelaria criativa','pa:Cadernos|pb:Agendas e planners|pc:Calendários e blocos|pd:Fichários e acessórios|pe:Cadernetas de saúde|br:Reformas e cadernos costurados','24'],
['canecas','Canecas e mousepads','sc:Canecas e xícaras|sm:Mousepads','140'],
['texteis','Camisas, bolsas e DTF','tc:Camisas|tb:Nécessaires e ecobags|td:Toalhinhas e DTF','152'],
['resina','Rosas eternas e resina','rr:Rosas eternas|rs:Peças em resina','x71'],
['bordados','Bordados','bb:Bordados','120'],
['empresas','Empresas e brindes','ek:Kits corporativos','k0']];
// nome|preço (0 = orçamento)|detalhes|categorias|foto ou emoji|qtd mínima:preço
const D=`Calendário Musical|30|13x21 cm, wire-o, código de músicas em cada mês|pc|15
Calendário Álbum|22|10x15 cm, tema e fotos em todos os meses|pc|16
Calendário Dreams|20|10x15 cm, wire-o, tema à escolha|pc|17|5:18
Mini calendário destacável|4|6x7,5 cm, capa 240g|pc|18
Mini calendário cartonado|12|6x7,5 cm, wire-o, capa dura|pc|18
Bloco Office A6 com caneta|22|Capa dura, 70 folhas, elástico|pc|19
Bloco Office A6 sem caneta|20|Capa dura, 70 folhas, elástico|pc|x53
Bloco A6 capa mole|7|50 folhas, espiral|pc|x54|8:6.5
Bloquinho Petit A7|12|Capa dura, 70 folhas|pc|20|5:11.5
Bloco A7 capa mole|5|50 folhas, espiral|pc|x55|8:4.5
Bloco de pedidos A5 blocado|35|90 folhas, receituário ou recibos|pc|x56
Bloco de pedidos A5 wire-o|40|90 folhas, receituário ou recibos|pc|x56
Notes A7|6|Capa fotográfica, 50 folhas destacáveis|pc|23|10:5.5
Caderno Bloom A5 espiral|70|200 páginas, bolsinho e tassel|pa|x49
Caderno Bloom A5 wire-o|75|200 páginas, bolsinho e tassel|pa|x50
Caderno Mezzo A6 pautado|30|100 folhas. Tassel +R$ 2|pa|x51
Caderno Mezzo A6 sem pauta|28|Lisas, pontilhadas ou quadriculadas. Tassel +R$ 2|pa|x52
Caderninho Slim|25|9,5x21 cm, 75 folhas|pa|26
Caderno Colegial|120|18,5x25 cm, 200 folhas, wire-o|pa|27
Agenda Dia a Dia A5|85|1 dia por página, datada|pb|30
Agenda Twodays A5|70|2 dias por página, datada ou não|pb|31
Agenda de Agendamentos A5|85|1 dia por página, datada ou permanente|pb|32
Mini agenda A6|65|1 dia por página. Cartela de adesivos +R$ 3|pb|33
Planner Semanal A5|35|60 semanas, folhas 90g|pb|35
Daily Planner A5|75|300 páginas, não datado|pb|40
Planner Mensal|45|18x18 cm, 36 meses|pb|39
Multiplanner|100|5 cadernos trocáveis. Caderno extra R$ 25|pb|36
Planner Pessoal A5|85|Autoconhecimento e exercícios diários|pb|49
Planner Financeiro A5|120|Rendas, dívidas, contas e metas|pb|42
Planner Devocional|100|5 cadernos: anotações, oração, gratidão e mais. Extra R$ 25|pb|45
Caderno extra para planner|25|Para Multiplanner ou Devocional|pb|36
Fichário Frame|130|21,5x16 cm, 120 folhas, 4 divisórias. Refil 100 folhas R$ 50|pd|55
Fichário Mood|140|21,5x20 cm, 120 folhas. Refil 100 folhas R$ 50|pd|56
Refil de fichário|50|100 folhas|pd|x57
Chaveiro de notas adesivas|10|4,5x5,5 cm, 100 folhas|pd|61
Sticky Notes|18|7,6x10,2 cm, capa dura, 100 notas|pd|59
Caderneta Pet|35|Vacinas, vermífugo, consultas e fotos|pe|62
Caderneta da Gestante|75|Completa, com brinde cartão do SUS|pe|x58
Reforma: Caderneta da Gestante|50|Reforma com cartão do SUS personalizado|pe|63
Caderneta da Criança|80|Completa, com brinde cartão do SUS|pe|64
Reforma: Caderneta da Criança|60|Reforma com cartão do SUS personalizado|pe|x60
Caderneta do Idoso|85|Completa, com brinde cartão do SUS|pe|65
Reforma: Caderneta do Idoso|60|Reforma com cartão do SUS personalizado|pe|x59
Polaroid Music (6 fotos)|25|9x10,5 cm, código Spotify, em caixinha câmera|mf|70
Mini polaroid (12 fotos)|15|5x7 cm|mf|71
Mini polaroid com ímã (12 fotos)|20|5x7 cm, todas com ímã|mf|71
Álbum Te Amo Como…|35|10 fotos do casal. Página extra R$ 2,50|mf|68
Mini Book (20 fotos)|35|5x7 cm, capa dura|mf|73
Mini Book com ímã (20 fotos)|40|Capa dura, ímã de geladeira|mf|73
Chaveiro Cute|7|Acrílico, foto, música e Spotify|mc|81
Chaveiro Love Code|5|Plastificado, foto do casal e música|mc|82
Marca-página|8|5x15 cm, com tassel|pd|83
Quebra-cabeça infantil (16 peças)|12|Com o tema da criança|kj|88
Jogo da velha|15|15,5x21,5 cm|kj|89
Jogo da memória|10|20 peças com caixa|kj|87|5:9
Lousinha|12|15x21 cm, com pincel|kj|91
Mini Bobbie Goods A7|3|8 folhas|kj|x46
Bobbie Goods A5|8|10 folhas|kj|x47
Agenda escolar 1 dia por página datada|75|15x21 cm|ke|x37
Agenda escolar 1 dia por página permanente|70|Sem data específica: pode ser usada em qualquer ano|ke|x40
Agenda escolar 2 dias por página datada|65|15x21 cm|ke|x39
Agenda escolar 2 dias por página permanente|60|Sem data específica: pode ser usada em qualquer ano|ke|x38
Agendinha Baby|65|Para creche, permanente|ke|99
Caderno brochura|35|Com elástico opcional|ke|97
Reforma de caderno brochura|20|Só a reforma|ke|97
Etiquetas kit 1|10|10 de livro, 10 de caderno, 18 de lápis|ke|x44
Etiquetas kit 2|18|10 livro, 10 caderno, 15 lápis, 10 pequenas|ke|x42
Etiquetas kit 3|15|40 etiquetas para lápis|ke|x43
Etiquetas kit 4|12|26 etiquetas à prova d’água|ke|x41
Mini Hands|15|Creme 30 ml, chaveiro e lacinho|al|104|10:12
Mini terço com card|8|Batizado e crisma, consultar cores|al|105|10:7
Mini lixa (10 unidades)|5|Com card personalizado|al|101
Xuxinha de cetim|3|Com card personalizado|al|103|10:2.5
Touca de cetim simples|6|Com card. A partir de 5: R$ 5,50|al|108|5:5.5
Touca de cetim dupla face|10|Com card. A partir de 5: R$ 9,50|al|108|5:9.5
Reforma de Bíblia e livros|80|A partir de, após análise. Pintura das páginas R$ 40|br|111
Pintura das páginas|40|Dourada, prata ou colorida|br|111
Bordado maternidade|40|A partir de, bastidor 10 a 25 cm|bb|114
Bordado Pendure Afeto|65|A partir de, silhuetas e frases|bb|113
Caderno costurado|100|A partir de, capa em tecido com bordado, 160 folhas|br|122
Eternização em resina 3,5 cm|50|Pingente ou chaveiro, flores e brilho|rs|123
Eternização Forever 15 cm|180|Coração|rs|124
Eternização Forever 15 cm com LED|190|Coração com luz|rs|x73
Chaveiro de resina circular|18|Do seu jeitinho|rs|x76
Chaveiro botânico|20|Do seu jeitinho|rs|x74
Chaveiro de resina letra|20|Do seu jeitinho|rs|125
Chaveiro de resina letra com pingente|25|Do seu jeitinho|rs|x77
Chaveiro de resina mini polaroid|18|Do seu jeitinho|rs|x78
Chaveiro de resina Spotify|22|Do seu jeitinho|rs|x75
Caneta em resina|25|Cores, brilho e flores|rs|132
Caneca branca 300 ml|35|Em caixa presenteável|sc|137
Caneca Colors|45|Alça e interior coloridos|sc|138
Caneca com colher|65|Em caixa presenteável|sc|140
Caneca mágica|60|Revela a estampa com líquido quente|sc|141
Xícara 180 ml|40|Em caixa presenteável|sc|144
Xícara com pires|60|Em caixa presenteável|sc|143
Torre Duo|120|2 xícaras e suporte|sc|145
Full Torre|160|4 xícaras e suporte|sc|146
Mousepad bolinha|25|20x20 cm|sm|151
Mousepad quadradinho|28|20x24 cm|sm|147
Mousepad ergonômico|40|Confortável, com apoio|sm|150
Heart Pad|35|Formato de coração|sm|148
Gamer Pad|130|30x38 cm|sm|149
Camisa infantil branca|45|Tamanho infantil, a partir de|tc|x63
Camisa adulto branca|80|Tamanho adulto, a partir de|tc|152
Camisa infantil preta em DTF|65|Tamanho infantil, a partir de|tc|x62
Camisa adulto preta em DTF|80|Tamanho adulto, a partir de|tc|153
Camisa infantil colorida em DTF|65|Tamanho infantil, a partir de|tc|x61
Camisa adulto colorida em DTF|80|Tamanho adulto, a partir de|tc|154
Toalhinha sublimada|15|Toalhinha de rosto|td|155
Toalhinha bordada|18|Toalhinha de rosto, a partir de|bb|x66
Nécessaire Light|9|19x12 cm|tb|156
Nécessaire Box|15|15x11x5 cm, nylon|tb|157
Ecobag algodão cru|45|A partir de, 40x40 cm, bordado ou DTF|tb|158
Ecobag Colors|35|Tecido colorido, a partir de|tb|159
Ecobag oxford sublimada|25|Oxford branco|tb|159
Produtos em DTF têxtil|0|Estampas em tecidos|td|x64
Produtos em DTF UV|0|Adesivos para copos, garrafas e objetos|td|x65
Convite de casamento impresso|0|Na paleta do seu casamento|wc|x0
Papelaria do grande dia|0|Menu, tags, plaquinhas, lágrimas de alegria, marcadores de mesa|wc|x1
Convite para padrinhos|0|Caixinha personalizada|wl|x9
Lembrancinhas de casamento|0|Para os convidados|wl|x5
Kit festa temático|0|Caixinhas, rótulos e tags no seu tema|af|86
Caixa cartonada|0|Sob medida|af|x12
Sacolas de papel|0|Para festas e lojas|af|x13
Kit presente para o mozão|0|Caneca, fotos, chaveiro e rosas: monte o seu|mc|134
Convite de casamento digital|0|Para enviar pelo WhatsApp|wc|x0
Save the date|0|Impresso|wc|x2
Menu de mesa|0|Cardápio personalizado|wd|x3
Número ou nome de mesa|0|Para organizar os convidados|wd|x3
Tags e rótulos|0|Para doces, bebidas e lembranças|wd|x6
Lágrimas de alegria|0|Lencinhos com embalagem|wd|x7
Leques personalizados|0|Para cerimônias ao ar livre|wd|x4
Livro de assinaturas|0|Capa dura com os nomes dos noivos|wd|122
Kit toalete|0|Caixa e rótulos personalizados|wd|x8
Manual dos padrinhos|0|Cores, trajes e recadinhos|wl|x10
Sacolinhas para convidados|0|Personalizadas com o tema|wl|x11
Caixinhas|0|No tema da sua festa|af|x14
Sacolinha de tecido|0|No tema da sua festa|af|x15
Saco-mochilas|0|No tema da sua festa|af|x16
Adesivos cartela A4|0|No tema da sua festa|af|x17
Toalhinhas sublimadas para festa|15|No tema da sua festa|af|x18
Ecobags algodão cru para festa|45|No tema da sua festa|af|x19
Kit kids aniversário|10|Caderninho de colorir com 2 giz de cera, jogo da memória e sacola personalizada|al|x20
Kit cineminha festa|0|No tema da sua festa|al|x21
Topo de docinhos|0|No tema da sua festa|al|x22
Canecas de plástico|0|No tema da sua festa|al|x23
Quebra-cabeça P (60 peças)|25|Com a foto de vocês|mj|x27
Quebra-cabeça M (90 peças)|40|Com a foto de vocês|mj|x29
Quebra-cabeça G (120 peças)|50|Com a foto de vocês|mj|x30
2 camisas love Spotify|160|Par em DTF, R$ 80 cada, adulto|mr|x24
2 camisas love bordadas|180|Par, R$ 90 cada, adulto|mr|x25
Camisa I love my girlfriend|80|Adulto, em DTF|mr|x28
Meias cano médio|25|Com a foto de vocês|mr|x31
Almofada 30x30 cm|30|Com foto ou ilustração|mr|x32
Bastidor love|65|Bordado, a partir de|mr|x26
Uno de Nós Dois|90|18 fotos do casal, 108 cartas|mj|c5
Baralho do amor|70|14 fotos do casal, 54 cartas|mj|c6
Chaveiro 12 motivos|18|12 polaroids 5x7 cm com frases e tassel|mc|c0
Quadro Love Light|45|Fio de fada, 8 fotos, frases, nomes ou datas|mc|c1
Kit cineminha do casal|40|1 balde de pipoca e 2 copos com canudo|mc|c2
Love Box|60|Caixa, luzinhas, 9 fotos, doces e cartinha|mc|c3
Caneca romântica|60|Caneca, 3 polaroids, bombons e balão|mc|c4
Quebra-cabeça PP (12 peças)|8|Com o tema da criança|kj|x45
Estojos personalizados|0|Com nome e tema|ke|x48
Camisa bordada|90|Adulto, a partir de|bb|x25
Buquê simples|25|3 rosas|rr|x67
Buquê princess|50|4 rosas, 5 Sonhos de Valsa e cartão com dedicatória|rr|x70
Buquê de fotos|50|15 fotos|rr|x69
Buquê temático P|85|7 rosas e tema|rr|x68
Buquê temático M|110|10 rosas e tema|rr|x72
Buquê temático G|180|18 rosas e tema|rr|x71
Kit Boas-vindas|0|Caderno, caneta, caneca e chaveiro|ek|k0
Kit Escritório|0|Mousepad, bloco, caneca e caneta|ek|k1
Kit Eventos|0|Ecobag, bloco, caneta e marca-página|ek|k2
Kit Fim de ano|0|Agenda, calendário, caneca e caixa|ek|k3
Kit Autocuidado|0|Nécessaire, toalhinha, creme e touca|ek|k4
Kit Uniforme|0|Camisas, ecobag e mousepad|ek|k5
Kit Cliente especial|0|Sacola, chaveiro botânico, xícara e card|ek|k6
Kit Café da equipe|0|Torre de xícaras, canecas e caixa|ek|k7`.split('\n').map(l=>l.split('|'));
const $=s=>document.querySelector(s),R=v=>'R$ '+v.toFixed(2).replace('.',','),T=s=>s.replace(/</g,'&lt;');
let cat='',cart=[];const d=$('#d');
logo.src=IMG.logo;ava.src=IMG.ava;
const card=(x)=>`<article><div class="ph">${IMG[x[4]]?`<img loading="lazy" src="${IMG[x[4]]}" alt="${x[0]}">`:`<span><img src="${IMG.ava}" alt="">Foto em breve</span>`}</div><h3>${x[0]}</h3><p>${x[2]}</p><b class="v">${+x[1]?R(+x[1]):'Sob orçamento'}</b><button onclick="item(${D.indexOf(x)})">Personalizar</button></article>`;
const list=a=>`<div class="g">${a.map(card).join('')}</div>`;
function grid(){const q=$('#q').value.trim().toLowerCase(),h=location.hash.slice(1),c=C.find(c=>c[0]==h);
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash=='#'+(c?h:'inicio')));
let s;
if(q){const r=D.filter(x=>(x[0]+x[2]).toLowerCase().includes(q));s=r.length?list(r):'<p>Nada encontrado. Tente outra palavra.</p>'}
else if(c){const sub=c[2].split('|').map(v=>v.split(':'));s=`<h2>${c[1]}</h2>`+(sub.length>1?`<div class="chips">${sub.map(v=>`<button onclick="$('#${v[0]}').scrollIntoView({behavior:'smooth'})">${v[1]}</button>`).join('')}</div>`:'')+sub.map(v=>`<section id="${v[0]}"><h3 class="t">${v[1]}</h3>${list(D.filter(x=>x[3]==v[0]))}</section>`).join('')}
else s=`<h2>O que você procura?</h2><div class="g">${C.map(c=>`<a class="cat" href="#${c[0]}"><img src="${IMG[c[3]]}" alt=""><span>${c[1]}</span></a>`).join('')}</div><ol class="steps"><li>Escolha o produto e conte como quer a personalização.</li><li>Envie o pedido pelo WhatsApp.</li><li>Ajustamos a arte com você e mandamos o pagamento.</li></ol>`;
$('#g').innerHTML=s}
$('#n').innerHTML=[['inicio','Início'],...C].map(c=>`<a href="#${c[0]}">${c[1]}</a>`).join('');
addEventListener('hashchange',()=>{$('#q').value='';grid();$('#n').scrollIntoView();const o=$('nav a.on');$('#n').scrollLeft=o.offsetLeft-20});
$('#q').oninput=grid;
const thumbs=f=>f.map(u=>`<img src="${u}" alt="Foto anexada">`).join('');
let fotos=[];
function item(i){const x=D[i];fotos=[];d.innerHTML=`<h2>${x[0]}</h2><p>${x[2]}</p>
<label>Quantidade<input id="qt" type="number" min="1" value="1"></label>
<label>Como você quer a personalização?<textarea id="de" rows="4" placeholder="Tema, cores, nomes, frases, data, tamanho"></textarea></label>
<label>Fotos ou referências<input type="file" accept="image/*" multiple id="fi"></label><div class="th" id="th"></div>
<label><input type="checkbox" id="ar" style="width:auto"> Preciso que criem a arte (+${R(x[0].startsWith('Caneca')?5:10)})</label><br>
<button class="go" id="ok">Adicionar ao pedido</button> <button onclick="d.close()">Fechar</button>`;
$('#fi').onchange=e=>{fotos=[...e.target.files].map(f=>URL.createObjectURL(f));$('#th').innerHTML=thumbs(fotos)};
$('#ok').onclick=()=>{const q=Math.max(1,parseInt($('#qt').value)||1),t=(x[5]||'').split(':');const u=t[1]&&q>=+t[0]?+t[1]:+x[1];cart.push({n:x[0],q,u,de:$('#de').value.trim(),f:fotos,a:$('#ar').checked?(x[0].startsWith('Caneca')?5:10):0});upd();d.close()};d.showModal()}
const total=()=>cart.reduce((s,c)=>s+c.q*c.u+c.a,0);
function upd(){$('#open').textContent=`Ver meu pedido (${cart.length})`}
function pedido(){d.innerHTML=`<h2>Meu pedido</h2>`+(cart.length?cart.map((c,i)=>`<div class="it"><b>${c.q}x ${c.n}</b> ${c.u?R(c.q*c.u+c.a):'a orçar'}<br><small>${T(c.de)}</small><div class="th">${thumbs(c.f)}</div><button onclick="cart.splice(${i},1);upd();pedido()">Remover</button></div>`).join('')+`
<p><b class="v">Estimativa: ${total()?R(total()):'a orçar'}</b></p>
<label>Seu nome<input id="nm"></label><label>Para quando precisa?<input id="dt" type="date"></label>
<label>Entrega<select id="en"><option>Retirada no ateliê (Novo Aleixo)</option><option>Entrega por aplicativo</option></select></label>
<label>Pagamento<select id="pc"><option value="0.5">Entrada de 50%</option><option value="1">100% do valor</option></select></label>
<label>Forma<select id="fp"><option>Pix</option><option>Link de pagamento (cartão com taxa)</option><option>Dinheiro</option></select></label>
<p id="pg"></p><button class="go" id="wa">Enviar pedido no WhatsApp</button><p><small>Anexou fotos? Envie-as também na conversa do WhatsApp: elas não seguem sozinhas. O pagamento é enviado por lá.</small></p>`:'<p>Sua sacola está vazia. Escolha um produto e toque em Personalizar.</p>')+` <button onclick="d.close()">Continuar comprando</button>`;
if(cart.length){const pg=()=>$('#pg').textContent=!total()?'Enviaremos o orçamento pelo WhatsApp.':`Valor a pagar após confirmar a arte: ${R(total()*$('#pc').value)}`+(cart.some(c=>!c.u)?' (itens sob orçamento entram depois)':'');$('#pc').onchange=pg;pg();
$('#wa').onclick=()=>{const m=`Olá, LeMont! Quero fazer um pedido.\nNome: ${$('#nm').value}\n\n`+cart.map(c=>`• ${c.q}x ${c.n} (${c.u?R(c.q*c.u+c.a):'a orçar'})\n  Personalização: ${c.de||'a combinar'}${c.a?'\n  Criar arte: sim':''}${c.f.length?`\n  Fotos: ${c.f.length} (vou enviar aqui)`:''}`).join('\n')+`\n\nEstimativa: ${total()?R(total()):'a orçar'}${cart.some(c=>!c.u)&&total()?' + itens a orçar':''}\nPagamento: ${$('#pc').value==1?'100%':'50% de entrada'}${total()?` (${R(total()*$('#pc').value)})`:''} via ${$('#fp').value}\nEntrega: ${$('#en').value}\nData desejada: ${$('#dt').value.split('-').reverse().join('/')||'a combinar'}`;window.open('https://wa.me/5592994454329?text='+encodeURIComponent(m),'_blank')}}
if(!d.open)d.showModal()}
$('#open').onclick=pedido;grid();
