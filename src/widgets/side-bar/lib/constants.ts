export const options = [
  {
    label: 'Dashboard',
    icon: 'pi pi-fw pi-file',
    items: [
      {
        label: 'Analitycs',
        icon: 'pi pi-fw pi-plus',
        to: '/analitycs',
      },
      {
        label: 'CRM',
        icon: 'pi pi-fw pi-trash',
        to: '/crm',
      },
      {
        label: 'eCommerce',
        icon: 'pi pi-fw pi-external-link',
        to: '/commerce',
      },
    ],
  },
  {
    label: 'Layout',
    icon: 'pi pi-fw pi-file',
    items: [
      {
        label: 'Analitycs',
        icon: 'pi pi-fw pi-plus',
        to: '/',
      },
    ],
  },
  {
    label: 'Front Pages',
    icon: 'pi pi-fw pi-plus',
    to: '/pages',
  },
  {
    label: 'Page Layout',
    disabled: true,
    icon: 'pi pi-file',
  },
  {
    label: 'Options',
    icon: 'pi pi-cog',
    to: 'options',
  },
];

export const throughOptions = {
  headerAction: { style: { padding: '10px' } },
  headerSubmenuIcon: { style: { position: 'absolute', right: 20 } },
};
