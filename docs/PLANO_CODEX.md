# Plano de implementação posterior — Shaks Coffee

**Objetivo:** evoluir de demonstração estática para uma aplicação Rails multiutilizador segura, única, com interfaces públicas e privadas, alojada num VPS próprio.

## Stack proposto
Ruby on Rails 8, PostgreSQL, Hotwire/Stimulus, autenticação Devise, Pundit/CanCanCan, Active Storage privado, Sidekiq/Solid Queue conforme requisitos e limites de RAM, HTTPS, backups verificados, Sentry/logs, testes Minitest/RSpec. App responsiva e PWA quando a fase web estiver estável.

## Domínios candidatos
`shakscoffee.com` menu/encomendas, `app.shakscoffee.com` gestão, `pos.shakscoffee.com` caixa e mesas; podem partilhar **uma aplicação Rails e uma base de dados** com autorização por função e organização.

## Entidades centrais
User, Role, Permission, Staff, Customer, CompanyAccount, LoyaltyWallet, LoyaltyEntry, Product, MenuCategory, Recipe, RecipeItem, Ingredient, StockLocation, StockLot, StockMovement, Supplier, Purchase, PurchaseLine, InvoiceAttachment, DiningTable, Order, OrderLine, OrderStatusHistory, Payment, CreditAccount, CreditSettlement, DeliveryZone, Delivery, Expense, AuditEvent, Shift, CashDrawerEvent.

## Regras obrigatórias
- Impor permissões em servidor; cliente não decide cargos.
- Pagamentos por webhooks/servidor, idempotência, validação; nunca confiar em comprovativos visuais.
- Transações atómicas para encomendas, stock, pontos, caixa e pagamentos.
- Histórico imutável de movimentos; reversões em lançamentos separados, não apagar eventos financeiros.
- Lotes, validade FEFO/FIFO a confirmar; inventários por localização e transferência com confirmação de recebimento.
- Separar receita por venda, caixa e contas a receber; o pagamento de dívida antiga não gera venda nova.
- Controlar custos de receitas e margem; lucro líquido precisa despesas e encargos reais.
- Não descontar salário automaticamente por quebra; registar ocorrência e tramitar autorização conforme legislação aplicável.
- Fiscalidade: confirmar exigências de faturação certificada com contabilista e AT; nunca chamar a um talão de teste "fatura" fiscal.
- Dados pessoais sensíveis protegidos, permissões de acesso e retenção, backups com encriptação.

## Milestones de Codex
1. Revisar PERGUNTAS_E_REQUISITOS.txt e converter em critérios de aceitação testáveis.
2. Rails scaffold com autenticação, roles, layout, seeds e testes de permissão.
3. Cadastro de produtos, matérias-primas, lotes, localizações e receitas.
4. Compras multiartigos, anexos privados, movimentos auditados.
5. POS, mesas, cozinha, pagamentos separados e impressão 80mm; testes em transações.
6. Online ordering público sem conta; zona, morada, ordem, status, email/WhatsApp opcionais.
7. Entregas, perfis de motociclista, mapas/prazos parametrizados.
8. Fidelização configurável: pontos por montante, teto diário, resgate, estorno, vencimento e histórico.
9. Relatórios financeiros, caixa, custos, margem, crédito e pagamentos de dívida.
10. PWA, observabilidade, backup, privacidade, segurança, aceitação e deploy.

**Instrução para Codex:** não copiar cegamente o `app.js` do demo como código de produção. Usar o demo apenas como protótipo de fluxos e a lista de perguntas como referência para requisitos. Nunca criar chaves reais no repositório.
