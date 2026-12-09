// Lista de serviços — edite aqui para mudar os cards e as opções do formulário.
// "icone" é o desenho (traço SVG, 24x24) mostrado acima de cada serviço.
const SERVICOS = [
  { nome: 'Estética', descricao: 'Limpeza de pele, tratamentos faciais e corporais para cada tipo de pele.',
    icone: '<circle cx="12" cy="11" r="7"/><path d="M9.5 10h.01M14.5 10h.01M9.5 14c1.4 1 3.6 1 5 0"/><path d="M5 21c2-2 4.5-3 7-3s5 1 7 3"/>' },
  { nome: 'Depilação', descricao: 'Cera e outras técnicas para um resultado suave e duradouro.',
    icone: '<path d="M12 3c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z"/>' },
  { nome: 'Manicure', descricao: 'Cuidado completo das mãos, esmaltação tradicional e em gel.',
    icone: '<path d="M8 21V11a2 2 0 0 1 4 0v-1a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v4c0 3.5-2.5 6-6 6h-1c-2 0-3.5-1-4.5-2.5L5 14.5a1.8 1.8 0 0 1 3-2"/>' },
  { nome: 'Pedicure', descricao: 'Pés bem cuidados, hidratados e com acabamento impecável.',
    icone: '<path d="M9 21c-2.5 0-4-2-4-5 0-4 2-7 2-10a2.5 2.5 0 0 1 5 0c0 3-1 5 1 8s1 7-4 7z"/><circle cx="15" cy="4" r="1.2"/><circle cx="17.5" cy="6" r="1"/><circle cx="19" cy="8.6" r=".9"/>' },
  { nome: 'Nutrição', descricao: 'Acompanhamento nutricional para uma beleza que vem de dentro.',
    icone: '<path d="M12 8c-3-2-7-1-7 4 0 5 3.5 9 7 9s7-4 7-9c0-5-4-6-7-4z"/><path d="M12 8c0-2 1-4 3-5"/>' },
  { nome: 'Tranças e implantes', descricao: 'Box braids, tranças e implantes capilares, femininos e masculinos.',
    icone: '<path d="M8 3c0 4 8 5 8 9s-8 5-8 9M16 3c0 4-8 5-8 9s8 5 8 9"/>' },
  { nome: 'Lace', descricao: 'Produção sob medida e aplicação de lace com acabamento natural.',
    icone: '<path d="M12 3c-4 0-7 3-7 8v9M12 3c4 0 7 3 7 8v9M9 8c0 4 0 8-1 12M15 8c0 4 0 8 1 12"/>' },
  { nome: 'Progressiva', descricao: 'Alisamento e redução de volume com fios saudáveis e brilho.',
    icone: '<path d="M6 3v18M10 3v18M14 3v18M18 3v18"/>' }
];

// Tabela de preços: troque [R$] pelos valores reais.
const PRECOS = [
  { servico: 'Limpeza de pele', preco: '[R$]' },
  { servico: 'Depilação (por área)', preco: 'a partir de [R$]' },
  { servico: 'Manicure', preco: '[R$]' },
  { servico: 'Pedicure', preco: '[R$]' },
  { servico: 'Consulta de nutrição', preco: '[R$]' },
  { servico: 'Box braids', preco: 'a partir de [R$]' },
  { servico: 'Aplicação de lace', preco: 'a partir de [R$]' },
  { servico: 'Progressiva', preco: 'a partir de [R$]' }
];

// Número do WhatsApp do centro (só dígitos, com DDI e DDD). Ex.: '5511999999999'
const WHATSAPP = '';

const lista = document.getElementById('lista-servicos');
const select = document.getElementById('select-servico');

SERVICOS.forEach((s) => {
  const card = document.createElement('article');
  card.className = 'servico';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = s.icone;
  const h3 = document.createElement('h3');
  h3.textContent = s.nome;
  const p = document.createElement('p');
  p.textContent = s.descricao;
  const a = document.createElement('a');
  a.href = '#agendar';
  a.textContent = 'Agendar →';
  a.addEventListener('click', () => { select.value = s.nome; });
  card.append(svg, h3, p, a);
  lista.appendChild(card);

  const opt = document.createElement('option');
  opt.textContent = s.nome;
  select.appendChild(opt);
});

const tabela = document.getElementById('tabela-precos');
PRECOS.forEach((item) => {
  const linha = document.createElement('div');
  linha.className = 'linha-preco';
  const nome = document.createElement('span');
  nome.textContent = item.servico;
  const valor = document.createElement('strong');
  valor.textContent = item.preco;
  linha.append(nome, valor);
  tabela.appendChild(linha);
});

// Envio do formulário: abre o WhatsApp com a mensagem pronta (quando o número estiver configurado).
document.getElementById('form-agendamento').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Olá! Gostaria de agendar:\nNome: ${f.get('nome')}\nServiço: ${f.get('servico')}\nData: ${f.get('data') || 'a combinar'}\nPeríodo: ${f.get('periodo')}`;
  const aviso = document.getElementById('aviso');
  if (WHATSAPP) {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
    aviso.textContent = 'Abrimos o WhatsApp com sua solicitação.';
  } else {
    aviso.textContent = 'Solicitação recebida! (Configure o número do WhatsApp em app.js para enviar de verdade.)';
  }
});

// Menu do celular: abre e fecha o painel de links.
const topo = document.querySelector('.topo');
const botaoMenu = document.querySelector('.menu-botao');
function fecharMenu() { topo.classList.remove('menu-aberto'); botaoMenu.setAttribute('aria-expanded', 'false'); botaoMenu.setAttribute('aria-label', 'Abrir menu'); }
botaoMenu.addEventListener('click', () => {
  const abrir = !topo.classList.contains('menu-aberto');
  topo.classList.toggle('menu-aberto', abrir);
  botaoMenu.setAttribute('aria-expanded', String(abrir));
  botaoMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
});
document.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', fecharMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharMenu(); });
