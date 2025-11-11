// app/PageWrapper.tsx
'use client'; // Essencial para usar o hook usePathname

import Link from 'next/link';
import { usePathname } from 'next/navigation'; // Importa o hook
import React from 'react';

export default function PageWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  // Pega a rota atual (ex: "/" ou "/previsao")
  const pathname = usePathname();

  // --- Lógica para o conteúdo dinâmico ---

  // 1. Define o título do Header
  let headerTitle = 'Painel de Controle'; // Padrão
  if (pathname === '/previsao') {
    headerTitle = 'Previsão Climática';
  }

  // 2. Define se a barra de busca deve aparecer
  const showSearch = pathname !== '/previsao';

  // ----------------------------------------

  return (
    <>
      {/* ===== SIDEBAR ===== */}
      <aside className="sidebar">
        <div className="logo">
          <h2>Sement IA</h2>
          <p>Agricultura inteligente</p>
        </div>
        <nav>
          {/* CORREÇÃO: A classe 'painel' (ativa) agora é condicional
            baseada no 'pathname' ser igual a "/"
          */}
          <Link href="/" className={`nav-link ${pathname === '/' ? 'painel' : ''}`}>
            <i className="fas fa-table-cells-large"></i>
            <span>Painel de Controle</span>
          </Link>
          
          <Link href="#" className="nav-link">
            <i className="fas fa-seedling"></i>
            <span>Minhas Plantações</span>
          </Link>
          <Link href="#" className="nav-link">
            <i className="fas fa-clipboard-list"></i>
            <span>Tarefas Pendentes</span>
          </Link>
          <Link href="#" className="nav-link">
            <i className="fas fa-history"></i>
            <span>Atividades Recentes</span>
          </Link>
          <Link href="#" className="nav-link">
            <i className="fas fa-box"></i>
            <span>Materiais</span>
          </Link>

          {/* CORREÇÃO: A classe 'active' agora é condicional
            baseada no 'pathname' ser igual a "/previsao"
          */}
          <Link href="/previsao" className={`nav-link ${pathname === '/previsao' ? 'active' : ''}`}>
            <i className="fas fa-cloud-sun"></i>
            <span>Previsão Climática</span>
          </Link>
        </nav>
      </aside>

      {/* ===== CONTEÚDO PRINCIPAL ===== */}
      <main className="main-content">
        <header className="header">
          {/* CORREÇÃO: Título dinâmico */}
          <h1>{headerTitle}</h1>
          
          <div className="header-right">
            {/* CORREÇÃO: Barra de busca condicional */}
            {showSearch && (
              <div className="search-box">
                <i className="fas fa-search search-icon"></i>
                <input type="text" placeholder="Buscar..." />
              </div>
            )}
            
            <div className="profile-icon">
              <i className="fas fa-user"></i>
            </div>
          </div>
        </header>

        {/* O conteúdo da página (page.tsx ou previsao/page.tsx) 
            será renderizado aqui */}
        {children} 
      </main>
    </>
  );
}