/**
 * Centralized Image Assets Registry for High Quality Pvt. Ltd.
 * 
 * Local files take precedence. The entries marked as Wikimedia Commons are
 * representative Bhutan imagery used only until an owned photograph is supplied.
 */

export const ASSETS = {
  // Car Rental Division
  carental1: '/assets/carental1.jpg',
  carental2: '/assets/carental2.jpg',
  carental3: '/assets/carental3.jpg',

  // Thangka Gallery & Painting
  thangpainting1: '/assets/Showroom%20ps%E0%BC%8B1@3x.webp',
  thangpainting2: '/assets/26.jpeg',
  thangpainting3: '/assets/30.jpeg',

  // High Quality Travelers
  travelers1: '/assets/travelers1.jpg',
  travelers2: '/assets/travelers2.jpg',
  travelers3: '/assets/travelers3.jpg',

  // Commercial & Food & Enterprise & Lounge
  trading1: '/assets/trading.jpeg',
  food247_1: '/assets/restaurant.jpeg',
  enterprise1: '/assets/image.png',
  hitokara1: '/assets/hitokora.jpg',
  hitokara2: '/assets/karokae.webp',

  // Brochures & Downloads
  thangkaBrochure: '/assets/brochure/thangka%20brochure%202026.pdf',
  carRentalBrochure: '/assets/brochure/HQCR%20car%20fleets.pdf',
  travelersBrochure: '/assets/brochure/BLHT%20Brochure%20updated.pdf',

  // Leadership
  chairman_pema_tshering: '/assets/chairman_pema_tshering.png',
  ceo_pic: '/assets/ceo.png',

  // 20 Dzongkhags - Operational Regions
  region_thimphu: '/assets/thimphu_region.jpg',
  region_paro: '/assets/region_paro.jpg',
  region_punakha: '/assets/region_punakha.png',
  region_haa: 'https://upload.wikimedia.org/wikipedia/commons/7/71/Haa_Dzong.jpg',
  region_samtse: 'https://upload.wikimedia.org/wikipedia/commons/0/06/Samtse_Town.jpg',
  region_chukha: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Chukha_Dzong.jpg',
  region_dagana: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Dagana_Dzong.jpg',
  region_tsirang: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Damphu_Town.jpg',
  region_sarpang: 'https://upload.wikimedia.org/wikipedia/commons/6/64/Gelephu_Town.jpg',
  region_zhemgang: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Zhemgang_Dzong.jpg',
  region_trongsa: 'https://upload.wikimedia.org/wikipedia/commons/3/35/Trongsa_Dzong.jpg',
  region_bumthang: 'https://upload.wikimedia.org/wikipedia/commons/6/65/Lhodrak_Karchu_Monastery%2C_Bumthang_2021-10-24a.jpg',
  region_mongar: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Mongar_Town.jpg',
  region_trashigang: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Trashigang_Town.jpg',
  region_trashiyangtse: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Trashiyangtse_Dzong.jpg',
  region_lhuentse: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Lhuentse_Dzong.jpg',
  region_pemagatshel: 'https://upload.wikimedia.org/wikipedia/commons/b/b7/Pemagatshel_Town.jpg',
  region_samdrup_jongkhar: 'https://upload.wikimedia.org/wikipedia/commons/1/17/Samdrup_Jongkhar_Town.jpg',
  region_gasa: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Gasa_Dzong.jpg',
  region_gangtey: '/assets/gangtey_region.jpg',
} as const;

/** Attribution for the externally hosted, Creative Commons images above. */
export const EXTERNAL_IMAGE_CREDITS = [
  {
    label: 'Lhodrak Karchu Monastery, Bumthang — Wikimedia Commons',
    href: 'https://commons.wikimedia.org/wiki/File:Lhodrak_Karchu_Monastery,_Bumthang_2021-10-24a.jpg',
  },
] as const;

export default ASSETS;
