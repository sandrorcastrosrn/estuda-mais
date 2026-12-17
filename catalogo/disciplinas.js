const disciplinas = {
  portugues: {
    nome: "Língua Portuguesa",
    icone: '<svg class="study-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5c4-2 7-1 10 1v15c-3-2-6-3-10-1zM22 5c-4-2-7-1-10 1v15c3-2 6-3 10-1z"/></svg>',
    recuperacao: true,
    capitulos: [
      "Concordância verbal",
      "Verbos: usos e efeitos de sentido",
      "Tipos de figuras de linguagem"
    ]
  },
  geografia: {
    nome: "Geografia",
    icone: '<svg class="study-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20M4 6h16M4 18h16"/></svg>',
    recuperacao: true,
    capitulos: [
      "As relações internacionais na era da globalização",
      "Desafios geopolíticos no século XXI"
    ]
  },
  biologia: {
    nome: "Biologia",
    icone: '<svg class="study-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 3C9 2 3 7 4 14c1 7 10 8 14 1 2-4 2-8 2-12ZM3 22 16 9"/></svg>',
    recuperacao: true,
    capitulos: [
      "Teorias evolucionistas e a seleção natural"
    ]
  },
  matematica: {
    nome: "Matemática",
    icone: '<svg class="study-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h1m6 0h1M8 15h1m6 0h1M8 19h1m6 0h1"/></svg>',
    recuperacao: false,
    capitulos: []
  },
  fisica: {
    nome: "Física",
    icone: '<svg class="study-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1"/></svg>',
    recuperacao: false,
    capitulos: ["Introdução à Física","Movimento e velocidade","Leis de Newton"]
  }
};

const ambientes = [
  ["<svg class=\"study-icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 5c4-2 7-1 10 1v15c-3-2-6-3-10-1zM22 5c-4-2-7-1-10 1v15c3-2 6-3 10-1z\"/></svg>","Aprenda","Aulas teóricas e explicações."],
  ["<svg class=\"study-icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 18h6M10 22h4M8 15c-6-6 2-14 8-9 4 3 2 7 0 9l-1 3H9z\"/></svg>","Exemplos resolvidos","Aprendizagem passo a passo."],
  ["<svg class=\"study-icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M8 8h8M8 12h8M8 16h5\"/></svg>","Resumo","Principais conceitos do capítulo."],
  ["<svg class=\"study-icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 3v18h18M7 17v-5m5 5V7m5 10v-8\"/></svg>","Infográficos","Esquemas e recursos visuais."],
  ["<svg class=\"study-icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"15\" height=\"12\" rx=\"2\"/><path d=\"M6 18h15V6M7 8h7\"/></svg>","Cartões didáticos","Memorização e revisão."],
  ["<svg class=\"study-icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m4 16 12-12 4 4L8 20H4zM13 7l4 4\"/></svg>","Pratique","Exercícios com correção imediata."],
  ["<svg class=\"study-icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"3\" width=\"15\" height=\"18\" rx=\"2\"/><path d=\"M3 7h4M3 12h4M3 17h4M10 8h6M10 12h6\"/></svg>","Atividades no caderno","Questões discursivas."],
  ["<svg class=\"study-icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 7h7l2 3h9v10H3zM3 7V4h7l2 3h8\"/></svg>","Apostila","Materiais de estudo em PDF."],
  ["<svg class=\"study-icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 3h6v4H9zM8 12l2 2 5-5M8 17h8\"/></svg>","Simulado","20 questões com três alternativas."],
  ["<svg class=\"study-icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 8a8 8 0 1 0 0 8M20 3v5h-5\"/></svg>","Revisão dos erros","Retomada das dificuldades."]
];


// Metadados independentes da interface; índices legados preservados.
const capitulosMeta = {
 portugues: [
 {id:"concordancia-verbal",rota:"portugues/concordancia-verbal.html",chave:"estuda-mais-concordancia-v2",nomeDesempenho:"Concordância verbal",formato:"scores"},
 {id:"verbos-usos-e-efeitos",rota:"portugues/verbos-usos-e-efeitos.html",chave:"estuda-mais-verbos-v1",nomeDesempenho:"Verbos",formato:"scores"},
 {id:"figuras-de-linguagem",rota:"portugues/figuras-de-linguagem.html",chave:"estuda-figuras-v1",nomeDesempenho:"Figuras de linguagem",formato:"scores"}],
 geografia:[{id:"relacoes-internacionais",rota:"geografia/recuperacao.html",chave:"geo-rec-0",nomeDesempenho:"Geografia — Relações internacionais",formato:"history",simulado:{questoes:20,ancora:"#simulado0"}},{id:"desafios-geopoliticos",rota:"geografia/recuperacao.html",chave:"geo-rec-1",nomeDesempenho:"Geografia — Desafios geopolíticos",formato:"history",simulado:{questoes:20,ancora:"#simulado1"}}],
 biologia:[{id:"teorias-evolucionistas",rota:"biologia/teorias-evolucionistas.html",chave:"estudamais-bio-evolucao-v1",nomeDesempenho:"Teorias evolucionistas",formato:"history"}],
 matematica:[],
 fisica:[{id:"introducao-fisica",anoEscolar:"1º ano do Ensino Médio"},{id:"movimento-velocidade",rota:"fisica/movimento-velocidade.html",simulado:{questoes:3,ancora:"#simulado"},recursos:["aprenda","simulacao","cartoes","pratique","revisao"],anoEscolar:"1º ano do Ensino Médio"},{id:"leis-newton",anoEscolar:"1º ano do Ensino Médio"}]
};
function catalogoCapitulo(id,i){
 const d=disciplinas[id],m=capitulosMeta[id]?.[i];
 if(!d||!m||typeof d.capitulos[i]!=="string")return null;
 return {...m,disciplina:id,titulo:d.capitulos[i],ordem:i+1,situacao:m.rota?"disponivel":"preparacao",anoEscolar:m.anoEscolar||"9º ano",recursos:m.recursos||(m.rota?["aprenda","pratique","caderno","simulado","revisao","desempenho"]:[]),referencias:m.referencias||[],simulado:m.simulado||(m.rota?{questoes:20,ancora:"#simulado"}:null)};
}
function catalogoCapitulos(){return Object.keys(disciplinas).flatMap(id=>disciplinas[id].capitulos.map((_,i)=>catalogoCapitulo(id,i)).filter(Boolean));}

// Tipos extensíveis; a presença no catálogo não implica implementação do recurso.
const tiposRecursos = Object.freeze(["aprenda","exemplos","resumo","infograficos","cartoes","pratique","caderno","apostila","simulado","revisao","desempenho","video","link","simulacao","jogo"]);
