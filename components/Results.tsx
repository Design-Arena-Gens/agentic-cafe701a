import React from 'react';

function Badge({ status }: { status: 'pass' | 'warn' | 'fail' }) {
  const map = {
    pass: { text: 'OK', className: 'badge pass' },
    warn: { text: 'Aten??o', className: 'badge warn' },
    fail: { text: 'Falha', className: 'badge fail' },
  } as const;
  const { text, className } = map[status];
  return <span className={className}>{text}</span>;
}

export default function Results({ result }: { result: any }) {
  return (
    <section className="card">
      <h2>Resultado da An?lise</h2>

      <div className="meta">
        <div>
          <strong>URL inicial:</strong> {result.url}
        </div>
        {result.finalUrl && (
          <div>
            <strong>URL final:</strong> {result.finalUrl}
          </div>
        )}
      </div>

      {result.product && (result.product.name || result.product.price) && (
        <div className="product">
          <h3>Produto detectado</h3>
          <ul>
            {result.product.name && (
              <li>
                <strong>Nome:</strong> {result.product.name}
              </li>
            )}
            {result.product.price && (
              <li>
                <strong>Pre?o:</strong> {result.product.price} {result.product.currency || ''}
              </li>
            )}
            {result.product.availability && (
              <li>
                <strong>Disponibilidade:</strong> {result.product.availability}
              </li>
            )}
          </ul>
        </div>
      )}

      <ul className="checks">
        {result.checks.map((c: any) => (
          <li key={c.id}>
            <Badge status={c.status} />
            <span className="check-title">{c.title}</span>
            {c.details && <div className="details">{c.details}</div>}
          </li>
        ))}
      </ul>
    </section>
  );
}
