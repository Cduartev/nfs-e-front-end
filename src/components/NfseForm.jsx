import { useState } from 'react';
import api from '../services/api';

export default function NfseForm({ aoSalvar }) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    prestadorCnpj: '05058428000108', // Default Belém Mock
    prestadorInscricaoMunicipal: '999999',
    serieRps: 'UNICA',
    tipoRps: 1, // 1 - RPS
    tomadorCpfCnpj: '',
    tomadorRazaoSocial: '',
    tomadorEmail: '',
    tomadorTelefone: '',
    tomadorCep: '',
    tomadorEndereco: '',
    tomadorNumero: '',
    tomadorBairro: '',
    tomadorComplemento: '',
    tomadorUf: 'PA',
    tomadorCidade: '1501402', // Belém
    valorServico: '',
    discriminacao: '',
    itemListaServico: '1.07',
    codigoMunicipioServico: '1501402'
  });

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('', form);
      setForm({
        ...form,
        tomadorCpfCnpj: '',
        tomadorRazaoSocial: '',
        tomadorEmail: '',
        tomadorTelefone: '',
        tomadorCep: '',
        tomadorEndereco: '',
        tomadorNumero: '',
        tomadorBairro: '',
        tomadorComplemento: '',
        valorServico: '',
        discriminacao: ''
      });
      aoSalvar();
    } catch (error) {
      const msg = error.response?.data?.message || 'Erro ao salvar nota.';
      alert(`Erro: ${msg}`);
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card" style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--primary)', marginBottom: '0.5rem' }}>Emissão de NFS-e (ABRASF)</h2>
        <p style={{ color: 'var(--text-muted)' }}>Preencha todos os campos para gerar o XML de transmissão.</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

        {/* Seção 0: Dados do Emissor (Prestador) */}
        <section>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--text-default)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: 'var(--primary-light)', color: 'white', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>!</span>
            Dados do Emissor (Sua Empresa)
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="form-group">
              <label>CNPJ do Prestador <span style={{ color: 'red' }}>*</span></label>
              <input
                type="text"
                value={form.prestadorCnpj}
                onChange={(e) => setForm({ ...form, prestadorCnpj: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Inscrição Municipal <span style={{ color: 'red' }}>*</span></label>
              <input
                type="text"
                value={form.prestadorInscricaoMunicipal}
                onChange={(e) => setForm({ ...form, prestadorInscricaoMunicipal: e.target.value })}
                required
              />
            </div>
          </div>
        </section>

        {/* Seção 1: Identificação do Tomador */}
        <section>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--text-default)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: 'var(--primary-light)', color: 'white', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>1</span>
            Identificação do Tomador (Cliente)
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>
            <div className="form-group">
              <label>CPF/CNPJ <span style={{ color: 'red' }}>*</span></label>
              <input
                type="text"
                maxLength="18"
                value={form.tomadorCpfCnpj}
                onChange={(e) => setForm({ ...form, tomadorCpfCnpj: e.target.value })}
                placeholder="000.000.000-00"
                required
              />
            </div>
            <div className="form-group">
              <label>Razão Social / Nome <span style={{ color: 'red' }}>*</span></label>
              <input
                type="text"
                value={form.tomadorRazaoSocial}
                onChange={(e) => setForm({ ...form, tomadorRazaoSocial: e.target.value })}
                placeholder="Nome completo ou Razão Social"
                required
              />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1rem' }}>
            <div className="form-group">
              <label>E-mail</label>
              <input
                type="email"
                value={form.tomadorEmail}
                onChange={(e) => setForm({ ...form, tomadorEmail: e.target.value })}
                placeholder="exemplo@email.com"
              />
            </div>
            <div className="form-group">
              <label>Telefone</label>
              <input
                type="text"
                value={form.tomadorTelefone}
                onChange={(e) => setForm({ ...form, tomadorTelefone: e.target.value })}
                placeholder="(00) 00000-0000"
              />
            </div>
          </div>
        </section>

        {/* Seção 2: Endereço do Tomador */}
        <section>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--text-default)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: 'var(--primary-light)', color: 'white', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>2</span>
            Endereço do Tomador
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr 120px', gap: '1.5rem' }}>
            <div className="form-group">
              <label>CEP</label>
              <input
                type="text"
                value={form.tomadorCep}
                onChange={(e) => setForm({ ...form, tomadorCep: e.target.value })}
                placeholder="00000-000"
              />
            </div>
            <div className="form-group">
              <label>Rua/Av/Logradouro</label>
              <input
                type="text"
                value={form.tomadorEndereco}
                onChange={(e) => setForm({ ...form, tomadorEndereco: e.target.value })}
                placeholder="Logradouro"
              />
            </div>
            <div className="form-group">
              <label>Número</label>
              <input
                type="text"
                value={form.tomadorNumero}
                onChange={(e) => setForm({ ...form, tomadorNumero: e.target.value })}
                placeholder="Nº"
              />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginTop: '1rem' }}>
            <div className="form-group">
              <label>Bairro</label>
              <input
                type="text"
                value={form.tomadorBairro}
                onChange={(e) => setForm({ ...form, tomadorBairro: e.target.value })}
                placeholder="Bairro"
              />
            </div>
            <div className="form-group">
              <label>Cidade (Cód. IBGE) <span style={{ color: 'red' }}>*</span></label>
              <input
                type="text"
                value={form.tomadorCidade}
                onChange={(e) => setForm({ ...form, tomadorCidade: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>UF <span style={{ color: 'red' }}>*</span></label>
              <input
                type="text"
                maxLength="2"
                value={form.tomadorUf}
                onChange={(e) => setForm({ ...form, tomadorUf: e.target.value.toUpperCase() })}
                required
              />
            </div>
          </div>
        </section>

        {/* Seção 3: Dados do Serviço */}
        <section>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--text-default)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: 'var(--primary-light)', color: 'white', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>3</span>
            Detalhes do Serviço e RPS
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }}>
            <div className="form-group">
              <label>Item Lista Serviço (LC 116) <span style={{ color: 'red' }}>*</span></label>
              <input
                type="text"
                value={form.itemListaServico}
                onChange={(e) => setForm({ ...form, itemListaServico: e.target.value })}
                placeholder="Ex: 1.07"
                required
              />
            </div>
            <div className="form-group">
              <label>Cód. Município Serviço <span style={{ color: 'red' }}>*</span></label>
              <input
                type="text"
                value={form.codigoMunicipioServico}
                onChange={(e) => setForm({ ...form, codigoMunicipioServico: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Série RPS <span style={{ color: 'red' }}>*</span></label>
              <input
                type="text"
                value={form.serieRps}
                onChange={(e) => setForm({ ...form, serieRps: e.target.value.toUpperCase() })}
                required
              />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: '1.5rem' }}>
            <div className="form-group">
              <label>Discriminação dos Serviços <span style={{ color: 'red' }}>*</span></label>
              <textarea
                rows="4"
                value={form.discriminacao}
                onChange={(e) => setForm({ ...form, discriminacao: e.target.value })}
                placeholder="Descreva detalhadamente os serviços prestados..."
                required
                style={{ resize: 'vertical' }}
              />
            </div>
            <div className="form-group">
              <label>Valor Total (R$) <span style={{ color: 'red' }}>*</span></label>
              <div className="input-with-icon left">
                <span className="icon">R$</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.valorServico}
                  onChange={(e) => setForm({ ...form, valorServico: e.target.value })}
                  placeholder="0,00"
                  required
                  style={{ textAlign: 'right', fontWeight: '600' }}
                />
              </div>
            </div>
          </div>
        </section>

        <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <button type="submit" className="btn-primary" disabled={loading} style={{ padding: '0.8rem 2rem' }}>
            {loading ? 'Processando...' : 'Salvar Rascunho de NFS-e'}
          </button>
        </div>
      </form>
    </div>
  );
}
