export default function StatusBadge({ status }) {
  const styles = {
    RASCUNHO: { backgroundColor: '#f1f3f5', color: '#495057', border: '1px solid #dee2e6' },
    TRANSMITIDA: { backgroundColor: '#d4edda', color: '#155724', border: '1px solid #c3e6cb' },
    CANCELADA: { backgroundColor: '#f8d7da', color: '#721c24', border: '1px solid #f5c6cb' },
    ONLINE: { backgroundColor: '#e7f5ff', color: '#004a8d', border: '1px solid #a5d8ff' }
  };

  const currentStyle = styles[status] || styles.RASCUNHO;

  return (
    <span style={{
      ...currentStyle,
      padding: '4px 12px',
      borderRadius: '4px',
      fontSize: '0.7rem',
      fontWeight: '700',
      textTransform: 'uppercase',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px'
    }}>
      <span style={{
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        backgroundColor: currentStyle.color
      }}></span>
      {status === 'TRANSMITIDA' ? 'ENVIADA' : status}
    </span>
  );
}