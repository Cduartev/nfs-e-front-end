import { useState, useEffect } from 'react';
import api from './services/api';
import NfseForm from './components/NfseForm';
import NfseList from './components/NfseList';
import ActionModal from './components/ActionModal';
import StatusBadge from './components/StatusBadge';
import './App.css';

import belemLogo from './assets/belem-logo.png';

function App() {
  const [notas, setNotas] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedNfse, setSelectedNfse] = useState(null);

  useEffect(() => {
    carregarNotas();
  }, []);

  async function carregarNotas() {
    try {
      const response = await api.get('');
      const listaOrdenada = response.data.sort((a, b) => b.id - a.id);
      setNotas(listaOrdenada);
    } catch (error) {
      console.error("Erro ao carregar notas:", error);
    }
  }


  async function downloadXml(id) {
    try {
      const response = await api.get(`${id}/xml`);
      const blob = new Blob([response.data], { type: 'application/xml' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `nfse-${id}.xml`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Erro ao baixar XML:", error);
      alert("Erro ao gerar o arquivo XML para download.");
    }
  }

  async function handleEnviar(id) {
    try {
      await api.post(`${id}/transmitir`);
      alert('✅ Nota Enviada com Sucesso!\nO download do XML iniciará automaticamente.');
      downloadXml(id);
      setModalOpen(false);
      carregarNotas();
    } catch (error) {
      const msg = error.response?.data?.message || 'Erro desconhecido';
      alert(`Erro ao transmitir: ${msg}`);
    }
  }

  async function handleCancelar(id, motivo) {
    try {
      await api.post(`${id}/cancelar`, { motivo });
      alert('✅ Nota Cancelada com Sucesso!');
      setModalOpen(false);
      carregarNotas(); // Atualiza a tabela
    } catch (error) {
      const msg = error.response?.data?.message || 'Erro desconhecido';
      alert(`Erro ao cancelar: ${msg}`);
    }
  }

  function openOptions(nfse) {
    setSelectedNfse(nfse);
    setModalOpen(true);
  }

  return (
    <div className="container">
      <header>
        <div className="header-brand">
          <img src={belemLogo} alt="Logo Belém" className="header-logo" />
          <div className="header-info">
            <h1>NFS-e Belém</h1>
            <p>Sistema de Emissão de Nota Fiscal de Serviço Eletrônica</p>
          </div>
        </div>
        <div className="header-actions">
          <StatusBadge status="ONLINE" />
        </div>
      </header>

      <main>
        <NfseForm aoSalvar={carregarNotas} />

        <NfseList
          notas={notas}
          aoClicarOpcoes={openOptions}
        />
      </main>

      <footer>
        <p>&copy; {new Date().getFullYear()} Prefeitura Municipal de Belém - Secretaria de Finanças</p>
        <p>Desenvolvido para integração Java Spring Boot + React</p>
      </footer>

      <ActionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        nfse={selectedNfse}
        onSend={handleEnviar}
        onDownload={downloadXml}
        onCancel={handleCancelar}
      />
    </div>
  );
}

export default App;