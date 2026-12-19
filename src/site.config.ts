/**
 * Alle klantgegevens op één plek.
 * Per klant: dit bestand invullen + src/styles/tokens.css aanpassen.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://stal-metaalprojecten.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://stal-metaalprojecten.nick-c6f.workers.dev',
  /** false zolang de site niet live staat: de automatische klikronde test dan previewUrl. Bij het live zetten weghalen. */
  live: false,
  name: 'Stål Metaalprojecten',
  /** Korte zin in de bovenste balk van de header */
  tagline: 'Reken op ons voor al uw metaalwerken, zowel interieur als exterieur.',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description:
    'Welkom bij Stål Metaalprojecten! Bij ons kan je terecht voor alle interieurprojecten, van stalen deuren tot trapleuningen, en veel meer!',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  contact: {
    email: 'info@stal-metaalprojecten.be',
    phone: '+32 499 11 54 68',
    /** Laat leeg wat niet van toepassing is */
    address: {
      street: 'Kalmthoutsesteenweg 164',
      postalCode: '2950',
      city: 'Kapellen',
      country: 'BE',
    },
    vat: '', // BE0123.456.789
  },

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Interieur', href: '/interieur/' },
    { label: 'Exterieur', href: '/exterieur/' },
    { label: 'Projecten', href: '/projecten/' },
    { label: 'Contact', href: '/contact/' },
  ],

  /** Knop rechts in de header (optioneel, zet op null om te verbergen) */
  headerCta: { label: 'Contact', href: '/contact/' } as { label: string; href: string } | null,

  socials: {
    facebook: '',
    instagram: 'https://www.instagram.com/stal_metaalprojecten',
    linkedin: '',
  },

  /** Contactformulier */
  form: {
    /** Waar de aanvragen naartoe gaan */
    to: 'info@stal-metaalprojecten.be',
    /**
     * Hoe de mail verstuurd wordt:
     * - 'smtp':  via de eigen mailbox van de klant (bv. MXroute). Wachtwoord = Secret SMTP_PASSWORD.
     * - 'brevo': via Brevo. API-sleutel = Secret BREVO_API_KEY.
     */
    provider: 'smtp' as 'smtp' | 'brevo',
    /**
     * Afzender. Bij smtp: het adres van de mailbox zelf (anders faalt SPF/DKIM).
     * Bij brevo: een geverifieerde afzender in Brevo.
     */
    from: { email: 'info@stal-metaalprojecten.be', name: 'Stål Metaalprojecten' },
    smtp: {
      /** Bij MXroute: de servernaam uit het MXroute-panel (bv. xxx.mxrouting.net) */
      host: 'mail.billiebranding.be',
      /** 465 = TLS (aanbevolen), 587 = STARTTLS */
      port: 465,
      username: 'info@stal-metaalprojecten.be',
      /** Naam van de mailprovider voor de privacyverklaring (bv. 'MXroute') */
      providerName: 'MXroute',
    },
    /**
     * Turnstile site key (publiek). Dit is de testsleutel van Cloudflare,
     * die altijd slaagt: vervangen door de echte sleutel per site.
     */
    turnstileSiteKey: '0x4AAAAAAG35DeIk1FBRezWc',
  },

  /**
   * Bezoekersstatistieken gebeuren standaard via Cloudflare Web Analytics (zonder cookies,
   * automatisch ingevoegd door Cloudflare, aan te zetten per zone in het dashboard).
   * Google Analytics 4 en de Meta-pixel alleen als de klant het echt nodig heeft.
   * Allebei leeg = geen trackers en geen cookiebanner (standaard).
   * Eén ingevuld = cookiebanner verschijnt, het script laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
    /** Meta-pixel-id. Ook de CSP in public/_headers aanvullen (zie CookieBanner.astro). */
    metaPixelId: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-19',
    /** Hoe lang berichten via het formulier bewaard worden. Afstemmen met de klant. */
    retention: 'zolang nodig is om je vraag te behandelen en eventuele opvolging te verzorgen',
    /** Ingesloten inhoud via <Embed> (laadt pas na een klik): 'youtube' en/of 'maps' */
    embeds: [] as ('youtube' | 'maps')[],
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool of een andere <Embed type="iframe">) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
