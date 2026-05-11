# Detecção de Fake News em Português Brasileiro

Pipeline completo de NLP para detecção de fake news no corpus **Fake.Br**, com classificadores tradicionais, redes neurais recorrentes, análise de similaridade e geração de texto char-level.

O repositório contém dois projetos independentes:

- **`fakeNews.ipynb`** — notebook Python com todo o pipeline de ML, projetado para rodar no Google Colab
- **`slides/`** — aplicação Next.js com os slides interativos da apresentação

---

## Slides — Visualização Interativa

### Pré-requisito: instalar o Bun

[Bun](https://bun.sh) é o package manager e runtime utilizado no projeto. Para instalar:

```bash
# Linux / macOS
curl -fsSL https://bun.sh/install | bash
```

```powershell
# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1 | iex"
```

Após a instalação, reinicie o terminal ou execute `source ~/.bashrc` (ou `~/.zshrc`) para carregar o comando `bun`.

Verifique a instalação:

```bash
bun --version
```

### Instalar dependências e rodar

```bash
cd slides
bun install
bun run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

### Navegação nos slides

| Ação | Controle |
|------|----------|
| Próximo slide | `→` ou `Espaço` |
| Slide anterior | `←` |
| Pular para qualquer slide | Pontos na barra inferior |
| Ampliar imagem | Clique na imagem |
| Fechar imagem | `Esc` ou clique fora |

---

## Notebook — Pipeline de ML

### Pré-requisitos

- Conta Google (para rodar no Colab)
- Dataset `dataset.csv` salvo no Google Drive em `MyDrive/dataset.csv`

### Como rodar

1. Abra `fakeNews.ipynb` no [Google Colab](https://colab.research.google.com)
2. Execute a **Célula 1** para instalar as dependências (`gensim`, `spaCy pt`)
3. **Reinicie o runtime** (Menu → Runtime → Restart runtime)
4. Execute todas as células na ordem

> Para carregar o dataset via upload manual em vez do Google Drive, use a **Célula 3B** (`files.upload()`) e pule a Célula 3.

---

## Dataset — Fake.Br Corpus

| Propriedade | Valor |
|-------------|-------|
| Total de notícias | 7.200 |
| Notícias verdadeiras | 3.600 |
| Notícias falsas | 3.600 |
| Balanceamento | 50 / 50 |
| Idioma | Português Brasileiro |
| Categoria dominante | Política (4.180 notícias) |

---

## Pipeline

```
Texto Bruto → Limpeza → Pré-processamento → Representação → Classificação → Avaliação
```

### Pré-processamento: dois experimentos paralelos

| | Exp A | Exp B |
|-|-------|-------|
| Stopwords | Removidas | Mantidas |
| Normalização | Stemming RSLP | Lematização spaCy |
| Vocabulário | ~36.455 termos | ~66.398 termos |

### Representações

- **TF-IDF** — 20.000 features, unigramas + bigramas, `sublinear_tf=True`
- **Word2Vec** — 100 dimensões, janela de 5 palavras, 10 épocas

### Classificadores testados (10 no total)

| Modelo | Representação | Melhor F1 |
|--------|---------------|-----------|
| **SVM Linear** | TF-IDF + Exp B | **97,85%** |
| Regressão Logística | TF-IDF + Exp B | 96,53% |
| LSTM Bidirecional | Word2Vec + Exp B | 95,21% |
| Naive Bayes | TF-IDF + Exp B | 91,30% |
| RNN | Word2Vec + Exp B | 91,87% |
| Regressão Logística | Word2Vec + Exp A | 83,33% |

### Descoberta de pistas superficiais

Modelo treinado **apenas com features numéricas** (comprimento, pontuação, maiúsculas — sem ler o conteúdo) atingiu **F1 = 94,65%**, apenas 3,2 pontos percentuais abaixo do melhor modelo textual. Isso indica viés de estilo no corpus — notícias falsas são ~6× mais curtas que as verdadeiras.

---

## Resultados Principais

- **SVM Linear + TF-IDF + Lematização (Exp B)** é o melhor modelo com F1 = 97,85%
- Lematização (Exp B) supera stemming (Exp A) em todos os modelos avaliados
- LSTM Bidirecional (95,21%) supera RNN simples (91,87%)
- Modelos tradicionais (TF-IDF + lineares) superam deep learning para este tamanho de dataset
- Correlação entre comprimento do texto e rótulo fake: **r = −0,68**

---

## Tecnologias

**Machine Learning (Python)**

- `pandas`, `numpy` — manipulação de dados
- `scikit-learn` — TF-IDF, classificadores, métricas
- `gensim` — Word2Vec
- `nltk` — tokenização, stemming RSLP
- `spacy` (`pt_core_news_sm`) — lematização em português
- `torch` (PyTorch) — RNN, LSTM Bidirecional, CharRNN, CharLSTM
- `matplotlib`, `seaborn` — visualizações

**Slides (Next.js)**

- Next.js 16 com Turbopack
- Tailwind CSS v4
- lucide-react — ícones
- Bun — package manager e runtime
