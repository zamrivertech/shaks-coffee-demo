# Shaks Coffee — plano para Codex / aplicação de produção

Aplicação 100% em português. Sem HRMS. Não importar nomes, dados de vendas ou funcionários reais da empresa.

## Fase comercial 1 (proposta particular, não incluída no repositório público)
Autenticação, permissões auditáveis, POS, abertura/fecho de caixa, distinção entre receita e recebimentos de dívidas.

## Demais módulos
Mesas e comandas da cozinha; stock avançado com lotes por local, FEFO e custos; fornecedores, faturas e perdas; pagamentos a crédito sujeitos a aprovação; fidelização parametrizada; relatórios; website/PWA de clientes, encomendas e entrega.

## Critérios de aceitação iniciais
1. Vários funcionários autenticados realmente, com permissões verificadas no servidor.
2. Abertura de caixa única por terminal e balanço reconciliado; correções não podem apagar o histórico.
3. Pedido do tablet é recebido na cozinha; imprimir 80mm sem diálogo por agente local configurado, após teste físico.
4. Crédito bloqueado antes da aprovação pelo gestor.
5. Baixa de stock aplicada uma só vez ao servir e associada à receita e lote.
6. Pedido de cliente autenticado partilhado com o restaurante sem acesso a dados privados.
7. Recibo interno distinto de fatura fiscal válida; legislação fiscal a confirmar.
8. Backups automáticos, testes, proteção de dados, auditoria e restauração.

## Questões por confirmar na reunião
Número/modelo de impressoras e tablets; regras do fecho de caixa; cancelamento após confeção; aprovações de incidentes; zonas e custos reais de entregas; preços e prazos; responsabilidades contratuais.
