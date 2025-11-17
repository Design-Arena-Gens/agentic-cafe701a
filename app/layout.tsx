import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Auditoria GMC ? Remover Deturpa??o',
  description: 'Analise seu site para conformidade com o Google Merchant Center.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <main className="container">
          <header className="header">
            <h1>Auditoria Merchant Center</h1>
            <p>Verifique riscos de "Deturpa??o" e requisitos de confian?a.</p>
          </header>
          {children}
          <footer className="footer">
            <span>Feito para auxiliar lojistas a corrigir problemas no GMC.</span>
          </footer>
        </main>
      </body>
    </html>
  );
}
