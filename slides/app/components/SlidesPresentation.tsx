'use client'
import { useState, useEffect } from 'react'
import {
  AlertTriangle, ArrowLeft, ArrowRight, Award, BarChart3,
  Bot, Brain, ChevronLeft, ChevronRight, FileText,
  Lightbulb, Microscope, Search, Sparkles, TrendingUp,
  Trophy, Type, X, ZoomIn,
} from 'lucide-react'

// ── Data ──────────────────────────────────────────────────────────────────────

const MODELS = [
  { model: 'SVM Linear',        exp: 'Exp B – Lematização', rep: 'TF-IDF',   acc: 0.9785, prec: 0.9785, rec: 0.9785, f1: 0.9785 },
  { model: 'SVM Linear',        exp: 'Exp A – Stemming',    rep: 'TF-IDF',   acc: 0.9708, prec: 0.9708, rec: 0.9708, f1: 0.9708 },
  { model: 'Reg. Logística',    exp: 'Exp B – Lematização', rep: 'TF-IDF',   acc: 0.9653, prec: 0.9653, rec: 0.9653, f1: 0.9653 },
  { model: 'Reg. Logística',    exp: 'Exp A – Stemming',    rep: 'TF-IDF',   acc: 0.9625, prec: 0.9626, rec: 0.9625, f1: 0.9625 },
  { model: 'LSTM Bidirecional', exp: 'Exp B – Lematização', rep: 'Word2Vec', acc: 0.9521, prec: 0.9522, rec: 0.9521, f1: 0.9521 },
  { model: 'RNN',               exp: 'Exp B – Lematização', rep: 'Word2Vec', acc: 0.9188, prec: 0.9202, rec: 0.9188, f1: 0.9187 },
  { model: 'Naive Bayes',       exp: 'Exp B – Lematização', rep: 'TF-IDF',   acc: 0.9132, prec: 0.9177, rec: 0.9132, f1: 0.9130 },
  { model: 'Naive Bayes',       exp: 'Exp A – Stemming',    rep: 'TF-IDF',   acc: 0.8979, prec: 0.9038, rec: 0.8979, f1: 0.8975 },
  { model: 'Reg. Logística',    exp: 'Exp B – Lematização', rep: 'Word2Vec', acc: 0.8694, prec: 0.8745, rec: 0.8694, f1: 0.8690 },
  { model: 'Reg. Logística',    exp: 'Exp A – Stemming',    rep: 'Word2Vec', acc: 0.8333, prec: 0.8345, rec: 0.8333, f1: 0.8332 },
]

const CORR = [
  { feat: 'exclamation_ratio', val: 0.3038, dir: 1 },
  { feat: 'upper_ratio',       val: 0.1799, dir: 1 },
  { feat: 'question_ratio',    val: 0.1339, dir: 1 },
  { feat: 'spelling_errors',   val: 0.1021, dir: 1 },
  { feat: 'word_length_avg',   val: -0.0828, dir: -1 },
  { feat: 'sensational_words', val: -0.3168, dir: -1 },
  { feat: 'sentence_count',    val: -0.6251, dir: -1 },
  { feat: 'word_count',        val: -0.6813, dir: -1 },
  { feat: 'text_len',          val: -0.6827, dir: -1 },
]

// ── Shared UI ─────────────────────────────────────────────────────────────────

function SlideHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-4xl font-bold text-white tracking-tight">{title}</h2>
      {sub && <p className="text-slate-400 text-lg mt-1">{sub}</p>}
      <div className="mt-2 h-0.5 w-14 rounded-full bg-indigo-500" />
    </div>
  )
}

function Card({ children, className = '', style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`rounded-xl border border-white/10 bg-white/5 p-4 ${className}`} style={style}>
      {children}
    </div>
  )
}

function SlideImg({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open])

  return (
    <>
      <div
        className="relative group cursor-zoom-in"
        onClick={() => setOpen(true)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={`w-full object-contain rounded-xl border border-white/10 bg-black/20 ${className}`}
        />
        <div className="absolute inset-0 flex items-end justify-end p-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className="flex items-center gap-1.5 bg-black/70 rounded-lg px-2.5 py-1.5">
            <ZoomIn className="w-4 h-4 text-white" />
            <span className="text-white text-xs font-medium">Ampliar</span>
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <button
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/25 transition-colors"
            onClick={() => setOpen(false)}
          >
            <X className="w-6 h-6 text-white" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="max-w-[90vw] max-h-[90vh] object-contain rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}

function F1Bar({ value, label, color, min = 0.8 }: { value: number; label: string; color: string; min?: number }) {
  const pct = Math.max(0, ((value - min) / (1 - min)) * 100)
  return (
    <div className="flex items-center gap-3">
      <span className="w-48 shrink-0 text-slate-300 text-base truncate">{label}</span>
      <div className="flex-1 h-3 rounded-full bg-slate-700/60 overflow-hidden">
        <div style={{ width: `${pct}%`, background: color }} className="h-3 rounded-full transition-all duration-500" />
      </div>
      <span className="w-16 text-right font-mono text-sm font-semibold text-white">
        {(value * 100).toFixed(2)}%
      </span>
    </div>
  )
}

function BigMetric({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <Card className="text-center">
      <div className="text-5xl font-bold" style={{ color }}>{value}</div>
      <div className="text-slate-400 text-base mt-2">{label}</div>
    </Card>
  )
}

// ── Slides ────────────────────────────────────────────────────────────────────

function S01_Title() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center gap-8">
      <div className="px-4 py-1.5 rounded-full border border-indigo-500/40 bg-indigo-500/10 text-indigo-300 text-base font-mono">
        NLP · Processamento de Linguagem Natural
      </div>
      <div>
        <h1 className="text-6xl font-bold text-white leading-tight">
          Detecção de{' '}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-violet-400">
            Fake News
          </span>
        </h1>
        <h1 className="text-6xl font-bold text-white leading-tight mt-1">em Português Brasileiro</h1>
        <p className="text-slate-400 text-2xl mt-5">
          Corpus Fake.Br · Classificação, Similaridade e Geração de Texto
        </p>
      </div>
      <div className="flex gap-12 mt-4">
        {[
          { v: '7.200', l: 'Notícias' },
          { v: '50/50', l: 'Balanceado' },
          { v: '10', l: 'Modelos' },
          { v: '97,85%', l: 'Melhor F1' },
        ].map(({ v, l }) => (
          <div key={l} className="text-center">
            <div className="text-4xl font-bold text-indigo-400">{v}</div>
            <div className="text-slate-500 text-base mt-1">{l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function S02_Dataset() {
  return (
    <div>
      <SlideHeader title="Fake.Br Corpus" sub="Dataset balanceado de notícias em português" />
      <div className="grid grid-cols-2 gap-6">
        {/* Esquerda — stats */}
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              { l: 'Total', v: '7.200', c: '#818cf8' },
              { l: 'Verdadeiras', v: '3.600', c: '#34d399' },
              { l: 'Falsas', v: '3.600', c: '#f87171' },
            ].map(({ l, v, c }) => (
              <Card key={l} className="text-center">
                <div className="text-3xl font-bold" style={{ color: c }}>{v}</div>
                <div className="text-slate-400 text-base mt-1">{l}</div>
              </Card>
            ))}
          </div>
          <Card>
            <p className="text-slate-300 text-base font-semibold mb-3">Comprimento médio dos textos</p>
            {[
              { label: 'Real', chars: 6671, max: 6671, color: '#34d399' },
              { label: 'Fake', chars: 1118, max: 6671, color: '#f87171' },
            ].map(({ label, chars, max, color }) => (
              <div key={label} className="flex items-center gap-3 mb-3">
                <span className="w-12 text-base font-medium" style={{ color }}>{label}</span>
                <div className="flex-1 h-5 rounded-full bg-slate-700/50 overflow-hidden">
                  <div style={{ width: `${(chars / max) * 100}%`, background: color }} className="h-5 rounded-full" />
                </div>
                <span className="w-28 text-right font-mono text-base text-white">{chars.toLocaleString('pt-BR')} chars</span>
              </div>
            ))}
            <div className="flex items-center gap-2 mt-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <p className="text-amber-400 text-sm">Notícias falsas são ~6× mais curtas — possível pista superficial!</p>
            </div>
          </Card>
          <Card>
            <p className="text-slate-300 text-base font-semibold mb-2">Categorias</p>
            <div className="flex flex-wrap gap-2">
              {[
                { cat: 'Política', n: 4180 },
                { cat: 'TV / Celebridades', n: 1544 },
                { cat: 'Sociedade', n: 1276 },
                { cat: 'Ciência / Tec.', n: 112 },
                { cat: 'Religião', n: 44 },
                { cat: 'Economia', n: 44 },
              ].map(({ cat, n }) => (
                <span key={cat} className="px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm">
                  {cat} <span className="font-semibold text-indigo-200">{n}</span>
                </span>
              ))}
            </div>
          </Card>
        </div>
        {/* Direita — gráfico */}
        <SlideImg
          src="/images/distribuicaoclasses.png"
          alt="Distribuição de classes"
          className="h-full max-h-[420px]"
        />
      </div>
    </div>
  )
}

function S03_Pipeline() {
  const steps = [
    { icon: <FileText className="w-8 h-8" />,   title: 'Texto Bruto',        desc: 'CSV com 7.200 notícias' },
    { icon: <Sparkles className="w-8 h-8" />,    title: 'Limpeza',            desc: 'URLs, HTML, números, pontuação' },
    { icon: <Microscope className="w-8 h-8" />,  title: 'Pré-processamento', desc: 'Exp A ou Exp B' },
    { icon: <BarChart3 className="w-8 h-8" />,   title: 'Representação',      desc: 'TF-IDF ou Word2Vec' },
    { icon: <Bot className="w-8 h-8" />,         title: 'Classificação',      desc: 'SVM, LR, NB, RNN, LSTM' },
    { icon: <TrendingUp className="w-8 h-8" />,  title: 'Avaliação',          desc: 'Acc, Prec, Recall, F1, CM' },
  ]
  return (
    <div>
      <SlideHeader title="Pipeline Completo" sub="Da limpeza à avaliação, passando por duas representações e cinco modelos" />
      <div className="flex items-stretch gap-2 mb-6">
        {steps.map((s, i) => (
          <div key={s.title} className="flex items-stretch gap-2 flex-1">
            <Card className="flex-1 text-center flex flex-col items-center gap-2 py-5">
              <div className="text-indigo-400">{s.icon}</div>
              <div className="text-white text-base font-semibold">{s.title}</div>
              <div className="text-slate-400 text-sm leading-tight">{s.desc}</div>
            </Card>
            {i < steps.length - 1 && (
              <div className="flex items-center text-slate-600 self-center">
                <ChevronRight className="w-5 h-5" />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <p className="text-slate-300 text-base font-semibold mb-3">Dois Experimentos de Pré-processamento</p>
          <div className="flex gap-3">
            <div className="flex-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 p-3">
              <div className="text-indigo-300 font-bold text-base mb-1">Exp A</div>
              <div className="text-slate-400 text-sm">Remove stopwords → Stemming RSLP</div>
            </div>
            <div className="flex-1 rounded-lg bg-violet-500/10 border border-violet-500/20 p-3">
              <div className="text-violet-300 font-bold text-base mb-1">Exp B</div>
              <div className="text-slate-400 text-sm">Mantém stopwords → Tokenização + Lematização spaCy</div>
            </div>
          </div>
        </Card>
        <Card>
          <p className="text-slate-300 text-base font-semibold mb-3">Duas Representações</p>
          <div className="flex gap-3">
            <div className="flex-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3">
              <div className="text-emerald-300 font-bold text-base mb-1">TF-IDF</div>
              <div className="text-slate-400 text-sm">20k features · Unigramas + bigramas</div>
            </div>
            <div className="flex-1 rounded-lg bg-amber-500/10 border border-amber-500/20 p-3">
              <div className="text-amber-300 font-bold text-base mb-1">Word2Vec</div>
              <div className="text-slate-400 text-sm">100 dims · Window 5 · 10 épocas</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

function S04_Preprocessing() {
  return (
    <div>
      <SlideHeader title="Pré-processamento" sub="Dois experimentos comparados em vocabulário e eficácia" />
      <div className="grid grid-cols-2 gap-6">
        {/* Esquerda — comparação */}
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Card className="border-indigo-500/30">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-sm font-bold">EXP A</span>
                <span className="text-white font-semibold text-base">Stemming</span>
              </div>
              <ul className="space-y-2 text-base text-slate-300">
                {[
                  ['Stopwords', 'Removidas'],
                  ['Tokenizador', 'NLTK (PT)'],
                  ['Normalização', 'RSLP Stemmer'],
                  ['Vocabulário', '36.455 termos'],
                  ['Uso ideal', 'TF-IDF esparso'],
                ].map(([k, v]) => (
                  <li key={k} className="flex justify-between">
                    <span className="text-slate-500 text-sm">{k}</span>
                    <span className="text-slate-200 font-medium text-sm">{v}</span>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="border-violet-500/30">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 text-sm font-bold">EXP B</span>
                <span className="text-white font-semibold text-base">Lematização</span>
              </div>
              <ul className="space-y-2 text-base text-slate-300">
                {[
                  ['Stopwords', 'Mantidas'],
                  ['Tokenizador', 'spaCy PT'],
                  ['Normalização', 'Lematização'],
                  ['Vocabulário', '66.398 termos'],
                  ['Uso ideal', 'Embeddings / DL'],
                ].map(([k, v]) => (
                  <li key={k} className="flex justify-between">
                    <span className="text-slate-500 text-sm">{k}</span>
                    <span className="text-slate-200 font-medium text-sm">{v}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
          <Card>
            <p className="text-slate-300 text-base font-semibold mb-1">Lematização preserva +82% de vocabulário</p>
            <p className="text-slate-500 text-sm">mantém contexto morfológico — preferível para embeddings e deep learning</p>
          </Card>
        </div>
        {/* Direita — gráfico */}
        <SlideImg
          src="/images/vocabAevocabBEXPAEXPB.png"
          alt="Vocabulário Exp A vs Exp B"
          className="max-h-[400px]"
        />
      </div>
    </div>
  )
}

function S05_Representations() {
  return (
    <div>
      <SlideHeader title="Representações Textuais" sub="TF-IDF (esparso, interpretável) vs Word2Vec (denso, semântico)" />
      <div className="grid grid-cols-2 gap-6">
        {/* Esquerda — propriedades */}
        <div className="flex flex-col gap-4">
          <Card className="border-emerald-500/30">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-9 h-9 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-sm">TF</span>
              <span className="text-white font-semibold text-lg">TF-IDF</span>
            </div>
            <ul className="space-y-2 text-base">
              {[
                ['Features', '20.000'],
                ['N-gramas', '(1, 2) — uni + bigramas'],
                ['Dimensão', 'Esparsa (20k × n_docs)'],
                ['Melhor com', 'SVM, Reg. Logística, NB'],
              ].map(([k, v]) => (
                <li key={k} className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-slate-500">{k}</span>
                  <span className="text-emerald-200 font-medium text-sm">{v}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="border-amber-500/30">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-9 h-9 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-sm">W2</span>
              <span className="text-white font-semibold text-lg">Word2Vec</span>
            </div>
            <ul className="space-y-2 text-base">
              {[
                ['Dimensões', '100'],
                ['Window', '5 palavras'],
                ['Doc vector', 'Média dos tokens'],
                ['Melhor com', 'RNN, LSTM, embeddings'],
              ].map(([k, v]) => (
                <li key={k} className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-slate-500">{k}</span>
                  <span className="text-amber-200 font-medium text-sm">{v}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        {/* Direita — projeção PCA */}
        <div className="flex flex-col gap-3">
          <p className="text-slate-400 text-base">Projeção PCA 2D — Word2Vec Exp B</p>
          <SlideImg
            src="/images/projecaopcaw2vc.png"
            alt="Projeção PCA Word2Vec"
            className="flex-1 max-h-[380px]"
          />
        </div>
      </div>
    </div>
  )
}

function S06_Results() {
  const barColor = (f1: number) => {
    if (f1 >= 0.96) return '#34d399'
    if (f1 >= 0.93) return '#818cf8'
    if (f1 >= 0.90) return '#fbbf24'
    return '#f87171'
  }
  return (
    <div>
      <SlideHeader title="Resultados — Todos os Modelos" sub="Ordenados por F1-score (ponderado)" />
      <div className="grid grid-cols-2 gap-6">
        {/* Esquerda — ranking */}
        <Card>
          <div className="space-y-2.5">
            {MODELS.map((m, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-5 text-slate-600 text-sm text-right">{i + 1}</span>
                <span className="w-36 text-slate-200 text-sm font-medium truncate">{m.model}</span>
                <span className="w-24 text-slate-400 text-sm truncate">{m.exp.split('–')[0].trim()}</span>
                <span className="w-14 text-slate-500 text-sm">{m.rep}</span>
                <div className="flex-1 h-2.5 rounded-full bg-slate-700/60 overflow-hidden">
                  <div
                    style={{ width: `${((m.f1 - 0.8) / 0.2) * 100}%`, background: barColor(m.f1) }}
                    className="h-2.5 rounded-full"
                  />
                </div>
                <span className="w-14 text-right font-mono text-sm font-bold text-white">
                  {(m.f1 * 100).toFixed(2)}%
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-white/10 flex gap-4 text-sm text-slate-500">
            <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 mr-1" />≥ 96%</span>
            <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-indigo-400 mr-1" />93–96%</span>
            <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400 mr-1" />90–93%</span>
            <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-red-400 mr-1" />&lt; 90%</span>
          </div>
        </Card>
        {/* Direita — gráfico */}
        <SlideImg
          src="/images/comparacaomodelos.png"
          alt="Comparação de modelos"
          className="max-h-[440px]"
        />
      </div>
    </div>
  )
}

function S07_BestModel() {
  const best = MODELS[0]
  return (
    <div>
      <SlideHeader title="Melhor Modelo" sub="SVM Linear + TF-IDF + Exp B (Lematização)" />
      <div className="grid grid-cols-2 gap-6">
        {/* Esquerda — métricas */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Trophy className="w-12 h-12 text-amber-400 shrink-0" />
            <div>
              <p className="text-2xl font-bold text-white">SVM Linear</p>
              <p className="text-slate-400 text-base">TF-IDF · Unigramas + Bigramas · Lematização spaCy</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <BigMetric label="Accuracy"  value={`${(best.acc  * 100).toFixed(2)}%`} color="#34d399" />
            <BigMetric label="Precision" value={`${(best.prec * 100).toFixed(2)}%`} color="#818cf8" />
            <BigMetric label="Recall"    value={`${(best.rec  * 100).toFixed(2)}%`} color="#f9a8d4" />
            <BigMetric label="F1-Score"  value={`${(best.f1   * 100).toFixed(2)}%`} color="#fbbf24" />
          </div>
          <Card>
            <p className="text-slate-300 text-base font-semibold mb-3">F1 por experimento — SVM TF-IDF</p>
            <div className="space-y-3">
              <F1Bar value={0.9785} label="Exp B – Lematização" color="#34d399" />
              <F1Bar value={0.9708} label="Exp A – Stemming"    color="#818cf8" />
            </div>
          </Card>
        </div>
        {/* Direita — gráfico comparativo */}
        <SlideImg
          src="/images/comparacaomodelosmetricas.png"
          alt="Comparação de métricas dos modelos"
          className="max-h-[440px]"
        />
      </div>
    </div>
  )
}

function S08_DeepLearning() {
  const dl = [
    { name: 'RNN',               f1: 0.9187, acc: 0.9188, loss_train: '~0.22', loss_gen: 1.4852, color: '#818cf8' },
    { name: 'LSTM Bidirecional', f1: 0.9521, acc: 0.9521, loss_train: '~0.10', loss_gen: 1.1077, color: '#34d399' },
  ]
  return (
    <div>
      <SlideHeader title="Deep Learning: RNN vs LSTM" sub="Classificação + geração de texto com modelos recorrentes" />
      <div className="grid grid-cols-2 gap-5 mb-5">
        {dl.map((m) => (
          <Card key={m.name} style={{ borderColor: m.color + '40' }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3.5 h-3.5 rounded-full" style={{ background: m.color }} />
              <span className="text-white font-bold text-lg">{m.name}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-base mb-3">
              {[
                ['Accuracy', `${(m.acc * 100).toFixed(2)}%`],
                ['F1-Score', `${(m.f1 * 100).toFixed(2)}%`],
                ['Loss clf (treino)', m.loss_train],
                ['Loss geração', m.loss_gen.toFixed(4)],
              ].map(([k, v]) => (
                <div key={k} className="bg-white/5 rounded-lg p-3">
                  <div className="text-slate-500 text-sm">{k}</div>
                  <div className="font-semibold text-base" style={{ color: m.color }}>{v}</div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
      <Card className="mb-4">
        <p className="text-slate-300 text-base font-semibold mb-3">F1 — Comparação</p>
        <div className="space-y-3">
          <F1Bar value={0.9521} label="LSTM Bidirecional" color="#34d399" min={0.88} />
          <F1Bar value={0.9187} label="RNN"               color="#818cf8" min={0.88} />
        </div>
      </Card>
      <Card>
        <p className="text-slate-300 text-base font-semibold mb-2">Por que LSTM supera RNN?</p>
        <p className="text-slate-400 text-base">
          O LSTM tem{' '}
          <span className="text-emerald-400">memória de longa duração</span> (células LSTM + forget gate), enquanto a RNN simples sofre com{' '}
          <span className="text-red-400">desvanecimento de gradiente</span>. A versão{' '}
          <span className="text-violet-400">bidirecional</span> processa a sequência em ambas as direções, capturando contexto antes e depois de cada palavra.
        </p>
      </Card>
    </div>
  )
}

function S09_Similarity() {
  const sims = [
    { pair: 'Real – Real', val: 0.0661, color: '#34d399' },
    { pair: 'Fake – Real', val: 0.0573, color: '#fbbf24' },
    { pair: 'Fake – Fake', val: 0.0564, color: '#f87171' },
  ]
  return (
    <div>
      <SlideHeader title="Análise de Similaridade Textual" sub="Similaridade coseno via TF-IDF em 7.200 notícias" />
      <div className="grid grid-cols-3 gap-4 mb-4">
        {sims.map(({ pair, val, color }) => (
          <Card key={pair} className="text-center">
            <div className="text-4xl font-bold" style={{ color }}>{val.toFixed(4)}</div>
            <div className="text-slate-400 text-base mt-1">{pair}</div>
          </Card>
        ))}
      </div>
      {/* Gráficos lado a lado */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-slate-400 text-sm mb-2 text-center">Heatmap de similaridade coseno</p>
          <SlideImg
            src="/images/heatmapsimiliridadecosseno.png"
            alt="Heatmap de similaridade coseno"
            className="max-h-[240px]"
          />
        </div>
        <div>
          <p className="text-slate-400 text-sm mb-2 text-center">Distribuição por tipo de par</p>
          <SlideImg
            src="/images/distribucaosimiliradadecosseno.png"
            alt="Distribuição de similaridade coseno"
            className="max-h-[240px]"
          />
        </div>
      </div>
      <Card>
        <p className="text-slate-500 text-sm">
          Notícias reais têm similaridade interna ligeiramente maior — estilo jornalístico mais uniforme.
        </p>
      </Card>
    </div>
  )
}

function S10_Generation() {
  const examples = [
    {
      seed: 'governo brasileiro anuncia nova medida',
      rnn:  'explicam o trabalhado de relator processo as principais chama pedido você terminar a está americana…',
      lstm: 'secretário de assalto de boa noite aqui estão as principais notícias para você terminar o dia bem informado o pt em que provar…',
    },
    {
      seed: 'presidente assina decreto sobre',
      rnn:  'anos um polícia de corrupção de abaixo a lei no força ainda de lula da a para recebeu de rt dilma presidente de temer…',
      lstm: 'reforma da previdência paulo bernardo suspeito dos eua dizem que a presidente do wácito e todos anos o outro militar do pt…',
    },
  ]
  return (
    <div>
      <SlideHeader title="Geração de Texto" sub="CharRNN vs CharLSTM — geração char-level sobre leads jornalísticos" />
      <div className="grid grid-cols-2 gap-4 mb-4">
        {[
          { name: 'CharRNN',  loss: 1.4852, desc: '2 camadas RNN · hidden=256 · embed=64', color: '#818cf8' },
          { name: 'CharLSTM', loss: 1.1077, desc: '2 camadas LSTM · hidden=256 · embed=64', color: '#34d399' },
        ].map(({ name, loss, desc, color }) => (
          <Card key={name}>
            <div className="flex justify-between items-start mb-2">
              <span className="font-bold text-white text-lg">{name}</span>
              <span className="font-mono text-base font-bold" style={{ color }}>loss {loss}</span>
            </div>
            <p className="text-slate-500 text-sm">{desc}</p>
            <div className="mt-2 h-1.5 rounded-full bg-slate-700/50 overflow-hidden">
              <div style={{ width: `${(1 - loss / 2.1) * 100}%`, background: color }} className="h-1.5 rounded-full" />
            </div>
            <p className="text-slate-600 text-xs mt-1">qualidade da geração (menor loss = melhor)</p>
          </Card>
        ))}
      </div>
      <div className="space-y-3">
        {examples.map(({ seed, rnn, lstm }, i) => (
          <Card key={i}>
            <p className="text-slate-500 text-sm mb-2">
              <span className="text-slate-300 font-semibold">Seed:</span> &quot;{seed}&quot;
            </p>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-indigo-500/10 p-2">
                <span className="text-indigo-400 text-sm font-bold">RNN →</span>
                <p className="text-slate-400 text-sm mt-1 italic leading-relaxed">&quot;{rnn}&quot;</p>
              </div>
              <div className="rounded-lg bg-emerald-500/10 p-2">
                <span className="text-emerald-400 text-sm font-bold">LSTM →</span>
                <p className="text-slate-400 text-sm mt-1 italic leading-relaxed">&quot;{lstm}&quot;</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <p className="text-slate-500 text-sm mt-2 text-center">
        LSTM gera texto mais coerente — confirmado pelo menor cross-entropy loss.
      </p>
    </div>
  )
}

function S11_Superficial() {
  const sortedCorr = [...CORR].sort((a, b) => b.val - a.val)
  return (
    <div>
      <SlideHeader title="Pistas Superficiais" sub="O modelo aprende conteúdo ou apenas estilo de escrita?" />
      <div className="grid grid-cols-2 gap-5 mb-4">
        <Card className="border-amber-500/40">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <p className="text-amber-400 text-base font-bold">Descoberta crítica</p>
          </div>
          <p className="text-slate-300 text-base mb-3">
            Modelo com <strong className="text-white">apenas features numéricas</strong> (sem ler o texto):
          </p>
          <div className="space-y-2">
            <F1Bar value={0.9465} label="Random Forest" color="#fbbf24" />
            <F1Bar value={0.9444} label="Reg. Logística" color="#fb923c" />
          </div>
          <div className="mt-3 pt-3 border-t border-white/10 text-sm text-slate-400">
            Melhor modelo de texto: <span className="text-emerald-400 font-bold">97.85%</span> · Gap: apenas <span className="text-amber-400 font-bold">3.2 pp</span>
          </div>
        </Card>
        <Card>
          <p className="text-slate-300 text-base font-semibold mb-3">Correlação features × rótulo Fake</p>
          <div className="space-y-2">
            {sortedCorr.map(({ feat, val, dir }) => {
              const color = dir > 0 ? '#f87171' : '#60a5fa'
              const display = val >= 0 ? `+${val.toFixed(3)}` : val.toFixed(3)
              return (
                <div key={feat} className="flex items-center gap-2">
                  <span className="w-36 text-sm text-slate-400 truncate">{feat}</span>
                  <div className="flex-1 flex items-center">
                    {dir < 0 && (
                      <div style={{ width: `${Math.abs(val) / 0.7 * 50}%`, background: color, marginLeft: 'auto' }} className="h-2 rounded" />
                    )}
                    <div className="w-px h-4 bg-slate-600 mx-1 shrink-0" />
                    {dir > 0 && (
                      <div style={{ width: `${Math.abs(val) / 0.7 * 50}%`, background: color }} className="h-2 rounded" />
                    )}
                  </div>
                  <span className="w-14 text-right font-mono text-sm" style={{ color }}>{display}</span>
                </div>
              )
            })}
          </div>
        </Card>
      </div>
      <Card className="border-red-500/30 bg-red-500/5">
        <p className="text-red-400 text-base font-semibold mb-1">Conclusão: o dataset tem viés de estilo!</p>
        <p className="text-slate-400 text-base">
          Fake news neste corpus são ~6× mais curtas (1.118 vs 6.671 chars) e possuem mais exclamações, letras maiúsculas e erros ortográficos.
          O modelo pode estar aprendendo a <strong className="text-white">distinguir portais de mídia</strong>, não necessariamente detectar desinformação.
        </p>
      </Card>
    </div>
  )
}

function S12_Conclusions() {
  const items = [
    { icon: <Trophy className="w-6 h-6 text-amber-400" />,       text: 'Melhor modelo: SVM Linear + TF-IDF + Lematização → F1 = 97,85%' },
    { icon: <Type className="w-6 h-6 text-indigo-400" />,        text: 'Exp B (lematização) consistentemente superior a Exp A (stemming) em todos os modelos' },
    { icon: <Brain className="w-6 h-6 text-violet-400" />,       text: 'LSTM bidirecional (95,21%) supera RNN simples (91,87%) no paradigma deep learning' },
    { icon: <BarChart3 className="w-6 h-6 text-emerald-400" />,  text: 'TF-IDF + modelos lineares superaram Word2Vec + DL — dado o tamanho do dataset' },
    { icon: <AlertTriangle className="w-6 h-6 text-amber-400" />, text: 'Modelo superficial (RF) atingiu 94,65% usando apenas comprimento e pontuação' },
    { icon: <Search className="w-6 h-6 text-blue-400" />,        text: 'Comprimento do texto tem correlação −0.68 com o rótulo fake — viés de estilo no corpus' },
    { icon: <Lightbulb className="w-6 h-6 text-yellow-400" />,   text: 'Para robustez real: balancear comprimento dos textos e testar com fontes cruzadas' },
  ]
  return (
    <div>
      <SlideHeader title="Conclusões" sub="Principais achados do projeto" />
      <div className="space-y-3 mb-5">
        {items.map(({ icon, text }, i) => (
          <div key={i} className="flex items-start gap-3 rounded-lg bg-white/5 border border-white/8 px-4 py-3">
            <span className="shrink-0 mt-0.5">{icon}</span>
            <p className="text-slate-300 text-base leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
      <Card className="border-indigo-500/30 text-center">
        <div className="flex justify-center gap-10">
          {[
            { label: 'Melhor F1', val: '97,85%', color: '#34d399' },
            { label: 'Modelos avaliados', val: '10', color: '#818cf8' },
            { label: 'Gap superficial', val: '3,2 pp', color: '#fbbf24' },
            { label: 'Correlação tamanho', val: '−0.68', color: '#f87171' },
          ].map(({ label, val, color }) => (
            <div key={label}>
              <div className="text-3xl font-bold" style={{ color }}>{val}</div>
              <div className="text-slate-500 text-base mt-1">{label}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

// ── Slide Registry ────────────────────────────────────────────────────────────

const SLIDES = [
  { component: S01_Title,           label: 'Título' },
  { component: S02_Dataset,         label: 'Dataset' },
  { component: S03_Pipeline,        label: 'Pipeline' },
  { component: S04_Preprocessing,   label: 'Pré-processamento' },
  { component: S05_Representations, label: 'Representações' },
  { component: S06_Results,         label: 'Resultados' },
  { component: S07_BestModel,       label: 'Melhor Modelo' },
  { component: S08_DeepLearning,    label: 'Deep Learning' },
  { component: S09_Similarity,      label: 'Similaridade' },
  { component: S10_Generation,      label: 'Geração' },
  { component: S11_Superficial,     label: 'Pistas Superficiais' },
  { component: S12_Conclusions,     label: 'Conclusões' },
]

// ── Main Component ────────────────────────────────────────────────────────────

export default function SlidesPresentation() {
  const [idx, setIdx] = useState(0)
  const total = SLIDES.length

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') setIdx(i => Math.min(i + 1, total - 1))
      if (e.key === 'ArrowLeft') setIdx(i => Math.max(i - 1, 0))
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [total])

  const { component: Slide } = SLIDES[idx]

  return (
    <div className="min-h-screen flex flex-col bg-[#07070f] text-slate-100" style={{ fontFamily: 'var(--font-geist-sans)' }}>
      {/* Top bar */}
      <header className="flex items-center justify-between px-8 py-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
        </div>
        <span className="text-slate-500 text-sm font-mono">{SLIDES[idx].label}</span>
        <span className="text-slate-600 text-sm font-mono">{idx + 1} / {total}</span>
      </header>

      {/* Slide content */}
      <main className="flex-1 overflow-y-auto px-10 py-6 max-w-6xl mx-auto w-full">
        <Slide />
      </main>

      {/* Navigation */}
      <footer className="flex items-center justify-between px-8 py-3 border-t border-white/5">
        <button
          onClick={() => setIdx(i => Math.max(i - 1, 0))}
          disabled={idx === 0}
          className="flex items-center gap-2 px-5 py-2 rounded-lg border border-white/10 text-slate-400 text-base hover:border-white/20 hover:text-white transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" />
          Anterior
        </button>

        {/* Dot navigation */}
        <div className="flex gap-1.5">
          {SLIDES.map((s, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              title={s.label}
              className={`rounded-full transition-all duration-200 ${
                i === idx
                  ? 'w-5 h-2.5 bg-indigo-400'
                  : 'w-2.5 h-2.5 bg-slate-700 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => setIdx(i => Math.min(i + 1, total - 1))}
          disabled={idx === total - 1}
          className="flex items-center gap-2 px-5 py-2 rounded-lg border border-white/10 text-slate-400 text-base hover:border-white/20 hover:text-white transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
        >
          Próximo
          <ArrowRight className="w-4 h-4" />
        </button>
      </footer>
    </div>
  )
}
