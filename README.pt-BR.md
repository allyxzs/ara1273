# ARA 1273 · Assistente de Recrutamento

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo do ARA 1273](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1273" width="96">

**O lado repetitivo do recrutamento, organizado em fila de rascunhos — local, privado e nunca enviado por você.**

O ARA 1273 (família 12xx, Trabalho, Negócios & Produção) automatiza as
tarefas repetitivas de recrutamento. Você descreve os candidatos —
nome, cargo, etapa, score, dias aguardando, documentos completos — e
regras transparentes montam uma **fila de automação priorizada**:
agendar a próxima entrevista, cobrar documentos faltantes, fazer
follow-up de quem espera há tempo demais e rascunhar um retorno
respeitoso. Cada ação na fila vem com um texto de rascunho pronto para
revisão e uma estimativa dos minutos economizados. **Nada é enviado**:
sem e-mail, sem convite de calendário, sem decisão de contratação. Uma
pessoa revisa, edita e decide.

## O que ele faz

- **Agendar entrevista** — score ≥ 75 com documentos completos em
  `applied`/`screening`, ou score ≥ 85 em `interview` (próxima etapa/final).
- **Cobrar documentos** — documentos incompletos para a etapa atual
  (urgente em `final`/`offer` quando a espera cresce).
- **Follow-up** — aguardando há 7+ dias sem próximo passo, ou `offer`
  aguardando resposta há 3+ dias.
- **Rascunho de retorno** — score abaixo de 50 após 5+ dias, ou processo
  `rejected` com retorno ainda pendente. Sempre um rascunho para revisão
  humana, nunca uma rejeição automática.
- **Score de prioridade** por ação (urgente / alta / normal), fila
  ordenada da maior para a menor, e **minutos economizados** por tipo
  de ação (agendar 12, documentos 8, follow-up 6, retorno 10) e no total.
- **Trilíngue**: interface web completa em inglês (padrão), português e
  espanhol, com seletor EN/PT/ES visível e preferência salva; relatórios
  e rascunhos da CLI aceitam `--lang en|pt|es`.

## Demo (saída real)

Determinística, offline, 8 candidatos fictícios, data de referência
2026-12-17:

```console
$ ./bin/ara1273 demo --lang pt
ARA 1273 Assistente de Recrutamento — demo (candidatos fictícios) (2026-12-17)
Candidatos: 8 · Ações na fila: 11 · Tempo estimado economizado: 94 min (1.57 h)
urgentes: 2 · aguardando há 7+ dias: 4 · schedule 3 · documents 3 · follow-up 4 · feedback 1
...
```

![Painel do ARA 1273](assets/print.png)

![Minutos economizados por tipo de automação](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Zero
dependências, sem etapa de build, sem acesso à rede.

```bash
./bin/ara1273 demo                              # demo fictícia
./bin/ara1273 demo --lang pt                    # relatório + rascunhos em português
./bin/ara1273 assist exemplo/candidates.json    # fila a partir do seu JSON
./bin/ara1273 assist file.json --json --lang es # fila completa em JSON, rascunhos em espanhol
./bin/ara1273 grafico                           # imprime assets/grafico.svg
./bin/ara1273 serve                             # painel em http://127.0.0.1:12730/
./bin/ara1273 --version
make check                                      # testes + diff do gráfico determinístico
```

JSON de entrada: uma lista de candidatos, ou `{"candidates":[...]}`.
Cada candidato: `name`, `stage`
(`applied|screening|interview|final|offer|rejected|hired`), `score`
(0–100), `daysWaiting` (0–365) e, opcionalmente, `id`, `role`,
`documentsComplete` (true/false). Aliases em português/espanhol
(`nome`, `etapa`, `diasAguardando`, …) também são aceitos.

## API local

Servida somente em `127.0.0.1:12730`:

| Rota | Descrição |
| --- | --- |
| `GET /` | Painel lilás trilíngue (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1273","porta":12730}` |
| `GET /api/demo?lang=en\|pt\|es` | Fila da demo fictícia em JSON |
| `POST /api/assist` | Corpo: `{"candidates":[...],"lang":"pt"}` → fila em JSON |

## Testes

```bash
node --test tests/*.test.ts   # ou: make test
make check                    # testes + diff do gráfico + smoke de demo/assist
```

A suíte cobre as regras de automação, a ordenação por prioridade, os
minutos economizados, erros de validação, demo/gráfico determinísticos,
a API HTTP e o contrato trilíngue (mesmo conjunto de chaves i18n em
EN/PT/ES, seletor, preferência salva, três READMEs se linkando).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1:12730`,
sem CDN, sem telemetria e sem chamada de rede externa. Os dados de
candidatos que você digita ou carrega nunca saem da sua máquina, e o
agente não armazena nada.

## Limites honestos

- Ele **não envia mensagens**, não agenda calendários, não lê currículos
  nem conversa com nenhum ATS — só organiza e rascunha localmente.
- Ele **não decide contratação**. Scores e etapas são os que você
  informa; as regras são limiares simples e transparentes, não um modelo
  de uma pessoa.
- **Revisão humana é obrigatória** antes de qualquer contato, e cada
  passo de um processo real deve respeitar a lei e as regras
  antidiscriminação. Nunca use um score que você não saiba explicar e
  nunca deixe um rascunho sair sem leitura.
- Os minutos economizados são uma estimativa fixa e declarada por tipo
  de ação, não uma medição do seu processo.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
