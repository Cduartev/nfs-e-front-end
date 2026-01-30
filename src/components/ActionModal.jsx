import { useState } from 'react';
import StatusBadge from './StatusBadge';

export default function ActionModal({ isOpen, onClose, nfse, onSend, onDownload, onCancel }) {
  const [step, setStep] = useState('CHOICE'); // CHOICE | REASON
  const [motivo, setMotivo] = useState('');

  if (!isOpen || !nfse) return null;

  const handleClose = () => {
    setStep('CHOICE');
    setMotivo('');
    onClose();
  };

  const handleConfirmCancel = () => {
    if (!motivo.trim()) {
      alert('Por favor, informe um motivo.');
      return;
    }
    onCancel(nfse.id, motivo);
    setStep('CHOICE');
    setMotivo('');
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="card" style={{
        maxWidth: '500px',
        width: '90%',
        padding: '0',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-lg)'
      }} onClick={e => e.stopPropagation()}>

        <div style={{
          padding: '1.25rem 1.5rem',
          background: 'var(--primary)',
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h3 style={{ margin: 0, color: 'white', fontSize: '1.1rem' }}>Gerenciar Nota Fiscal #{nfse.id}</h3>
          <button style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', padding: 0, cursor: 'pointer' }} onClick={handleClose}>&times;</button>
        </div>

        <div style={{ padding: '1.5rem' }}>
          <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Situação Atual:</span>
            <StatusBadge status={nfse.status} />
          </div>

          {step === 'CHOICE' && (
            <div className="modal-body">
              {nfse.status === 'RASCUNHO' && (
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <p style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>Esta nota está em rascunho. Deseja realizar o envio para a Prefeitura de Belém?</p>
                  <button className="btn-primary" onClick={() => onSend(nfse.id)} style={{ width: '100%', padding: '0.8rem' }}>
                    📤 Enviar NFS-e Agora
                  </button>
                </div>
              )}

              {nfse.status === 'TRANSMITIDA' && (
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <p style={{ marginBottom: '1rem', fontSize: '0.95rem' }}>A nota já foi enviada com sucesso.</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button className="btn-primary" onClick={() => onDownload(nfse.id)} style={{ width: '100%', padding: '0.8rem', background: '#28a745' }}>
                      💾 Baixar XML da Nota
                    </button>

                    <button className="btn-danger" onClick={() => setStep('REASON')} style={{ width: '100%', padding: '0.8rem', opacity: 0.8 }}>
                      🚫 Iniciar Cancelamento
                    </button>
                  </div>
                </div>
              )}

              {nfse.status === 'CANCELADA' && (
                <div style={{ textAlign: 'center', padding: '1.5rem', background: '#fff5f5', borderRadius: 'var(--radius)', border: '1px solid #fed7d7' }}>
                  <p style={{ color: 'var(--danger)', fontWeight: '600', marginBottom: '0.5rem' }}>Esta nota fiscal foi cancelada.</p>
                  <p style={{ fontSize: '0.85rem', color: '#742a2a' }}><strong>Motivo:</strong> {nfse.motivoCancelamento || 'Não informado'}</p>

                  <button className="btn-secondary" onClick={() => onDownload(nfse.id)} style={{ marginTop: '1rem', width: '100%' }}>
                    💾 Baixar XML (Original)
                  </button>
                </div>
              )}
            </div>
          )}

          {step === 'REASON' && (
            <div>
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label>Motivo do Cancelamento</label>
                <textarea
                  rows="4"
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                  placeholder="Informe detalhadamente o motivo do cancelamento conforme exigido pela SEFIN..."
                  autoFocus
                  style={{ background: 'white' }}
                />
                <small style={{ color: 'var(--text-muted)', marginTop: '0.5rem', display: 'block' }}>Este campo é obrigatório.</small>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn-secondary" onClick={() => setStep('CHOICE')} style={{ flex: 1 }}>Voltar</button>
                <button className="btn-danger" onClick={handleConfirmCancel} style={{ flex: 2 }}>Confirmar Cancelamento</button>
              </div>
            </div>
          )}
        </div>

        <div style={{ padding: '1rem 1.5rem', background: '#f8f9fa', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn-secondary" onClick={handleClose}>Fechar Painel</button>
        </div>
      </div>
    </div>
  );
}
