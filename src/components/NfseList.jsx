import StatusBadge from './StatusBadge';

export default function NfseList({ notas, aoClicarOpcoes }) {
  if (!notas || notas.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem 1rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
        <p>Nenhuma nota fiscal emitida até o momento.</p>
        <p style={{ fontSize: '0.85rem' }}>Os registros aparecerão aqui assim que você salvar um rascunho.</p>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fcfcfc' }}>
        <h3 style={{ margin: 0 }}>📋 Notas Emitidas</h3>
        <span style={{
          background: 'var(--primary)',
          color: 'white',
          padding: '2px 10px',
          borderRadius: '12px',
          fontSize: '0.75rem',
          fontWeight: '600'
        }}>
          {notas.length} {notas.length === 1 ? 'REGISTRO' : 'REGISTROS'}
        </span>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
          <thead>
            <tr style={{ background: '#f8fafb', borderBottom: '2px solid var(--border-color)' }}>
              <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>ID / Ref</th>
              <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Tomador do Serviço</th>
              <th style={{ padding: '1rem', textAlign: 'right', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Valor Bruto</th>
              <th style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Situação</th>
              <th style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {notas.map(nota => (
              <tr key={nota.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s' }} className="table-row-hover">
                <td style={{ padding: '1rem', fontWeight: '600', color: 'var(--primary-dark)' }}>
                  #{nota.id}
                </td>
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{nota.tomadorRazaoSocial}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{nota.tomadorCpfCnpj}</div>
                </td>
                <td style={{ padding: '1rem', textAlign: 'right', fontWeight: '600', color: '#2c3e50' }}>
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(nota.valorServico)}
                </td>
                <td style={{ padding: '1rem', textAlign: 'center' }}>
                  <StatusBadge status={nota.status} />
                </td>
                <td style={{ padding: '1rem', textAlign: 'center' }}>
                  <button className="btn-secondary" onClick={() => aoClicarOpcoes(nota)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                    ⚙️ Opções
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .table-row-hover:hover {
          background-color: #f0f7ff;
        }
      `}</style>
    </div>
  );
}