# Shaks Coffee — Demonstração PT v2 (GitHub Pages + Firebase)

**Aplicação em português. Só dados fictícios. Não é um POS comercial nem software de faturação fiscal.**

## Os dois ecrãs

- `index.html`: demonstração interna (POS, mesas numeradas, cozinha, caixa, stock, compras, relatórios, pontos, papéis).
- `cliente.html`: site público real de demonstração com **Firebase Authentication Email/Password**, menu partilhado e pedidos individuais visíveis no Firebase.

## Configuração Firebase (já tem o projeto shaks-coffee-demo)

1. **Guarde uma cópia do repositório atual antes de substituir os ficheiros.** Descompacte este ZIP na raiz do repositório (onde fica `index.html`).
2. Abra Firebase Console → `shaks-coffee-demo` → Firestore Database → **Rules**. Substitua as regras atuais pelo conteúdo completo de **`firestore.rules`** e publique. As regras preservam o acesso exclusivo do proprietário à coleção privada `/demos/shaks-coffee` e adicionam catálogo público e pedidos por cliente.
3. Confirme que Firebase Authentication → Sign-in method tem **Email/Password** ativo. Não é necessário permitir anonimato para as encomendas online desta versão (pode deixá-lo ativo sem conceder acesso à base).
4. Authentication → Users: confirme a conta de proprietário **com UID `XWxjr2kgfpQSEleJApYSfr9OEl03`**. Este UID está explicitamente autorizado nas regras. Se a sua conta tiver outro UID, ajuste as regras e o controlo no `firebase.js` com segurança. **Use a sua palavra-passe real Firebase**, não `demo123` se já a alterou.
5. Authentication → Settings → Authorized domains: inclua o domínio real da página, p.ex. `SEU_USUARIO.github.io`. Não inclua o caminho `/REPO`.
6. Firestore Database → Data: o documento antigo `/demos/shaks-coffee` não será apagado.
7. Em `index.html`, entre como `proprietario@demo.shaks` / `demo123` (**apenas login local de apresentação**). Abra **Definições e sincronização → Ligar Firebase (proprietário)** e introduza as credenciais reais desta conta no Firebase.
8. Clique em **Publicar menu e zonas online**. Isso grava apenas nomes, preços, categorias, emojis e tarifas fictícias em `/publico/catalogo`. **Nunca publica stock, salários, compras, relatórios ou contas de funcionários.**
9. Abra `cliente.html` noutro dispositivo ou janela anónima. Registe um email de teste com palavra-passe de pelo menos 6 caracteres, ou entre numa conta Firebase de cliente. Faça um pedido fictício.
10. Na janela do proprietário: **Pedidos online Firebase → Receber pedido**. O sistema recalcula preços e custo de entrega a partir da base privada e integra o pedido uma única vez. Depois pode alterar o estado em **Gestão de pedidos**; o cliente verá o novo estado no seu próprio ecrã.

**O pedido não entra automaticamente na caixa:** o proprietário deve aceitá-lo, validar stock, confirmar o pagamento **manualmente** e concluir o serviço. Não introduza dados financeiros verdadeiros.

## Publicar no GitHub Pages

```bash
# execute na pasta do seu repositório clonado em WSL
git status
git add .
git commit -m "Shaks Coffee demo v2: cliente Firebase e operações"
git push
```

No GitHub: Settings → Pages → Deploy from a branch → `main` / `(root)`.

Se já havia um service worker da versão antiga, faça uma atualização forçada (Ctrl+Shift+R) no primeiro acesso.

## Contas demonstrativas internas

Os perfis **locais** possuem a palavra-passe `demo123` e são **simulações de permissões**: proprietário, gestor, caixa, empregado de mesa, cozinha, armazém e entregador. Não são contas Firebase seguras e não devem ser usadas para dados reais. Não anuncie autenticação segura de funcionários nesta versão. A conta do proprietário liga-se ao Firebase separadamente, nas Definições.

## Documentos e impressoras

- **Talão de venda de 80 mm** e **comanda de cozinha**: clique em Imprimir / Guardar PDF e utilize o diálogo do navegador. São documentos de demonstração, **não faturas fiscais**.
- A PREMAX PM-RP80 é a impressora declarada pela Shaks Coffee; impressão automática silenciosa em Windows requer teste físico e serviço de impressão local ou configuração dedicada. **Ainda não implementada**.
- Pagamentos M-Pesa/e-Mola são só para demonstração e confirmação manual; não há gateway financeiro.

## Cobertura

- Caixa: abertura e fecho de sessão, fundo inicial, contagem final, diferença estimada e histórico.
- POS: vendas, mesas, pedidos, crédito que exige aprovação de gestor, talões de cozinha e venda.
- Stock: ingredientes, lote/validade, unidade de medida, receitas, compras, fornecedor e movimentos de quebra/perda.
- Fidelização: pontos parametrizáveis, saldo e histórico.
- Relatórios: vendas/custos/lucro bruto estimado com filtro.
- Online: autenticação Firebase do cliente, menu, carrinho, zonas de entrega fictícias, atualização de estado.
- **Sem HRMS**.

## Limites e pontos pendentes

- O demo interno guarda um documento privado agregado. **Só o proprietário tem direito a sincronizar esse documento**, não os outros perfis. Para acesso remoto real de funcionários é necessária a próxima evolução de dados e regras por função.
- A aprovação de crédito e a abertura de caixa são demonstrações operacionais, não contabilidade, reconciliação bancária nem política formal aprovada.
- O stock ainda representa quantidades simplificadas por ingrediente; múltiplos lotes/localizações e valorização FEFO rigorosa necessitam implementação própria.
- Faturas de fornecedores podem ser referenciadas por número; upload persistente e seguro de anexos reais não está implementado.
- As tarifas de entrega e tempos são **fictícios**, não calculados por Google Maps. GPS do estafeta em tempo real não foi implementado.
- A criação de contas cliente não envia um código de confirmação; verificação de email e recuperação de conta requerem a próxima fase.
- Os dados públicos guardados no Firebase podem gerar custos dentro/fora dos limites do serviço; monitorize quotas. Não armazene informação real até existir política e segurança de produção.

## Se a sincronização falhar

1. Verifique a configuração de `firebase-config.js`. Não adicione chaves administrativas.
2. Confirme que a nova versão de `firestore.rules` foi **publicada** no Console; as regras antigas só permitiam o documento privado.
3. No navegador, abra F12 → Console para o texto do erro.
4. Confirme o UID do proprietário e os domínios autorizados.
5. Use **janelas anónimas separadas para proprietário e cliente** durante a reunião, evitando sessão Firebase cruzada em abas do mesmo perfil de browser.

## Próximo projeto de produção

Recomendação: Rails + PostgreSQL em VPS com autenticação real, auditoria, módulos por função, serviço de impressão POS, backups e aprovações definidas com o cliente. O repositório estático atual é apenas um protótipo.
