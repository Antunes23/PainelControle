/** @format */
'use client'; 
import { useState, useEffect } from 'react';
import { db } from '../../lib/firebaseConfig';
import { ref, onValue } from "firebase/database"; 
import Link from 'next/link';

export default function DashboardPage() {

  // 2. O "MOTOR" (Lógica para buscar os dados)
  // Estados para guardar os dados
  const [dados, setDados] = useState<any>(null);
  const [dados2, setDados2] = useState<any>(null);
  const [dados3, setDados3] = useState<any>(null);
  const [dados4, setDados4] = useState<any>(null);

  // Estados de loading
  const [loadingDados, setLoadingDados] = useState<boolean>(true);
  const [loadingDados2, setLoadingDados2] = useState<boolean>(true);
  const [loadingDados3, setLoadingDados3] = useState<boolean>(true);
  const [loadingDados4, setLoadingDados4] = useState<boolean>(true);

  // useEffect para buscar os dados quando a página carregar
  useEffect(() => {
    // Ouvinte para 'dados' (NPK)
    const dadosRef = ref(db, 'dados');
    const unsubscribeDados = onValue(dadosRef, (snapshot) => {
      setDados(snapshot.val() || "Nenhum dado");
      setLoadingDados(false);
    });

    // Ouvinte para 'dados2' (Temperatura)
    const dados2Ref = ref(db, 'dados2');
    const unsubscribeDados2 = onValue(dados2Ref, (snapshot) => {
      setDados2(snapshot.val());
      setLoadingDados2(false);
    });

    // Ouvinte para 'dados3' (PH)
    const dados3Ref = ref(db, 'dados3');
    const unsubscribeDados3 = onValue(dados3Ref, (snapshot) => {
      setDados3(snapshot.val());
      setLoadingDados3(false);
    });

    // Ouvinte para 'dados4' (Umidade)
    const dados4Ref = ref(db, 'dados4');
    const unsubscribeDados4 = onValue(dados4Ref, (snapshot) => {
      setDados4(snapshot.val());
      setLoadingDados4(false);
    });

    // Limpeza (desliga os ouvintes quando sai da página)
    return () => {
      unsubscribeDados();
      unsubscribeDados2();
      unsubscribeDados3();
      unsubscribeDados4();
    };
  }, []); // O array vazio [] faz rodar só uma vez

  // CORREÇÃO: O return agora SÓ tem o conteúdo da página
  return (
    <>
      <div className="recommendation">
        <strong>Recomendação:</strong> A previsão indica possibilidade de chuva forte nos próximos 3 dias. Considere adiar a aplicação de fertilizantes.
        <Link href="#">Ver detalhes</Link>
      </div>

      {/* ===== GRID DE CARDS ===== */}
      <div className="data-cards-grid">
        
        {/* Card NPK */}
        <div className="card">
          <p className="card-title">NPK</p>
          <p className="card-npk-values">
            {/* CORREÇÃO: Adiciona indicador de loading */}
            N: {loadingDados ? '...' : dados?.N} | 
            P: {loadingDados ? '...' : dados?.P} | 
            K: {loadingDados ? '...' : dados?.K}
          </p>
          <p className="card-status">Equilibrado</p>
        </div>

        {/* Card Temperatura */}
        <div className="card">
          <p className="card-title">Temperatura</p>
          <div className="card-main">
            <i className="fas fa-thermometer-half"></i>
            <span className="card-main-value">
              {/* CORREÇÃO: Adiciona indicador de loading */}
              {loadingDados2 ? '...' : dados2?.temperatura}° C
            </span>
          </div>
          <p className="card-status">Ideal para soja</p>
        </div>

        {/* Card Umidade */}
        <div className="card">
          <p className="card-title">Umidade</p>
          <div className="card-main">
            <i className="fas fa-droplet"></i>
            <span className="card-main-value">
              {/* CORREÇÃO: Adiciona indicador de loading */}
              {loadingDados4 ? '...' : dados4?.umidade} %
            </span>
          </div>
          <p className="card-status">Nível bom</p>
        </div>
        
        {/* Card PH */}
        <div className="card">
          <p className="card-title">PH</p>
          <div className="card-main">
            <i className="fas fa-vials"></i>
            <span className="card-main-value">
              {/* CORREÇÃO: Adiciona indicador de loading */}
              {loadingDados3 ? '...' : dados3?.ph}
            </span>
          </div>
          <p className="card-status">Normal</p>
        </div>

      </div>
    </>
  );
}