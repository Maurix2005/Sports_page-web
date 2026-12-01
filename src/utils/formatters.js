export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString('es-MX') : '-';

export const formatDateTime = (iso) =>
  iso
    ? new Date(iso).toLocaleString('es-MX', {
        dateStyle: 'short',
        timeStyle: 'short',
      })
    : '-';