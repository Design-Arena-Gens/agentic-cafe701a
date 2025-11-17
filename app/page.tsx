"use client";

import { useState } from 'react';
import Results from '@/components/Results';

export default function HomePage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any | null>(null);

  async function handleAnalyze(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setData(null);

    try {
      setLoading(true);
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      if (!res.ok) {
        const t = await res.text();
        throw new Error(t || 'Falha na an?lise');
      }
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || 'Erro inesperado');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <form className="card" onSubmit={handleAnalyze}>
        <label htmlFor="url">URL para analisar</label>
        <input
          id="url"
          name="url"
          type="url"
          placeholder="https://www.sualoja.com/produto"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          pattern="https?://.+"
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Analisando?' : 'Analisar'}
        </button>
      </form>

      {error && <div className="error">{error}</div>}
      {data && <Results result={data} />}

      <section className="card tips">
        <h2>Como evitar "Deturpa??o"</h2>
        <ul>
          <li>Exiba p?ginas: Sobre, Contato, Termos, Privacidade, Devolu??es/Trocas, Envio.</li>
          <li>Mostre dados de contato reais (endere?o, telefone, e-mail no dom?nio).</li>
          <li>Evite linguagem enganosa (urg?ncia falsa, estoque falso, contadores falsos).</li>
          <li>Alinhe pre?o/estoque entre p?gina, dados estruturados e feed.</li>
          <li>Use HTTPS em todas as p?ginas e evite redirecionar para outro dom?nio.</li>
        </ul>
      </section>
    </section>
  );
}
