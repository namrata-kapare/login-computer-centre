import iconDomicileCertificate from '../assets/service-icons/domicile-certificate.png';
import iconUdyogRegistration from '../assets/service-icons/udyog-registration.png';
import iconShopAct from '../assets/service-icons/shop-act-parvana.png';
import iconFssai from '../assets/service-icons/fssai.png';
import iconMaharashtraShasanRajpatra from '../assets/service-icons/maharashtra-shasan-rajpatra copy.png';
import iconLagnaBiodata from '../assets/service-icons/lagna-biodata copy 2.png';
import iconAadhaarPanLink from '../assets/service-icons/aadhaar-pan-link.png';
import iconPassportSizePhoto from '../assets/service-icons/passport-size-photo.png';
import iconPancard from '../assets/service-icons/pancard.png';
import iconDigital712 from '../assets/service-icons/digital-712 copy 2.png';
import icon8aUtara from '../assets/service-icons/8a-utara copy.png';
import iconFerfar from '../assets/service-icons/ferfar.png';
import iconJaatPadtalaniPramanpatra from '../assets/service-icons/jaat-padtalani-pramanpatra copy.png';
import iconXerox from '../assets/service-icons/xerox.png';
import iconColorPrint from '../assets/service-icons/color-print.png';
import iconDocumentScan from '../assets/service-icons/document-scan.png';
import iconLamination from '../assets/service-icons/lamination.png';
import iconPikVima from '../assets/service-icons/pik-vima.png';
import iconVarasNond from '../assets/service-icons/varas-nond.png';
import iconCitySurvey from '../assets/service-icons/city-survey.png';
import iconShetkariOlakhpatra from '../assets/service-icons/shetkari-olakhpatra copy.png';
import iconSocietyEkarar from '../assets/service-icons/society-ekarar.png';
import icon712BojaKami from '../assets/service-icons/712-boja-kami.png';
import iconPassportOnlineRegistration from '../assets/service-icons/passport-online-registration.png';
import icon712VarilBojaNondavane from '../assets/service-icons/712-varil-boja-nondavane.png';
import iconTahsildarUtpannaDakhala from '../assets/service-icons/tahsildar-utpanna-dakhala.png';
import iconNewBankAccount from '../assets/service-icons/new-bank-account.png';
import iconMatdarNondani from '../assets/service-icons/matdar-nondani.png';
import iconBiyaneAnudanYojana from '../assets/service-icons/biyane-anudan-yojana.png';
import iconHsc17 from '../assets/service-icons/hsc-17-no.png';

export const serviceIconsMap = {
  // Approved Service ID Mappings (30 Services)
  1: iconDomicileCertificate,
  2: iconUdyogRegistration,
  3: iconShopAct,
  4: iconFssai,
  5: iconMaharashtraShasanRajpatra,
  6: iconLagnaBiodata,
  7: iconAadhaarPanLink,
  8: iconPassportSizePhoto,
  9: iconPancard,
  10: iconDigital712,
  11: icon8aUtara,
  12: iconFerfar,
  13: iconJaatPadtalaniPramanpatra,
  14: iconXerox,
  15: iconColorPrint,
  17: iconDocumentScan,
  18: iconLamination,
  19: iconPikVima,
  20: iconVarasNond,
  21: iconCitySurvey,
  22: iconShetkariOlakhpatra,
  23: iconSocietyEkarar,
  24: icon712BojaKami,
  25: iconPassportOnlineRegistration,
  26: icon712VarilBojaNondavane,
  27: iconTahsildarUtpannaDakhala,
  28: iconNewBankAccount,
  29: iconMatdarNondani,
  30: iconBiyaneAnudanYojana,
  101: iconHsc17,

  // Canonical Key Mappings (matching src/data/services.js)
  'domicile-certificate': iconDomicileCertificate,
  'udyog-registration': iconUdyogRegistration,
  'shop-act-parvana': iconShopAct,
  'fssai': iconFssai,
  'maharashtra-shasan-rajpatra': iconMaharashtraShasanRajpatra,
  'lagna-biodata': iconLagnaBiodata,
  'aadhaar-pan-link': iconAadhaarPanLink,
  'passport-size-photo': iconPassportSizePhoto,
  'pancard': iconPancard,
  'digital-712': iconDigital712,
  '8a-utara': icon8aUtara,
  'ferfar': iconFerfar,
  'jaat-padtalani-pramanpatra': iconJaatPadtalaniPramanpatra,
  'xerox': iconXerox,
  'color-print': iconColorPrint,
  'document-scan': iconDocumentScan,
  'lamination': iconLamination,
  'pik-vima': iconPikVima,
  'varas-nond': iconVarasNond,
  'city-survey': iconCitySurvey,
  'shetkari-olakhpatra': iconShetkariOlakhpatra,
  'society-ekarar': iconSocietyEkarar,
  '712-boja-kami': icon712BojaKami,
  'passport-online-registration': iconPassportOnlineRegistration,
  '712-varil-boja-nondavane': icon712VarilBojaNondavane,
  'tahsildar-utpanna-dakhala': iconTahsildarUtpannaDakhala,
  'new-bank-account': iconNewBankAccount,
  'matdar-nondani': iconMatdarNondani,
  'biyane-anudan-yojana': iconBiyaneAnudanYojana,
  'hsc-17-no': iconHsc17,
};

/**
 * Checks whether a value is a safe, standalone uploaded/external image URL
 * (rejecting fragile local/dev paths like /src/assets/... or stale /assets/... paths).
 */
export function isDirectImageUrl(value) {
  return (
    typeof value === 'string' &&
    (value.startsWith('data:image/') ||
      value.startsWith('http://') ||
      value.startsWith('https://'))
  );
}

/**
 * Returns the single approved custom PNG icon source for a given service,
 * or null if it should fall back to a Lucide icon.
 */
export function getServiceCustomIcon(service) {
  if (!service) return null;

  // 1. Canonical lookup for all built-in services by ID
  if (service.id != null && Object.prototype.hasOwnProperty.call(serviceIconsMap, service.id)) {
    return serviceIconsMap[service.id];
  }

  // 2. Uploaded/external custom icon on admin-created services
  if (isDirectImageUrl(service.customIcon)) {
    return service.customIcon;
  }

  if (isDirectImageUrl(service.icon)) {
    return service.icon;
  }

  // 3. Canonical key lookup
  if (typeof service.icon === 'string' && Object.prototype.hasOwnProperty.call(serviceIconsMap, service.icon)) {
    return serviceIconsMap[service.icon];
  }

  return null;
}
