# GoPerto Suite — Demo Shaks Coffee

**Interactive, Portuguese, static demo** of GoPerto discovery + business POS/inventory + HRMS + ZRT administrator. The three logos are included from the earlier pitch assets.

## Run locally
Open `index.html` in a browser (Chrome/Firefox/Edge), or serve the folder with `python3 -m http.server 8000` and open `http://localhost:8000`.

## Demo accounts (ALL FICTIONAL — never use a real password)

| Role | Email | Password |
|---|---|---|
| Business | `shaks@demo.test` | `demo123` |
| Customer | `cliente@demo.test` | `demo123` |
| Platform Admin | `admin@demo.test` | `demo123` |

You can switch between demo roles in the dashboard top bar. This is **not secure authentication**: anyone can read all demo code and access all fake records.

## Working features
- Create, view, edit, delete: products, ingredients, recipe ingredients, suppliers, purchases, customers & companies, employees, shifts, offers, product requests, simulated business records.
- POS checkout: sales history; ingredient quantity deductions based on recipe units; shortage validation; award points; stamps for eligible items; reverse a sale by **annulling** it rather than deleting sales records.
- Purchase entries increment ingredient stock, purchase edit/delete reverses old stock (guarded against negative inventory).
- Customers (including companies) receive and redeem points; append-only ledger; customer loyalty view, favourites, product requests, downloadable document attachments.
- Document vault for scanned **existing** paper invoices (local only, max 1 MB); not fiscal invoice creation.
- ZRT overview and **fictional** server metrics.
- JSON export, JSON import and full demo reset.
- Browser persistence with `localStorage`: reloads retain your changes **in that same browser + origin**.

## GitHub Pages — YES
1. Create a **new public GitHub repository**, e.g. `goperto-suite-demo`.
2. Upload **the contents of this ZIP to the repository root** (`index.html`, `app.js`, `styles.css`, `assets/`, `.nojekyll`, `README.md`).
3. Repository → **Settings → Pages** → Build and deployment: **Deploy from a branch** → branch `main`, folder `/ (root)` → **Save**.
4. The URL should be `https://YOUR-USERNAME.github.io/goperto-suite-demo/` (replace username).

This is a static site. GitHub Pages cannot run Rails or provide a backend database. **Changes made by one visitor are NOT visible to others**; each browser uses its own local data. Use a real backend (e.g. Rails/PostgreSQL or a securely configured hosted backend) for multi-device shared CRUD and authentication.

## Important limitations
- Demo-only: NOT safe for customer data, real payments, security-sensitive information, real fiscal documents, or production use.
- Invoice storage does not certify or issue fiscal invoices; compliance with Mozambique Autoridade Tributária must be assessed separately.
- Points expiry date is recorded on new accruals but **automatic expiry is not implemented**. A production loyalty ledger needs accounting of expiry, refunds, redemptions, authorizations, and anti-fraud controls.
- Example dataset includes an old earned-points entry with past expiry solely as illustrative data; balances do not automatically expire.
- The dashboard's profitability is an **ingredient-cost estimate** based on today's recipe costs, not an accounting report.
- Shared multi-tenant controls, payment processing, stock counting, HR biometric attendance, VPS telemetry, legal invoicing, offline sync/PWA and server authentication are out of scope.
- The seed purchases are illustrative, not a reconstructed full stock audit; seed inventory is a current snapshot.
- Do not commit actual passwords, access tokens, customer lists, company records, or scanned invoices to the public GitHub repo.

Created for a presentation of the GoPerto platform by Zambezi River Technologies.

## Demo v3 — requested updates (December 2026)

- **Receipt printing:** open a sale, choose **Talão 80 mm / PDF**, then use the browser’s **Print → Save as PDF** or an 80 mm thermal printer. Every receipt visibly reads **DEMONSTRAÇÃO / SEM VALOR FISCAL**. These are *not certified fiscal invoices*.
- **Picture-based touch POS:** illustrated products on responsive tiles (images included locally, no external photo host); tap tiles to fill cart.
- **Tablet / phone table ordering:** create orders with employee, table, notes, product pictures, quantities; status flow **Pendente → Em preparação → Pronto → Cobrar no POS → Concluído**. Data stays on the same device/browser; no live cross-device dispatch on GitHub Pages.
- **HR attendance month view:** select month; each day uses P / A / blank (click to cycle). Printable landscape month view, with example records, weekends shaded. No real biometric synchronization.
- **Biometric monitoring:** a fictional F22 with simulated Online/Offline toggle and last-contact timestamp. Not a real online status.
- **Cash till:** cash sales plus opening/entries minus withdrawals; manual movements (create / delete) and running simulated cash amount.
- **Staff roles:** manager, cashier and table waiter, with configurable access to POS, orders, sales, stock, HR and reports. Sample logins `caixa@demo.test`, `mesa@demo.test`, `gestora@demo.test`, all password `demo123`. **UI-level simulation only**, not real security.
- **Profit filters:** start/end date, captured estimated sale ingredient costs for new sales, gross contribution, manual operating expenses (create/delete), partial estimated operating result. No taxes or accounting-grade net profit.
- **Root/admin inventory tier selection:** Basic and Advanced for sample businesses. Advanced enables recipes and supplier purchasing, Basic limits these business navigation features. This is demo entitlements, **not a billing or server-enforced authorization system**.

**Important:** The updated demo is compatible with existing localStorage data from the earlier version. If reusing the repository, replace the old files with all the files in this ZIP, including the new `enhancements.js` and the new SVG illustrations. Refresh the site (hard refresh if cached). Use **Dados da demo → Repor** to reset sample data if desired (it deletes modifications in that browser).

## v4 — Papéis e permissões (demonstração)

Esta versão inclui `permissions.js` e uma matriz explícita de acesso. **São controlos de apresentação no navegador, não segurança real.** Não introduzir informações verdadeiras nem usar este site para operações reais. Qualquer visitante com DevTools pode alterar localStorage, simular sessões ou ler o código e dados fictícios.

| Perfil | Áreas demonstradas |
|---|---|
| Super Admin (`admin@demo.test`) | Visão da plataforma, negócios, estado do serviço, planos de inventário. Não assume a sessão da Shaks. |
| Gestor Shaks (`shaks@demo.test`) | Todas as operações do negócio, equipa, marketing, caixa, custos, POS e permissões. Não entra na administração da plataforma. |
| Gestora (`gestora@demo.test`) | Dashboard e operações autorizadas; sem gestão de contas de colaboradores nem administração da plataforma. |
| Caixa (`caixa@demo.test`) | POS, histórico de vendas, caixa em modo consulta e pedidos. Não vê salários, lucros nem gestão de utilizadores; não anula vendas nem ajusta caixa. |
| Mesa (`mesa@demo.test`) | Pedidos da mesa, próprios pedidos e produtos; não vê preços de custo, vendas financeiras, salário ou lucro. |
| Cliente (`cliente@demo.test`) | Site público, favoritos, pontos e documentos do próprio cliente. Nunca entra no POS. |

Palavra-passe fictícia: `demo123`. O gestor pode editar permissões em **Utilizadores e permissões**; as alterações aplicam-se a sessões de demonstração. Não existem logins seguros, permissões no servidor, serviços biométricos ou emissão fiscal.

### Publicar v4 no GitHub Pages

Substitua todos os ficheiros do repositório demo pelos conteúdos deste ZIP, **incluindo `permissions.js`**. Para uma validação limpa das contas e dados, faça um teste em janela anónima. Registos previamente guardados neste mesmo browser poderão manter permissões editadas pelo gestor.

---

## v5 — Ferragem + Village Condominium (adicionado a Shaks Coffee)

Esta versão mantém a demonstração original da Shaks Coffee e acrescenta **dois cenários independentes** no mesmo site e ficheiro ZIP. Os novos dados ficam guardados no mesmo armazenamento local da demo, mas em tabelas separadas (`ferragem`, `village`).

### Novas contas (senha fictícia `demo123`)

| Email | Acesso |
| --- | --- |
| `ferragem@demo.test` | Gestor da Ferragem (POS, artigos, stock, caixa, vendas, margem) |
| `village@demo.test` | Administração Village (casas, quotas, pagamentos, relatórios) |
| `morador@demo.test` | Morador da Casa A01 (somente os seus documentos e pagamentos) |

Continuam disponíveis as contas anteriores da Shaks Coffee, funcionários, cliente GoPerto e Super Admin.

### Ferragem

- POS com catálogo ilustrado, carrinho, método de pagamento e venda fictícia.
- Artigos com CRUD: nome, categoria, preço, custo, quantidade e stock mínimo.
- A venda desconta stock; anulação repõe quantidades.
- Histórico de vendas com filtros de datas e opção de impressão de talão de 80 mm / Guardar PDF.
- Visão geral com saldo de caixa fictício, alertas de stock e relatórios de margem bruta por datas.
- Artigos com vendas históricas não podem ser eliminados para evitar inconsistências.

### Village Condominium

- Gestão CRUD de casas/unidades e moradores.
- Quotas mensais por casa (gerar quotas do mês sem duplicar cobranças).
- Cobranças pontuais, edição e consulta de estados: Pendente, Parcial e Pago.
- Registo e eliminação de pagamentos fictícios; pagamentos parciais atualizam automaticamente o saldo em dívida.
- Avisos de cobrança / pro forma e comprovativos internos com impressão ou Guardar como PDF.
- Conta de morador limitada à Casa A01 e aos seus próprios documentos.
- Resumo de valores emitidos, pagos e por receber, com filtro de datas.

**Nota fiscal:** O conteúdo da demonstração não emite faturas fiscais oficiais. Os PDFs impressos são documentos internos e pro forma, assinalados como **SEM VALOR FISCAL**. A emissão real de documentos fiscais exige validação legal e implementação adequada.

### Instalação no GitHub Pages

1. Descompacte o ZIP e envie **o conteúdo da pasta extraída** para a raiz do novo repositório GitHub (incluindo `index.html`, `app.js`, `enhancements.js`, `permissions.js`, `suite.js`, `styles.css` e `assets/`).
2. Em Settings > Pages, selecione `Deploy from a branch`, `main`, `/ (root)`.
3. Abra o endereço do GitHub Pages e entre com uma das contas fictícias.
4. Para substituir a demo antiga, basta atualizar os ficheiros. Se um navegador já tiver dados locais antigos, as novas tabelas Ferragem e Village são adicionadas sem eliminar os dados anteriores.

**Limitação:** GitHub Pages é hospedagem estática. Os dados CRUD estão no `localStorage` do browser e **não sincronizam entre dispositivos**. As credenciais são públicas e servem exclusivamente à apresentação. Nunca utilize dados pessoais reais ou pagamentos reais nesta demonstração.
