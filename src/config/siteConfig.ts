/**
 * Central Website Configuration — The Reform Alliance
 *
 * All official contacts, social media links, and donation display options
 * are managed directly inside this file without external APIs or environment variables.
 */

export interface SocialChannelConfig {
  id: 'x' | 'instagram' | 'facebook' | 'whatsappChannel';
  platform: string;
  handleOrName: string;
  url: string;
}

export const SITE_CONFIG = {
  organisationName: 'The Reform Alliance',
  slogan: 'Together, we reform. Together, we rise.',
  mainHeadline: 'Reform Begins With Us.',
  domain: 'https://thereformalliance.org',

  emails: {
    general: 'info@thereformalliance.org',
    membership: 'membership@thereformalliance.org',
    press: 'press@thereformalliance.org',
  },

  phone: {
    displayNumber: '+234 805 365 9377',
    telUrl: 'tel:+2348053659377',
  },

  whatsapp: {
    displayNumber: '+234 805 365 9377',
    rawNumber: '2348053659377',
    url: 'https://wa.me/2348053659377',
  },

  address: {
    display: 'National Secretariat, Nigeria',
    fullAddressPlaceholder:
      'Abuja / Lagos Coordinating Secretariat — Nigeria',
  },

  /**
   * Optional direct external form URL (editable directly in this file if needed).
   */
  membershipFormUrl: '',

  donation: {
    currency: 'NGN',
    currencySymbol: '₦',
    presetAmounts: [2000, 5000, 10000, 25000, 50000, 100000],
    minimumAmount: 500,
  },

  socialChannels: [
    {
      id: 'x',
      platform: 'X (Twitter)',
      handleOrName: '@ReformAllianceNG',
      url: 'https://x.com/ReformAllianceNG',
    },
    {
      id: 'instagram',
      platform: 'Instagram',
      handleOrName: '@thereformalliance',
      url: 'https://www.instagram.com/thereformalliance',
    },
    {
      id: 'facebook',
      platform: 'Facebook',
      handleOrName: 'The Reform Alliance',
      url: 'https://www.facebook.com/TheReformAlliance',
    },
    {
      id: 'whatsappChannel',
      platform: 'WhatsApp',
      handleOrName: '+234 805 365 9377',
      url: 'https://wa.me/2348053659377',
    },
  ] satisfies SocialChannelConfig[],
} as const;
