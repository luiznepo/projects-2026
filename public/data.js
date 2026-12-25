// Conteúdo do portfólio. Edite os textos aqui.
// Galeria: cada linha é uma faixa de cartões. r = proporção no computador, m = no celular.
// Em "flow", cada quadro é [tela, x%, y%], com a posição em que o cursor clica para ir ao próximo.
const FLOWS={
 cadastro:{k:'flow',to:'catalogo',label:'Cadastrar um produto',c:'#ffe600',f:[['cat-novidade',58.4,71.6],['cat-vazio',60.6,68.8],['cat-novo',36.9,95],['cat-lista',86.8,22]]},
 filtros:{k:'flow',to:'catalogo',label:'Filtrar o catálogo',c:'#dfe3ff',f:[['cat-lista',15.1,22],['cat-filtros',97.1,13.3],['cat-ordenar',69.6,93.7]]},
 massa:{k:'flow',to:'catalogo',label:'Pausar vários produtos',c:'#cfe6f5',f:[['cat-massa',23.6,22.4],['cat-pausar',40.6,60.2]]},
 caixa:{k:'flow',to:'frente-de-caixa',label:'Vender no computador',c:'#ffb59e',f:[['caixa-inicio',23.6,39],['caixa-venda',29.4,48.4],['caixa-frescos',89.5,74.2],['caixa-meio',16.8,22.8],['caixa-cartao',83.5,61],['caixa-enviando',38.9,50],['caixa-point',38.9,55],['caixa-cobrado',50,70.7]]},
 dinheiro:{k:'flow',to:'frente-de-caixa',label:'Receber em dinheiro',c:'#bfe3c8',f:[['caixa-dinheiro',83.5,61],['caixa-valor',50,45.2],['caixa-troco',83.5,61],['caixa-registrada',50,69.8]]},
 nota:{k:'flow',to:'emissor',label:'Emitir uma nota fiscal',c:'#c9ccff',f:[['emissor-vendas',93.8,78.8],['emissor-fisica',36,94.4],['emissor-revisa',53.4,76.7],['emissor-emitindo',53.4,60],['emissor-ok',53.4,44.2]]},
 hub:{k:'flow',to:'emissor',label:'Acompanhar as notas',c:'#ffd9cc',ar:1.704,f:[['hub-inicio',13.4,33.9],['hub',83.6,35.5]]},
 hubcel:{k:'flow',phone:1,to:'emissor',label:'As notas no celular',c:'#8f96ff',f:[['hub-cel-1',50,72],['hub-cel-2',50,40]]},
 smart:{k:'flow',device:1,to:'frente-de-caixa',label:'Vender na maquininha',c:'#ff6b42',f:[['point-produtos',28.8,49.1],['point-venda',69.3,79.5],['point-meios',28.8,42.0],['point-parcelas',47.3,45.1],['point-cartao',47.3,67.0],['point-lendo',47.3,67.0],['point-pin',37.8,67.4],['point-senha',76.6,76.7],['point-processando',47.3,67.0],['point-pago',47.3,79.5]]},
 celular:{k:'flow',phone:1,to:'catalogo',label:'Cadastrar pelo celular',c:'#aeb6ff',f:[['mob-novidade',50,92.3],['mob-lista',50,95],['mob-tipo',34,83],['mob-novo',17,27.4],['mob-scan',50,50],['mob-busca',50,83],['mob-achado',50,88],['mob-pronto',50,88]]},
 bolso:{k:'line',phone:1,to:'catalogo',label:'O catálogo no celular',c:'#ffe600',f:['mob-lista','mob-scan','mob-estoque']},
 linha:{k:'line',to:'frente-de-caixa',label:'Point Smart',c:'#ffd9cc',f:['point-venda','point-pix','point-pix-pago']},
 mural:{k:'wall',to:'catalogo',label:'Software de gestão',c:'#efe9f7',f:[['cat-lista','caixa-venda','hub','cat-novo'],['emissor-vendas','cat-estoque','caixa-frescos','cat-editar'],['cat-novidade','cat-massa','emissor-revisa','cat-vazio','caixa-cartao']]},
 rascunho:{k:'wipe',to:'catalogo',label:'Do rascunho à interface',c:'#f4efe6',f:['wire-lista','cat-lista']},
 camera:{k:'video',to:'catalogo',label:'Escanear com a câmera',c:'#f4f1ea',f:['video-mobile']},
 pesquisa:{k:'full',to:'catalogo',label:'Visitas às lojas',c:'#d9d2c7',f:['pesquisa']}};
const GALLERY=[
 [['cadastro',1.62],['smart',.82,1],['caixa',1.62]],
 [['nota',1.62],['camera',1,1],['massa',1.62]],
 [['mural',1.62,1.2],['celular',.82,1],['filtros',1.62]],
 [['linha',1.3,1.35],['hub',1.62]],
 [['dinheiro',1.62],['hubcel',.82,1],['rascunho',1.62]],
 [['pesquisa',1.75],['bolso',1.3,1.35]]];

const CASES=[
{id:'catalogo',title:'Catálogo de produtos: o cadastro que caiu de 143 para 55 segundos',tiles:['cadastro','celular'],name:'Catálogo de produtos',c:'#ffe600',t:'#121211',cover:'cat-lista',shot:1,
 card:'Cadastrar um produto passou de 143 para 55 segundos, em uma única tela.',
 intro:'Um cadastro de produtos feito para quem toca uma loja, e não para quem anuncia em um marketplace.',
 meta:[['Meu papel','UX de ponta a ponta: fluxos, navegação e interface'],['Plataformas','Desktop e mobile'],['Equipe de design','Gabriel Gonzaga, Luiza Alexander e Soraia Shell']],
 parts:[
 {h:'O problema',b:['O Mercado Pago enxergava os vendedores só pelos meios de pagamento que usavam. Para pequenas e médias empresas, ferramentas separadas já não sustentavam a rentabilidade.','A resposta foi um software de gestão com frente de caixa, catálogo, estoque, faturamento e um hub financeiro. O catálogo é a base de tudo isso.']},
 {h:'O que vimos nas lojas',b:['Visitamos pequenas e médias empresas. São operações enxutas, com até 10 pessoas e o dono no centro. No balcão, a prioridade é achar o produto rápido, por nome ou código.'],pics:[['pesquisa','Visitas às lojas']]},
 {h:'O que não funcionava',b:['As telas tinham sido pensadas para vendas em marketplace.'],l:['28% dos usuários não encontravam a categoria do seu produto.','Adicionar um único item exigia três etapas e pelo menos oito cliques.','Só 27% dos vendedores criaram itens com categoria em três meses.','Os alertas ocupavam muito espaço e ficavam longe da lista.']},
 {h:'Do rascunho à interface',b:['Comecei com wireframes para comparar caminhos e ouvir as pessoas envolvidas. Depois passei para a média fidelidade, com o design system.'],pics:[['wire-add','Adicionar produto'],['wire-lista','Lista de produtos']],n:2},
 {h:'Apresentar o novo catálogo',b:['Uma mensagem curta mostra o que ficou mais simples: escanear o código de barras para adicionar produtos e editar com menos esforço.'],pics:[['cat-novidade','Mensagem no computador']],phone:1,pos:[['mob-novidade','Mensagem no celular']]},
 {h:'Começar do zero',b:['Quem chega sem produtos encontra dois caminhos claros: importar o catálogo inteiro ou cadastrar o primeiro item.'],pics:[['cat-vazio','Catálogo ainda sem produtos']]},
 {h:'Adicionar um produto',b:['O formulário virou uma tela só, com o que a loja precisa para se gerir.'],l:['O código de barras preenche os dados com inteligência artificial.','A categoria deixou de ser obrigatória.','A unidade de medida serve de referência para preço, custo e estoque.','Cor, tamanho e outras opções viram variantes do mesmo produto.'],pics:[['cat-novo','Cadastro em uma única tela'],['cat-editar','Edição com variantes']],n:2},
 {h:'Encontrar na lista',b:['A lista ficou próxima de uma tabela, formato que a maioria dos vendedores já conhece. Favoritos e estoque baixo estão a um clique.','Os filtros abrem ao lado, sem tirar a pessoa da página.'],pics:[['cat-lista','Lista de produtos'],['cat-filtros','Filtros'],['cat-ordenar','Ordenação']],n:3},
 {h:'Agir em vários de uma vez',b:['As ações em massa só aparecem depois da seleção, para não sobrecarregar a tela. Antes de pausar um produto, o sistema explica o que vai acontecer.'],pics:[['cat-massa','Produtos selecionados'],['cat-pausar','Confirmação antes de pausar']],n:2},
 {h:'Controlar o estoque',b:['Cada loja vê o próprio estoque ao lado do total. Itens esgotados ou com estoque baixo ficam sinalizados na linha.'],pics:[['cat-estoque','Estoque por loja']]},
 {h:'O catálogo no celular',b:['No celular, a câmera vira o caminho mais curto. O lojista aponta para o código de barras, confirma o produto encontrado e recebe o formulário preenchido.','A lista e o estoque mantêm as mesmas abas do computador, com as ações principais fixas no rodapé, ao alcance do polegar.'],n:4,phone:1,pos:[['mob-lista','Lista de produtos'],['mob-tipo','Tipo de item'],['mob-novo','Novo produto'],['mob-scan','Leitura do código'],['mob-busca','Busca do produto'],['mob-achado','Produto encontrado'],['mob-pronto','Dados preenchidos'],['mob-estoque','Estoque por loja']]}],
 res:{h:'O que mudou',b:'Depois do lançamento no Brasil e no México, dobrou o número de vendedores que usam o catálogo.',
  bars:[['Tempo para adicionar um produto',143,55,143,' s'],['Abandono do fluxo',70,55,100,'%'],['Produtos adicionados por vendedor',2.5,3,3,'']]}},
{id:'frente-de-caixa',title:'Frente de caixa: venda, estoque e pagamento na mesma tela',tiles:['caixa','linha'],name:'Frente de caixa',c:'#ff6b42',t:'#121211',
 card:'Registro da venda, estoque e pagamento na mesma tela, no computador e na maquininha.',
 intro:'Registrar o pedido, baixar o estoque e cobrar em uma única interface, no computador e na maquininha.',
 meta:[['Meu papel','Sr UX Designer'],['Plataformas','Desktop e Point Smart'],['Equipe de design','Gabriel Gonzaga e Melissa Salvatti']],
 parts:[
 {h:'O problema',b:['Lojistas registravam a venda em um sistema e cobravam em outro. O resultado era retrabalho e fila no balcão.'],l:['Digitar preços e procurar itens deixava o caixa lento e sujeito a erros.','Padarias e açougues não conseguiam vender a granel, como 250 g ou 0,5 kg.']},
 {h:'Montar a venda',b:['Produtos de um lado, venda do outro. O lojista busca, lê o código de barras ou entra por uma categoria, sem perder de vista o que já foi adicionado.','Itens a granel entram pelo peso, como 0,5 kg de frango. Cliente e desconto ficam ao lado do total.'],pics:[['caixa-inicio','Caixa aberto, pronto para vender'],['caixa-venda','Primeiro item na venda'],['caixa-categorias','Categorias'],['caixa-frescos','Venda por peso e por unidade']],n:2},
 {h:'Escolher como receber',b:['Cartão, dinheiro, transferência e fiado aparecem juntos, cada um com seu atalho de teclado. Uma cobrança já feita em um Point também pode ser associada à venda.'],pics:[['caixa-meio','Meios de pagamento']]},
 {h:'Cobrar no cartão',b:['O valor vai do computador para o Point, sem digitar de novo. A tela acompanha cada etapa e termina no comprovante e na nota fiscal.'],pics:[['caixa-cartao','Cartão com o Point vinculado'],['caixa-enviando','Envio da cobrança ao Point'],['caixa-point','Pagamento no Point'],['caixa-cobrado','Cobrança feita']],n:2},
 {h:'Receber em dinheiro',b:['Os valores mais prováveis já vêm sugeridos, e o troco é calculado na hora.'],pics:[['caixa-dinheiro','Dinheiro selecionado'],['caixa-valor','Valor recebido'],['caixa-troco','Valor escolhido'],['caixa-registrada','Venda registrada']],n:2},
 {h:'Vender na maquininha',b:['No Point Smart, o lojista monta o carrinho e cobra sem trocar de aparelho. Os produtos aparecem em grade ou em lista, com busca, código de barras e categorias.','Itens sem estoque ficam sinalizados, para evitar vender o que não há.'],pos:[['point-produtos','Produtos em grade'],['point-lista','Produtos em lista'],['point-venda','Itens no carrinho'],['point-estoque','Item sem estoque']]},
 {h:'Cobrar no crédito',b:['Crédito, débito, Pix, vale e conta dividida partem da mesma tela. No crédito, o lojista escolhe as parcelas e decide se assume o custo do financiamento.','Da leitura do cartão ao comprovante, o valor continua visível em cada etapa.'],n:5,pos:[['point-meios','Meios de pagamento'],['point-parcelas','Parcelas'],['point-vendedor','Custo com o vendedor'],['point-carregando','Carregamento'],['point-cartao','À espera do cartão'],['point-lendo','Leitura do cartão'],['point-pin','Senha'],['point-senha','Senha preenchida'],['point-processando','Processamento'],['point-pago','Cobrança feita']]},
 {h:'Cobrar no Pix e no débito',b:['No Pix, o cliente lê o código QR na tela da maquininha.','O débito segue os mesmos passos do crédito, sem a escolha de parcelas.'],n:4,pos:[['point-pix','Pix na maquininha'],['point-pix-pago','Pix recebido'],['point-debito-cartao','Débito: à espera do cartão'],['point-debito-lendo','Débito: leitura do cartão'],['point-debito-pin','Débito: senha'],['point-debito-senha','Débito: senha preenchida'],['point-debito-processando','Débito: processamento'],['point-debito-pago','Débito: cobrança feita']]},
 {h:'Por que importa',b:['O frente de caixa é uma das âncoras de retenção do Mercado Pago. Ao reunir dinheiro e outras maquininhas, ele se torna o sistema central da loja e abre espaço para varejo e gastronomia.','A venda segue direto para o estoque e para a nota fiscal.']}]},
{id:'emissor',title:'Emissor de notas: a nota fiscal que sai da própria venda',tiles:['nota','hub'],name:'Emissor de notas fiscais',c:'#3d45e0',t:'#ffffff',cover:'emissor-vendas',shot:1,
 card:'A nota sai da própria venda, sem sistema de terceiros e sem papel.',
 intro:'A nota fiscal passa a ser consequência da venda que já foi registrada.',
 meta:[['Meu papel','Sr UX Designer'],['Plataformas','Desktop, com consulta no celular e emissão também no Point Smart'],['Equipe de design','Gabriel Gonzaga, Soraia Shell e Camila Ramos']],
 parts:[
 {h:'O problema',b:['O ICMS varia de estado para estado. O lojista cobrava na maquininha e depois usava outro sistema, ou papel, para emitir a nota. Isso atrasava o caixa e gerava erros.','Emitir a nota na própria plataforma era uma das maiores necessidades não atendidas dos vendedores.']},
 {h:'Começar pela venda',b:['O ponto de entrada é a lista de vendas. Cada venda já traz os produtos e os dados fiscais do catálogo.'],pics:[['emissor-vendas','Lista de vendas com a ação de emitir']]},
 {h:'Escolher o tipo certo',b:['NFC-e para o consumidor final e NF-e para vendas entre empresas ou de maior valor. Separar os dois caminhos logo no início evita erros fiscais.','O formulário acompanha essa escolha. Pessoa física informa CPF, nome e endereço. Para empresas, bastam três campos.'],pics:[['emissor-fisica','Pessoa física'],['emissor-juridica','Pessoa jurídica']],n:2},
 {h:'O cliente preenche os dados',b:['Nas notas nominais, o comprador lê um código QR no recibo e informa os próprios dados. Isso tira quase todo esse trabalho do caixa.']},
 {h:'Revisar antes de emitir',b:['Cliente, produtos, desconto e total aparecem juntos antes da emissão, que não pode ser desfeita. Cada bloco pode ser corrigido ali mesmo. Depois, a nota pode ser impressa ou enviada por e-mail.'],pics:[['emissor-revisa','Revisão'],['emissor-emitindo','Emissão em andamento'],['emissor-ok','Nota emitida']],n:3},
 {h:'Acompanhar tudo em um hub',b:['O hub reúne o resumo fiscal do período, as notas prontas para emitir e as que precisam de correção, com a lista completa logo abaixo.','Quem ainda não emitiu nenhuma nota encontra o primeiro passo: adicionar produtos ao catálogo.'],pics:[['hub-inicio','Primeiro acesso'],['hub','Hub com notas emitidas']],n:2},
 {h:'O hub no celular',b:['No celular, o lojista consulta a situação das notas e o resumo do período. Para emitir ou corrigir, um aviso orienta a usar o computador.'],n:2,phone:1,pos:[['hub-cel-1','Situação das notas'],['hub-cel-2','Resumo e configurações']]},
 {h:'Por que importa',b:['Lojistas que usam o emissor permanecem mais na plataforma. Ele também ajuda a atrair lojas de maior porte e aumenta o uso da conta PJ como conta principal.']}]}];

const BEFORE=[
['Pix','Banco Bmg, 2020','Participei da criação do Pix no banco digital, com transferências por QR Code e chaves.'],
['Conta digital','Banco Bmg, 2020 a 2021','Nova home da conta, recarga de celular, saque digital, segurança de acesso e adequação à LGPD.'],
['Loja virtual','Banco Bmg, 2021','Plano de benefícios, times de futebol e loja, com design thinking apoiado em métricas de comportamento.'],
['Autoatendimento Vivo','Accenture, 2019 a 2020','Gestão de produtos e serviços pelo próprio cliente, para reduzir o custo das centrais de atendimento.'],
['Portal Biocel','USP, 2015 a 2017','Novo site da Biocel e da pós-graduação, do wireframe ao front-end.']];

const JOBS=[['Mercado Livre','Sr Product Designer','2024 até hoje'],['Mercado Livre','Semi Sr Product Designer','2021 a 2024'],['Coderhouse','Professor de UX/UI Design','2022 a 2024'],['Banco Bmg','Product Designer, depois sênior','2020 a 2021'],['Accenture','Senior UX Designer','2019 a 2020'],['Isquik','UX Designer','2018 a 2019'],['Universidade de São Paulo','UX Designer Jr.','2015 a 2017']];

const SKILLS=[['Pesquisa','Testes de usabilidade, entrevistas, formulários e análise de dados. Do plano ao recrutamento.'],['Estratégia','Modelos de negócio, proposta de valor e KPIs para decidir o que vale desenhar.'],['Interface','Wireframes, protótipos de alta fidelidade e fluxos que cobrem erro e sucesso.'],['Design system','Bibliotecas no Figma com variáveis, variantes e auto layout.'],['Facilitação','Kick-offs, workshops de cocriação e design critiques.'],['Ferramentas','Figma, FigJam, Miro, Maze, Jira, Photoshop, Illustrator, Lottie e Claude Code.']];
