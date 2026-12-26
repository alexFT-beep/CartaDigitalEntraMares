export interface SocialLinksConfig {
  instagram: string;
  tiktok: string;
  facebook: string;
}

export interface BrandConfig {
  name: string;
  subtitle: string;
  panelTitle: string;
  logoUrl: string;
  palette: {
    petrol: string;
    petrolDeep: string;
    petrolSurface: string;
    marine: string;
    sky: string;
    gold: string;
    white: string;
  };
  socialLinks: SocialLinksConfig;
  address: string;
  schedule: string;
}

/**
 * Datos públicos de marca heredados de la rama feature/carta-digital.
 * No contiene credenciales ni arreglos de la base de datos.
 */
export const ENTRE_MARES_BRAND: BrandConfig = {
  name: "ENTRE MARES",
  subtitle: "Cevichería & Sushi Bar",
  panelTitle: "Panel Administrativo",
  logoUrl:
    "https://wdirdbryxwtbnprbrkvh.supabase.co/storage/v1/object/public/cartaEntreMares/logoEntremares.jpeg",
  palette: {
    petrol: "#022E3D",
    petrolDeep: "#01212c",
    petrolSurface: "#043b4e",
    marine: "#1264AF",
    sky: "#239FDE",
    gold: "#F3AD3D",
    white: "#FFFFFF"
  },
  socialLinks: {
    instagram: "https://www.instagram.com/entremarescevicheriasushibar/",
    tiktok: "https://www.tiktok.com/@entremarescevicheriaperu?lang=es",
    facebook: "https://www.facebook.com/entremaresperu"
  },
  address: "",
  schedule: ""
};
