import { useState } from 'react';

type Phase = 'input' | 'choice' | 'result';

const formatNumber = (value: number) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 8 }).format(value);

function App() {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  const [phase, setPhase] = useState<Phase>('input');
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [options, setOptions] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const startChallenge = () => {
    const a = Number(first.replace(',', '.'));
    const b = Number(second.replace(',', '.'));
    if (!first.trim() || !second.trim() || !Number.isFinite(a) || !Number.isFinite(b)) return;
    const answer = a + b;
    setCorrectAnswer(answer);
    const offsets = [1, 2, 3, 4, 5].map((n) => answer >= 0 ? n : -n);
    const distractors = new Set<number>();
    while (distractors.size < 2) {
      const offset = offsets[Math.floor(Math.random() * offsets.length)];
      const direction = Math.random() < 0.5 ? -1 : 1;
      const candidate = answer + offset * direction;
      if (candidate !== answer) distractors.add(Number(candidate.toFixed(8)));
    }
    const choices = [answer, ...distractors].sort(() => Math.random() - 0.5);
    setOptions(choices);
    setSelected(null);
    setPhase('choice');
  };

  const choose = (value: number) => {
    setSelected(value);
    setPhase('result');
  };

  const reset = () => {
    setPhase('input');
    setSelected(null);
  };

  return (
    <main className="page-shell">
      <header className="topbar"><a className="brand" href="#"><span className="brand-mark">＋</span> soma<span>certa</span></a><span className="top-label">DESAFIO DE ADIÇÃO</span></header>
      <section className="hero">
        <div className="eyebrow"><span className="eyebrow-dot" /> APRENDA BRINCANDO</div>
        <h1>Uma soma.<br /><em>Três possibilidades.</em></h1>
        <p className="intro">Faça a conta, escolha a resposta e descubra se você acertou. Simples assim.</p>

        <div className="calculator-card">
          <div className="card-heading"><div><span className="step-label">{phase === 'input' ? 'PASSO 01' : 'PASSO 02'}</span><h2>{phase === 'input' ? 'Monte sua soma' : 'Qual é o resultado?'}</h2></div><span className="math-badge">a + b</span></div>
          {phase === 'input' ? <>
            <div className="inputs-row">
              <label className="number-field"><span>PRIMEIRO VALOR</span><input aria-label="Primeiro valor" inputMode="decimal" value={first} onChange={(event) => setFirst(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && startChallenge()} placeholder="Ex.: 24" /></label>
              <span className="operator">+</span>
              <label className="number-field"><span>SEGUNDO VALOR</span><input aria-label="Segundo valor" inputMode="decimal" value={second} onChange={(event) => setSecond(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && startChallenge()} placeholder="Ex.: 18" /></label>
            </div>
            <button className="primary-button" onClick={startChallenge} disabled={!first.trim() || !second.trim()}>Gerar alternativas <span>↗</span></button>
            <p className="helper">Digite dois valores para começar o desafio.</p>
          </> : <>
            <div className="equation"><span>{formatNumber(Number(first.replace(',', '.')))}</span><span className="equation-plus">+</span><span>{formatNumber(Number(second.replace(',', '.')))}</span><span className="equation-equals">=</span><span className="question-mark">?</span></div>
            <p className="choice-prompt">Escolha uma das três alternativas:</p>
            <div className="options-grid">{options.map((option, index) => {
              const isChosen = selected === option;
              const isCorrect = option === correctAnswer;
              const stateClass = phase === 'result' ? (isCorrect ? 'correct' : isChosen ? 'incorrect' : 'muted') : '';
              return <button key={`${option}-${index}`} className={`option-button ${stateClass}`} onClick={() => phase === 'choice' && choose(option)} disabled={phase === 'result'}><span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{formatNumber(option)}</span>{phase === 'result' && isCorrect && <span className="check">✓</span>}{phase === 'result' && isChosen && !isCorrect && <span className="check">×</span>}</button>;
            })}</div>
            {phase === 'result' && <div className={`feedback ${selected === correctAnswer ? 'feedback-good' : 'feedback-try'}`}><span className="feedback-icon">{selected === correctAnswer ? '✓' : '↻'}</span><div><strong>{selected === correctAnswer ? 'Resposta certa!' : 'Quase lá!'}</strong><p>{selected === correctAnswer ? 'Você mandou muito bem.' : `A resposta correta é ${formatNumber(correctAnswer)}.`}</p></div></div>}
            <button className="text-button" onClick={reset}>{phase === 'result' ? '← Fazer outra soma' : '← Voltar e alterar valores'}</button>
          </>}
        </div>
        <div className="note"><span>✳</span><p>Sem pressa: pense com calma antes de escolher.</p></div>
      </section>
      <footer><span>FEITO PARA DESPERTAR A CURIOSIDADE</span><span className="footer-symbol">✳</span><span>MATEMÁTICA DO SEU JEITO</span></footer>
    </main>
  );
}

export default App;
