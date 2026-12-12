# Shaks Coffee — Demonstração integrada (Português)

## 1. O que contém

Protótipo estático, para demonstração, em **português**, com website público (sem conta obrigatória), encomendas online, POS com produtos ilustrados, 12 mesas numeradas, talões de cozinha, talões de venda, gestão da cozinha, entregas, localização GPS voluntária do cliente, zonas/taxas de entrega editáveis, inventário em kg/L/un, receitas de consumo, compras por artigo, fornecedores, movimentos/perdas, contas de clientes e empresas, pontos configuráveis, equipa, assiduidade visual, relatórios e caixa.

**Demonstração, não produção:** valores fictícios, nenhuma cobrança M-Pesa/e-Mola, nenhuma fatura fiscal válida, sem GPS ao vivo do entregador, sem ligação biométrica. A presença de contas de teste e menus restritos não representa autorização segura no servidor.

## 2. Arranque imediato

1. Extraia o ZIP.
2. Em WSL, abra terminal na pasta com `index.html`.
3. Execute `python3 -m http.server 8000`.
4. Aceda a `http://localhost:8000`.
5. Sem Firebase, as ações guardam os registos no armazenamento local do navegador. O mesmo browser mantém os registos entre sessões, até limpar os dados.
6. Clique em **Continuar como visitante** para experimentar o website sem registo.

## 3. Contas de demonstração (modo local)

**Palavra-passe para todas: `demo123`**

| Perfil | Email | Acesso |
|---|---|---|
| Proprietário | proprietario@demo.shaks | Todas as áreas |
| Gestora | gestor@demo.shaks | Gestão operacional, relatórios |
| Caixa | caixa@demo.shaks | POS, pedidos, caixa limitado, fidelização |
| Mesa | mesa@demo.shaks | Mesas e pedidos |
| Cozinha | cozinha@demo.shaks | Ecrã de cozinha e pedidos |
| Armazém | armazem@demo.shaks | Stock, fornecedores, movimentos |
| Entregador | entregador@demo.shaks | Pedidos e entregas |
| Cliente | cliente@demo.shaks | Menu e pedidos de demonstração |
| Visitante | Sem login | Menu e encomenda online |

## 4. Publicar no GitHub Pages

1. Crie um **repositório público novo para o protótipo**, nunca misture credenciais de produção.
2. Coloque `index.html`, `app.js`, `seed.js`, `styles.css`, `firebase.js`, `firebase-config.js`, `assets/` etc. na **raiz do repositório**.
3. Git: `git add . && git commit -m "Demo Shaks Coffee PT" && git push -u origin main` (ajuste a branch ao seu repositório).
4. GitHub → Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
5. Veja o URL em Settings → Pages. Esta publicação é para teste/apresentação, **não para operar vendas reais**.

## 5. Firebase para sincronizar dispositivos

A configuração é **manual** porque só o titular da conta pode criar o projeto Firebase e aceitar as condições.

1. Aceda a https://console.firebase.google.com e crie um projeto dedicado **apenas à demonstração**.
2. Em Project settings → Your apps → Web, registe uma aplicação web. Copie `apiKey`, `authDomain`, `projectId`, `appId` para `firebase-config.js`.
3. Em Build → Authentication → Sign-in method, ative **Email/Password** e **Anonymous**.
4. Em Authentication → Users, crie as contas de teste dos perfis que utilizará, pelo menos `proprietario@demo.shaks` com a palavra-passe de teste **demo123**, ou atualize as contas locais e remotas para a mesma palavra-passe. Em produção, não publique passwords de contas administrativas.
5. Em Build → Firestore Database, crie uma base de dados **Standard**. Em Rules cole `firebase.rules.demo.txt` e publique **somente para um projeto inteiramente fictício**.
6. Confirme em Authentication → Settings → Authorized domains que o domínio `SEU_UTILIZADOR.github.io` está autorizado, se aplicável à configuração do projeto.
7. Faça `git add . && git commit -m "Configurar demo Firebase" && git push`.
8. Entre com a conta **Proprietário**. Se o email e password existirem no Firebase, a ligação é automática e inicializa o documento `demos/shaks-coffee` com dados fictícios, se não existir. Também pode ligar por **Definições → Ligar Firebase**. Outros perfis registados no Firebase entram automaticamente e partilham dados.
9. Num **segundo dispositivo**, abra o link e entre como visitante. Ao abrir o website, o demo autentica anonimamente e recebe atualizações em tempo real. Faça um pedido: o proprietário vê-o no outro dispositivo. Para outro perfil staff, crie a conta de teste correspondente em Firebase Authentication e entre normalmente no segundo aparelho. Se não conseguir autenticar no Firebase, o demo assinala que está em modo local.

### ALERTA DE SEGURANÇA

As regras incluídas **autorizam qualquer utilizador autenticado, incluindo visitantes anónimos, a ler/escrever todos os dados do documento de demonstração**. Isso permite demonstrar a sincronização sem servidor, mas **não protege privilégios, dados privados ou transações**. O formulário de login no modo local é ilustrativo e está embutido no JavaScript. Jamais carregar dados reais de clientes, faturas, telefone de pessoas, inventário real, chaves secretas ou informações financeiras nesta demo pública. Para produto real: backend Rails, autorização por organização, autenticação segura, regras específicas, transações, auditoria, pagamentos verificados pelo servidor e controlo de acesso real.

### Sincronização e consistência

- O Firebase guarda o estado partilhado num documento Firestore, com escuta de alterações (`onSnapshot`).
- As alterações remotas usam transações Firestore; isto minimiza colisões, mas a estrutura num documento único é só para demo, com limites de escala e crescimento (limite Firestore por documento).
- Em modo local, os dados são exclusivos do navegador. Em modo Firebase, todos os utilizadores autorizados pelas regras de demo partilham dados fictícios.
- Pagamento, GPS do motociclista, biométrico, emissão fiscal, push notifications, créditos contabilísticos e vencimentos **não** são integrações de produção.

## 6. Como apresentar uma história completa

1. Proprietário → Inventário: veja atum, maionese, pão e seus lotes, custo, quantidade e validade.
2. Compras: registe uma entrada de stock e número de fatura de exemplo.
3. Mesa: selecione Mesa 03; em POS escolha Sanduíche de Atum, indique nome, registe.
4. Cozinha: veja a encomenda, abra **Ordem de cozinha / PDF**, imprima ou guarde PDF.
5. Avance o pedido pelas etapas até **Concluído**.
6. Relatórios: veja venda, custo, margem estimada; Inventário: veja matérias-primas consumidas.
7. Fidelização: veja os pontos do cliente (associado) e configure 500 MT = 5 pontos, máximo 200 pontos ganhos por dia.
8. Website: sem conta, crie uma encomenda para Matema com morada, M-Pesa simulado; com Firebase ativo observe-a noutro dispositivo.
9. Entregas: atribua motociclista, veja link para Google Maps e taxas fictícias.
10. Abra os detalhes da venda para **Talão de venda / PDF**. O talão diz que não é fatura fiscal.

## 7. Limitações específicas

- Faturas fiscais: a impressão é **talão de demonstração não fiscal**; não emite fatura certificada.
- Impressão: o navegador apresenta Print → Guardar como PDF. Formato do talão térmico 80 mm é aproximação para testes; impressoras reais exigem validação.
- Zonas: Cidade de Tete, Matema, Chingodzi, Matundo, Moatize — nomes reais; preços/prazos **inventados** para demonstração. Exigem levantamento real de rotas.
- GPS: o cliente pode consentir captura das suas coordenadas. A posição do motociclista é uma animação/ilustração de demonstração, não rastreamento real.
- Stock: baixas de receita em ingrediente e movimentações simples, sem custeio FIFO completo, sem contabilização de localizações múltiplas por lote.
- Compras: um artigo por lançamento. A fatura multilinhas com anexo real exige implementação posterior.
- Assiduidade: P/A gerada apenas para mostrar visualmente, não eventos biométricos reais.
- Fidelização: saldos e limites de pontos testáveis. Resgate no pedido usa pontos convertidos em desconto; expiracão está configurável, mas a execução automática do vencimento de pontos **não está implementada**.
- Pedidos gratuitos, falta de stock e casos de conflito devem ser decididos no levantamento de requisitos. Se não houver stock para concluir um pedido, a alteração é recusada.
- Cupons e crédito de empresas: demonstrados apenas parcialmente; falta motor completo de dívida/recebimentos.

## 8. Documentação para continuar com Codex

- `docs/PERGUNTAS_E_REQUISITOS.txt`: questões que Shaks Coffee deve responder antes da construção comercial.
- `docs/PLANO_CODEX.md`: arquitetura e tarefas propostas para implementação real em Rails.
- `docs/MANUAL_SHAKS_COFFEE.pdf`: manual de uso e casos de teste para apresentação.

Fontes técnicas: https://firebase.google.com/docs/web/setup ; https://firebase.google.com/docs/firestore/quickstart ; https://firebase.google.com/docs/auth/web/start ; https://developers.google.com/maps/documentation/urls/get-started .

## 9. Verificações

Consulte `docs/TESTES_REALIZADOS.txt`. Foi efetuado teste de sintaxe, renderização das áreas em DOM simulado e de conclusão de encomenda com baixa de stock; o teste completo em browser real e Firebase ainda precisa de ser feito no ambiente do utilizador.
