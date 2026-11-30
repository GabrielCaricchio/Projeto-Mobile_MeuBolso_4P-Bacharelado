# Plano de Testes e Qualidade — Meu Bolso

**Versão:** 2.0  
**Data:** 9 de novembro de 2026  
**Objetivo:** orientar a execução, o registro e a apresentação de testes manuais do aplicativo, com dados fictícios reutilizáveis.

> **Limite do escopo atual:** o projeto revisado é um app financeiro em React Native/Expo. Não foi encontrado modelo ou pipeline de Machine Learning. Os testes de inferência descritos no fim deste documento só poderão ser executados depois que essa funcionalidade for definida e implementada.

## 1. O que fazer como responsável por testes e qualidade

1. Transformar cada requisito em um cenário verificável: ação, resultado esperado e evidência.
2. Executar primeiro os fluxos mais importantes e os riscos mais altos: cadastro/login, movimentações, saldo, orçamento e persistência.
3. Testar entradas válidas, inválidas e limites (por exemplo, valor zero, data futura, orçamento no limite).
4. Repetir os principais fluxos depois de mudanças (teste de regressão).
5. Registrar defeitos com passos para reproduzir, resultado esperado/obtido, dispositivo e evidência.
6. Separar o que foi realmente testado do que é apenas descrito na documentação.
7. Não usar dados financeiros ou credenciais reais. Use uma conta descartável e dados deste documento.

## 2. Como preparar e executar

### Ambiente

- Um computador com o projeto instalado e Node.js/npm compatíveis com o projeto.
- Um celular Android com Expo Go atualizado, ou um emulador Android.
- Para conectar o celular ao Metro, mantenha celular e computador na mesma rede Wi-Fi. Se a rede bloquear a conexão, siga a opção de túnel descrita no [MANUAL_EXECUCAO.md](./MANUAL_EXECUCAO.md).
- Registre o modelo do celular, versão do Android, versão do Expo Go, data/hora e versão/commit do código testado.
- Para testar permissões e notificações de forma representativa, prefira também um build Android instalado. O comportamento pode diferir no Expo Go e conforme as regras do sistema operacional.

### Inicialização e isolamento dos dados

1. Inicie o app conforme o [MANUAL_EXECUCAO.md](./MANUAL_EXECUCAO.md).
2. Crie uma conta de teste descartável:
   - Nome: `Conta QA Ficticia`
   - E-mail: use um endereço reservado para testes, por exemplo `qa.meubolso.20261109@example.test`
   - Senha: `Teste123`
3. Não reutilize senha pessoal. O projeto possui autenticação local educacional; não use nele informações reais ou sensíveis.
4. Se a conta já tiver dados, prefira criar outra conta de teste. A opção de limpar dados é destrutiva e deve ser usada apenas na conta descartável.
5. Use as movimentações abaixo em sequência e não crie recorrências até concluir os testes de saldo e orçamento.
6. Ajuste as datas de novembro de 2026 para o mês atual quando repetir este roteiro no futuro. Para o teste de despesa futura, escolha sempre uma data posterior ao dia do teste.

### Fluxo de execução recomendado

1. **Smoke test:** abrir, cadastrar, entrar, navegar entre abas e salvar uma movimentação.
2. **Testes funcionais:** executar os casos deste documento por módulo.
3. **Regressão:** sair e entrar novamente; confirmar dados; repetir os fluxos críticos após alterações.
4. **Compatibilidade e qualidade:** repetir em outro tamanho de tela/dispositivo e testar modo claro/escuro e português/inglês.
5. **Evidências:** guardar captura de tela ou gravação sem dados pessoais, além da ficha de execução preenchida.

## 3. Dados fictícios para lançamento manual

Os dados abaixo são **fictícios**. O app atualmente não oferece importação destes dados por CSV/JSON; cadastre-os pelos formulários da interface.

### 3.1 Movimentações

Cadastre todas as movimentações realizadas primeiro. As datas são exemplos para novembro de 2026; atualize-as se necessário.

| ID | Tipo | Descrição | Valor (R$) | Categoria | Data | Status | Observações |
|---|---|---|---:|---|---|---|---|
| MOV-01 | Receita | Salário QA novembro | 5.000,00 | Salário | 2026-11-02 | Realizado | dado fictício |
| MOV-02 | Despesa | Aluguel fictício | 1.800,00 | Moradia | 2026-11-03 | Realizado | pagamento de teste |
| MOV-03 | Despesa | Mercado de teste | 245,75 | Alimentação | 2026-11-04 | Realizado | compra fictícia |
| MOV-04 | Despesa | Farmácia fictícia | 68,90 | Saúde | 2026-11-06 | Realizado | compra fictícia |
| MOV-05 | Despesa | Cinema de teste | 95,00 | Lazer | 2026-11-08 | Realizado | compra fictícia |
| MOV-06 | Despesa planejada | Conta de água fictícia | 130,00 | Moradia | data futura, ex. 2026-11-20 | Pretendido/Planejado | não deve reduzir o saldo atual antes da data/efetivação |

**Resultados de referência, com saldo inicial zero e sem outras movimentações:**

- Receitas realizadas: **R$ 5.000,00**.
- Despesas realizadas: **R$ 2.209,65**.
- Saldo atual esperado antes de efetivar MOV-06: **R$ 2.790,35**.
- Saldo projetado se a despesa planejada de R$ 130,00 for considerada: **R$ 2.660,35**.
- Despesas de Moradia realizadas: **R$ 1.800,00**, contadas uma única vez.
- Ao efetivar MOV-06, a despesa passa a compor as realizadas; o saldo esperado cai em R$ 130,00.

Se o saldo inicial não estiver zerado, compare a variação em relação ao valor inicial em vez do saldo absoluto.

### 3.2 Orçamento

O orçamento padrão definido pelo app é:

| Limite | Valor padrão |
|---|---:|
| Total planejado | R$ 4.800,00 |
| Moradia | R$ 2.000,00 |
| Alimentação | R$ 1.000,00 |
| Transporte | R$ 600,00 |
| Lazer | R$ 500,00 |
| Outros | R$ 700,00 |

Com MOV-02 a MOV-05 realizadas, o uso por categoria antes da despesa planejada é:

- Moradia: R$ 1.800,00 / R$ 2.000,00 = **90%**.
- Alimentação: R$ 245,75 / R$ 1.000,00 = **24,575%**.
- Lazer: R$ 95,00 / R$ 500,00 = **19%**.
- Saúde: verificar se o limite padrão existe ou se a categoria fica sem limite configurado.

Use o lápis ao lado do valor planejado para abrir a edição. Salve Moradia em R$ 1.700,00 e verifique a indicação de limite excedido. Depois restaure R$ 2.000,00 para os demais testes.

### 3.3 Anotações

| Título | Conteúdo | Categoria/tag |
|---|---|---|
| Chave Pix fictícia | `pix-teste-nao-real@example.test` | Chaves Pix |
| Ideia para economizar | `Comparar preços fictícios antes de comprar.` | Ideias de Economia |
| Lembrete de teste | `Revisar despesas no fim do mês.` | Lembretes |

Use apenas a chave fictícia acima. Não copie nem armazene uma chave Pix verdadeira durante os testes.

### 3.4 Meta financeira

| Campo | Valor |
|---|---|
| Nome | Reserva QA |
| Valor alvo | R$ 3.000,00 |
| Valor inicial | R$ 500,00 |
| Prazo | 2027-06-30 |
| Depósito para testar | R$ 250,00 |
| Resgate para testar | R$ 100,00 |
| Valor final esperado | R$ 650,00 |

O saldo final resulta de R$ 500,00 + R$ 250,00 − R$ 100,00.

### 3.5 Gasto recorrente

Cadastre **depois** dos testes de saldo e orçamento:

| Campo | Valor |
|---|---|
| Descrição | Internet QA |
| Valor | R$ 99,90 |
| Categoria | Outros |
| Dia do mês | 28 |
| Observações | recorrência fictícia |

O app atual pode criar a movimentação do mês assim que a recorrência ativa é cadastrada, já com a data configurada. Verifique a data, o status e o efeito sobre o saldo. Execute “sincronizar/lançar pendências” uma segunda vez e confirme que não aparece duplicata. Essa geração imediata deve ser comparada com a regra de negócio desejada para decidir se é comportamento esperado ou defeito.

### 3.6 Carteira compartilhada

Use dados exclusivamente fictícios:

| Campo | Valor |
|---|---|
| Nome do parceiro de teste | Amanda QA |
| Descrição da despesa | Compra comum fictícia |
| Valor | R$ 200,00 |
| Divisão | 50% |

Verifique que a parte calculada para cada pessoa é R$ 100,00 e que desconectar não apaga as movimentações privadas. **A funcionalidade revisada é local; não considere este teste como prova de sincronização entre dois aparelhos.**

## 4. Casos de teste funcionais

Registre cada caso como **Passou**, **Falhou**, **Bloqueado** ou **Não executado**.

| ID | Prioridade | Ação | Resultado esperado |
|---|---|---|---|
| AUT-01 | Alta | Criar a conta descartável acima e entrar no app. | Cadastro aceito; sessão permanece após fechar e reabrir o app. |
| AUT-02 | Alta | Tentar cadastro com e-mail inválido, senha `12345a`, confirmação diferente e e-mail já usado. | Cada caso inválido é recusado com mensagem; conta duplicada não é criada. |
| AUT-03 | Alta | Sair e entrar com senha incorreta. | Login recusado sem apagar os dados da conta. |
| AUT-04 | Alta | Testar recuperação de senha apenas na conta descartável. | Registrar o resultado. O fluxo local não comprova identidade por e-mail; tratar como limitação de segurança, não como recuperação segura real. |
| MOV-01 | Alta | Salvar MOV-01 a MOV-05 com os valores, categorias e datas da tabela. | Itens aparecem uma vez nas movimentações e valores/tipos/datas estão corretos. |
| MOV-02 | Alta | Tentar salvar valor vazio, zero e texto não numérico. | O app impede o salvamento e informa o problema. |
| MOV-03 | Alta | Salvar MOV-06 com data futura e status planejado. | Aparece no filtro de planejadas; não reduz o saldo atual prematuramente. |
| MOV-04 | Alta | Editar MOV-03 para R$ 250,00, depois restaurar R$ 245,75. | Lista, saldo, resumo e relatório são atualizados; não há cópia duplicada. |
| MOV-05 | Alta | Efetivar MOV-06 e verificar os totais; excluir depois do teste se necessário. | Status atualizado uma única vez; total realizado aumenta R$ 130,00 e saldo reduz R$ 130,00. |
| MOV-06 | Média | Pesquisar `Mercado`, filtrar receitas/despesas/planejadas e navegar para outro mês/ano. | Busca e filtros retornam os itens corretos; trocar mês não altera o saldo disponível do dia atual. |
| ORC-01 | Alta | Conferir valores padrão e o total planejado na tela Orçamento. | Valores correspondem ao esperado para a conta limpa; Moradia não conta MOV-02 duas vezes. |
| ORC-02 | Alta | Editar o orçamento pelo lápis ao lado do planejado; alterar limite de Moradia para R$ 1.700,00. | O modal abre e salva; Moradia aparece acima do limite com gasto realizado de R$ 1.800,00. |
| ORC-03 | Média | Definir Moradia em R$ 2.000,00 e verificar 90%; navegar para outro mês e voltar. | Percentual/alerta de limite próximo é coerente e alterações persistem no período previsto. |
| DASH-01 | Alta | Conferir saldo, receitas, despesas e movimentações recentes com a conta limpa e depois com fixtures. | Valores refletem os registros; o saldo atual não muda só por selecionar outro mês. |
| DASH-02 | Média | Ocultar e exibir o saldo; tocar em Receitas e Despesas. | Valores são ocultados/revelados e a navegação aplica o filtro correto. |
| REL-01 | Média | Conferir os relatórios por dia, semana, mês e ano. | Totais e categorias correspondem às movimentações e ao período selecionado. |
| REL-02 | Média | Exportar/compartilhar o CSV de movimentações. | O conteúdo é legível e contém os registros corretos, sem dados de outras contas. |
| NOT-01 | Média | Criar as três anotações da tabela, pesquisar por `economizar` e filtrar tags. | Busca e tags retornam apenas os itens correspondentes. |
| NOT-02 | Média | Copiar o conteúdo da nota fictícia, editar e excluir uma nota. | Conteúdo copiado corresponde ao item; editar persiste; excluir solicita confirmação e remove o item. |
| META-01 | Média | Criar a meta Reserva QA com os dados da tabela. | Meta mostra valor atual, valor alvo e progresso coerentes. |
| META-02 | Média | Depositar R$ 250,00 e resgatar R$ 100,00. | Valor final fica em R$ 650,00; a meta continua correta após reabrir o app. |
| META-03 | Média | Tentar valor vazio/zero; tentar resgatar mais do que o saldo acumulado. | Valores inválidos não são aceitos; o saldo da meta não fica negativo. |
| REC-01 | Média | Criar Internet QA e conferir a movimentação associada no mês atual. | Regra salva; data e valor gerados são corretos; comportamento de lançamento imediato fica registrado. |
| REC-02 | Média | Sincronizar duas vezes, pausar/reativar a regra e navegar entre meses. | A segunda sincronização não duplica; regra pausada não gera novo lançamento; regra ativa segue a política definida. |
| REC-03 | Média | Tentar dia 0, 32, valor zero e descrição vazia. | Formulário recusa cada entrada inválida com mensagem clara. |
| PERF-01 | Baixa | Alterar nome/e-mail, trocar tema claro/escuro e idioma PT/EN; reabrir o app. | Preferências e perfil são exibidos corretamente e persistem. |
| PERF-02 | Alta | Limpar dados ou excluir informações na conta descartável; depois sair e reentrar. | A ação tem confirmação explícita, afeta somente a conta de teste e não deixa dados inconsistentes. |
| CAR-01 | Baixa | Conectar carteira local, criar despesa de R$ 200,00 com divisão 50/50, acertar e desconectar. | Divisão exibida é de R$ 100,00 por participante; o acerto atualiza o resumo; dados privados permanecem. Não inferir sincronização remota. |
| NOTIF-01 | Média | Conceder permissão e criar uma despesa planejada com data futura. | Permissão e agendamento são tratados sem travar o app; registrar se a notificação chega no ambiente usado. Repetir em build instalado quando possível. |
| PERS-01 | Alta | Fechar o app completamente, abrir novamente e confirmar movimentações, notas, meta e orçamento. | Dados da mesma conta persistem e não aparecem em outra conta. |
| UX-01 | Baixa | Repetir fluxos em tela pequena, tema escuro e inglês; observar teclado, cortes e rolagem. | Campos e ações permanecem acessíveis; textos não se sobrepõem nem ficam ilegíveis. |

## 5. Testes de ML — pendentes de implementação

Quando houver um modelo integrado, acrescentar casos que cubram:

1. Entrada válida conhecida e saída esperada, com classe/score dentro dos critérios definidos.
2. Entrada vazia, longa, com caracteres especiais ou formato inesperado; deve haver validação ou erro explícito.
3. Baixa confiança e exemplos ambíguos; o app deve pedir revisão ou apresentar a incerteza, nunca afirmar certeza inexistente.
4. Comparação no conjunto de teste contra uma baseline simples; registrar métrica geral e por classe.
5. Robustez com ruído, dados ausentes e exemplos fora do domínio.
6. Regressão entre versões do modelo, evitando piora acima dos limites acordados.
7. Latência medida em dispositivo/rede definidos, com tamanho de amostra e percentis informados.
8. Privacidade: confirmar que entradas financeiras não são enviadas a terceiros sem transparência, necessidade e autorização apropriadas.

Não é possível avaliar corretamente predição, acurácia, data leakage, drift ou retreinamento enquanto o caso de uso, os dados e o modelo não existirem.

## 6. Ferramentas para auxiliar

| Ferramenta | Uso recomendado |
|---|---|
| **Expo Go** | Teste rápido da versão de desenvolvimento em celular. Ideal para smoke tests; não representa necessariamente todos os comportamentos de um APK instalado. |
| **Android Emulator (Android Studio)** | Testar diferentes tamanhos de tela, versões Android, rotação e condições controladas sem depender de vários aparelhos físicos. |
| **Celular Android físico** | Validar câmera/QR, teclado, notificações, desempenho, permissões e comportamento real da rede. Teste pelo menos um dispositivo físico quando possível. |
| **Planilha (Google Sheets ou Excel)** | Manter matriz de casos, status, responsável, data, resultado e links das evidências. Use apenas dados fictícios. |
| **GitHub Issues/Projects** | Registrar defeitos e acompanhar correções, se o projeto usar GitHub. Alternativas de gestão de testes incluem Qase e TestRail; verifique os planos disponíveis antes de adotar. |
| **Postman ou Insomnia** | Testar APIs HTTP se/ quando o projeto tiver backend ou inferência remota. No estado atual, não há API de ML identificada para testar. |
| **Google Forms** | Coletar feedback de usabilidade de colegas com perguntas iguais para todos. Não solicite dados financeiros reais. |
| **Google Colab ou Kaggle Notebooks** | Explorar dados e treinar/avaliar um modelo quando o caso de ML e os dados forem definidos. Nunca carregue dados financeiros identificáveis sem autorização. |
| **MLflow / Evidently AI** | Opções para registrar experimentos e avaliar/monitorar modelos quando existir pipeline de ML; são ferramentas futuras, não necessárias para os testes atuais do app. |

Comece com Expo Go + um celular físico + uma planilha. Não é necessário instalar todas as ferramentas de uma vez.

## 7. Registro de execução e defeitos

### Ficha para cada execução

```text
ID do caso:
Data/hora:
Versão do app/código:
Dispositivo e versão Android:
Expo Go ou APK:
Conta de teste:
Resultado: Passou / Falhou / Bloqueado / Não executado
Resultado obtido:
Evidência (captura/vídeo/log):
Observações:
```

### Modelo de relato de defeito

```text
Título: [módulo] resumo objetivo do problema
Prioridade: Alta / Média / Baixa
Ambiente:
Pré-condições:
Passos para reproduzir:
1.
2.
3.
Resultado esperado:
Resultado obtido:
Frequência: Sempre / Intermitente / Uma vez
Evidência:
```

Priorize como **alta** defeitos que alterem saldo, apaguem/dupliquem movimentações, exponham dados entre contas ou impeçam o app de abrir. Antes de relatar, confirme que o defeito pode ser reproduzido e anote se acontece apenas no Expo Go ou também no APK.

## 8. Critérios mínimos para encerrar uma rodada

- Todos os casos de prioridade alta foram executados ou têm bloqueio documentado.
- Não há defeito crítico/alto sem decisão explícita da equipe.
- Os totais calculados com os dados fictícios foram conferidos.
- Persistência após fechar/abrir e isolamento entre contas foram verificados.
- Resultados, limitações, versões do ambiente e evidências estão registrados.
- Testes de ML permanecem declarados como pendentes até existir modelo e avaliação reproduzível.
