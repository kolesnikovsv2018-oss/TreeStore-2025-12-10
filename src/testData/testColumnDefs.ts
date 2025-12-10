export const testColumnDefs = [
  { field: 'index', headerName: '№ п\\п', width: 100, pinned: 'left' as const },
  { field: 'label', headerName: 'Наименование', flex: 1 },
];

export const autoGroupColumnDef = {
  headerName: 'Категория',
  width: 200,
  pinned: 'left' as const,
  lockPosition: 'right' as const,
  cellRendererParams: {
    suppressCount: true,
    innerRenderer: (params: any) => {
      return params.data?.category || '';
    },
  },
};
