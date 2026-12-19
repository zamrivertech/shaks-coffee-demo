export const contas = [
 {email:'proprietario@demo.shaks',senha:'demo123',nome:'Proprietário',papel:'proprietario'},
 {email:'gestor@demo.shaks',senha:'demo123',nome:'Gestora',papel:'gestor'},
 {email:'caixa@demo.shaks',senha:'demo123',nome:'Caixa',papel:'caixa'},
 {email:'mesa@demo.shaks',senha:'demo123',nome:'Empregado de mesa',papel:'mesa'},
 {email:'cozinha@demo.shaks',senha:'demo123',nome:'Cozinha',papel:'cozinha'},
 {email:'armazem@demo.shaks',senha:'demo123',nome:'Armazém',papel:'armazem'},
 {email:'entregador@demo.shaks',senha:'demo123',nome:'Entregador',papel:'entregador'},
 {email:'cliente@demo.shaks',senha:'demo123',nome:'Cliente de exemplo',papel:'cliente'}
];
export const permissoes = {
 proprietario:['painel','caixa','nuvem','pos','mesas','pedidos','cozinha','entregas','inventario','compras','movimentos','fidelizacao','clientes','relatorios','equipa','definicoes','publico'],
 gestor:['painel','caixa','pos','mesas','pedidos','cozinha','entregas','inventario','compras','movimentos','fidelizacao','clientes','relatorios','equipa','publico'],
 caixa:['caixa','pos','mesas','pedidos','fidelizacao','clientes','publico'],
 mesa:['mesas','pos','publico'],
 cozinha:['cozinha','pedidos'],
 armazem:['inventario','compras','movimentos'],
 entregador:['entregas','pedidos'],
 cliente:['publico','meus-pedidos']
};
export const zonasBase = [
 {id:'centro',nome:'Cidade de Tete (centro)',taxa:60,minutos:25},
 {id:'matema',nome:'Matema',taxa:90,minutos:35},
 {id:'chingodzi',nome:'Chingodzi',taxa:110,minutos:40},
 {id:'matundo',nome:'Matundo',taxa:120,minutos:45},
 {id:'moatize',nome:'Moatize',taxa:180,minutos:60}
];
export function dadosIniciais(){
 const hoje = new Date().toISOString();
 return {
 versao:6,config:{nome:'Shaks Coffee',pontosPorMetical:0.01,maxPontosDia:200,valorPorPonto:1,minimoResgate:20,baixaStock:'concluido',moeda:'MZN',morada:'Tete, Moçambique',telefone:'',biometrico:'Simulação: desligado',expiracaoDias:365},
 zonas:structuredClone(zonasBase),
 categorias:['Cafés','Sanduíches','Pastelaria','Refeições','Bebidas'],
 produtos:[
 {id:'p1',nome:'Cappuccino',cat:'Cafés',preco:180,custo:49,emoji:'☕',ativo:true,receita:[{id:'i1',qtd:0.018},{id:'i2',qtd:0.18},{id:'i3',qtd:0.012}]},
 {id:'p2',nome:'Sanduíche de Atum',cat:'Sanduíches',preco:350,custo:143,emoji:'🥪',ativo:true,receita:[{id:'i4',qtd:0.1},{id:'i5',qtd:0.025},{id:'i6',qtd:1}]},
 {id:'p3',nome:'Bolo de Chocolate',cat:'Pastelaria',preco:250,custo:85,emoji:'🍰',ativo:true,receita:[{id:'i3',qtd:0.06},{id:'i7',qtd:1}]},
 {id:'p4',nome:'Pizza da Casa',cat:'Refeições',preco:650,custo:270,emoji:'🍕',ativo:true,receita:[{id:'i6',qtd:1},{id:'i8',qtd:0.15}]},
 {id:'p5',nome:'Sumo Natural',cat:'Bebidas',preco:160,custo:55,emoji:'🧃',ativo:true,receita:[{id:'i9',qtd:0.3}]},
 {id:'p6',nome:'Café Expresso',cat:'Cafés',preco:110,custo:30,emoji:'☕',ativo:true,receita:[{id:'i1',qtd:0.01},{id:'i3',qtd:0.006}]}
 ],
 fornecedores:[{id:'f1',nome:'Distribuidora de Exemplo',nuit:'000000000',telefone:'840000000'},{id:'f2',nome:'Mercado de Exemplo',nuit:'000000001',telefone:'870000000'}],
 ingredientes:[
 {id:'i1',nome:'Café em grão',un:'kg',qtd:8,min:2,custo:1300,lote:'CAF-26-01',validade:'2027-04-30',fornecedor:'f1',local:'Armazém'},
 {id:'i2',nome:'Leite',un:'L',qtd:22,min:6,custo:110,lote:'LEI-26-03',validade:'2027-01-15',fornecedor:'f1',local:'Frigorífico'},
 {id:'i3',nome:'Açúcar',un:'kg',qtd:16,min:4,custo:90,lote:'ACU-26-02',validade:'2027-10-10',fornecedor:'f2',local:'Armazém'},
 {id:'i4',nome:'Atum',un:'kg',qtd:7,min:2,custo:680,lote:'ATU-26-01',validade:'2027-02-15',fornecedor:'f1',local:'Armazém'},
 {id:'i5',nome:'Maionese',un:'kg',qtd:4,min:1,custo:320,lote:'MAI-26-01',validade:'2027-02-28',fornecedor:'f2',local:'Cozinha'},
 {id:'i6',nome:'Pão / massa',un:'un',qtd:90,min:20,custo:40,lote:'PAN-26-01',validade:'2027-01-05',fornecedor:'f2',local:'Padaria'},
 {id:'i7',nome:'Ovos',un:'un',qtd:85,min:20,custo:13,lote:'OVO-26-01',validade:'2027-01-20',fornecedor:'f2',local:'Pastelaria'},
 {id:'i8',nome:'Queijo',un:'kg',qtd:6,min:2,custo:540,lote:'QUE-26-01',validade:'2027-02-10',fornecedor:'f1',local:'Cozinha'},
 {id:'i9',nome:'Polpa de fruta',un:'L',qtd:12,min:3,custo:160,lote:'POL-26-01',validade:'2027-03-15',fornecedor:'f1',local:'Balcão'}
 ],
 mesas:Array.from({length:12},(_,i)=>({id:'m'+(i+1),numero:i+1,estado:'livre'})),
 clientes:[{id:'c1',nome:'Cliente de exemplo',telefone:'840000001',tipo:'particular',pontos:125},{id:'c2',nome:'Empresa de exemplo Lda',telefone:'840000002',tipo:'empresa',pontos:80},{id:'c3',nome:'Cliente habitual',telefone:'840000003',tipo:'particular',pontos:320}],
 encomendas:[
 {id:'PED-1001',origem:'mesa',mesa:3,nome:'Ana (exemplo)',cliente:'',itens:[{id:'p1',qtd:2,preco:180,custo:49}],estado:'em_preparacao',pagamento:'pendente',metodo:'numerario',taxa:0,desconto:0,valorPontos:0,ganhoPontos:0,data:hoje,entregador:'',zona:'',morada:'',lat:null,lng:null,stockBaixado:false},
 {id:'PED-1002',origem:'online',mesa:null,nome:'Cliente habitual',cliente:'c3',itens:[{id:'p2',qtd:1,preco:350,custo:143},{id:'p5',qtd:1,preco:160,custo:55}],estado:'confirmado',pagamento:'pendente',metodo:'mpesa',taxa:90,desconto:0,valorPontos:0,ganhoPontos:0,data:hoje,entregador:'',zona:'matema',morada:'Matema — morada de exemplo',lat:null,lng:null,stockBaixado:false}
 ],
 compras:[{id:'C-001',fornecedor:'f1',numero:'FAT-EXEMPLO-001',data:hoje,linhas:[{ingrediente:'i1',qtd:5,custo:1300},{ingrediente:'i2',qtd:10,custo:110}],anexo:'',estado:'recebida'}],
 movimentos:[{id:'MOV-01',data:hoje,tipo:'transferencia',ingrediente:'i4',qtd:1,origem:'Armazém',destino:'Cozinha',responsavel:'Empregado de exemplo',nota:'Transferência demonstrativa'}],
 fidelidade:[{id:'FID-01',data:new Date(Date.now()-86400000).toISOString(),cliente:'c3',tipo:'credito',pontos:320,nota:'Saldo demonstrativo inicial'}],
 caixa:[{id:'CX-01',data:hoje,tipo:'abertura',valor:1500,nota:'Fundo de caixa de exemplo'}],
 caixaSessoes:[],
 equipa:[{id:'u1',nome:'Gestora de exemplo',papel:'gestor',ativo:true},{id:'u2',nome:'Caixa de exemplo',papel:'caixa',ativo:true},{id:'u3',nome:'Empregado de mesa',papel:'mesa',ativo:true},{id:'u4',nome:'Cozinheiro',papel:'cozinha',ativo:true}],
 despesas:[{id:'D-01',data:hoje,descricao:'Eletricidade (estimativa)',valor:450}],
 alertas:[],historico:[]
 };
}
