/**
 * Datos legales del titular del sitio (LSSI / RGPD).
 */
export const legal = {
  lastUpdated: 'diciembre 2026',

  /** Identificación del responsable (LSSI / RGPD) */
  /** Titular persona física (profesional autónoma) */
  holder: 'Adriana Pérez Salmerón',
  nif: '05718916N',
  /** Domicilio profesional (LSSI art. 10) */
  address: 'Ctra. de Toledo, 26 (Hotel Cumbria)',
  postalCode: '13005',
  city: 'Ciudad Real',
  province: 'Ciudad Real',
  country: 'España',
  activity: 'Servicios de marketing digital, consultoría y diseño',

  /** Datos registrales (LSSI art. 10): no aplica a persona física no inscrita */
  registryInfo: '',

  /** Jurisdicción para litigios */
  jurisdiction: 'Ciudad Real',

  /** Alojamiento web */
  hosting: {
    name: 'Hostinger International Ltd.',
    url: 'https://www.hostinger.es',
    privacyUrl: 'https://www.hostinger.com/legal/privacy-policy',
  },

  /** Formulario de contacto (Web3Forms u otro) */
  formProvider: {
    name: 'Web3Forms',
    url: 'https://web3forms.com',
    privacyUrl: 'https://web3forms.com/privacy',
  },
} as const;
