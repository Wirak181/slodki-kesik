/**
 * CENTRALNA KONFIGURACJA STRONY „SŁODKI KĘSIK”
 * Tutaj Emilia może w kilka sekund zmienić telefon, e-mail, smaki lub dodać nowe zdjęcia tortów.
 */

export const SITE_CONFIG = {
  brandName: 'Słodki Kęsik',
  artistName: 'Emilia Kęsik',
  tagline: 'Torty jak małe dzieła sztuki',
  subtitle: 'Autorska pracownia cukiernicza',
  locations: ['Krzepice', 'Kłobuck', 'Częstochowa'],
  locationsLabel: 'Krzepice • Kłobuck • Częstochowa i okolice',
  contact: {
    instagramHandle: '@slodki.kesik',
    instagramUrl: 'https://www.instagram.com/slodki.kesik/',
    email: 'kontakt@slodkikesik.pl', // ← Podmień na prawdziwy adres e-mail Emilii
    phoneDisplay: '+48 000 000 000', // ← Podmień na prawdziwy numer telefonu Emilii
    phoneHref: 'tel:+48000000000',
  },
};

export type CakeCategory = 'Wszystkie' | 'Vintage & Kokardy' | 'Kwiatowe & Subtelne' | 'Autorskie & 3D';

export interface CakeItem {
  id: string;
  title: string;
  category: Exclude<CakeCategory, 'Wszystkie'>;
  image: string;
  note: string;
  details: string[];
  aspect: 'tall' | 'portrait' | 'editorial';
  featured?: boolean;
}

export const CAKE_CATEGORIES: CakeCategory[] = [
  'Wszystkie',
  'Vintage & Kokardy',
  'Kwiatowe & Subtelne',
  'Autorskie & 3D',
];

export const CAKES: CakeItem[] = [
  {
    id: 'kakao-gipsowka',
    title: 'Kakao & Gipsówka',
    category: 'Kwiatowe & Subtelne',
    image: '/images/cakes/IMG_2013.jpg',
    note: 'Aksamitny krem w odcieniu mlecznego kakao, wianek z żywej gipsówki i goździków oraz rozsypane perełki.',
    details: ['Żywe kwiaty', 'Ręczny napis', 'Cukrowe perły'],
    aspect: 'tall',
    featured: true,
  },
  {
    id: 'coquette-noir',
    title: 'Coquette Noir & Cream',
    category: 'Vintage & Kokardy',
    image: '/images/cakes/IMG_1400.jpg',
    note: 'Klasyczny styl Lambeth z koronkowymi falbankami, czarnymi satynowymi kokardami i wysokimi świeczkami.',
    details: ['Styl Lambeth', 'Satynowe kokardy', 'Srebrne świece'],
    aspect: 'portrait',
    featured: true,
  },
  {
    id: 'velvet-berry',
    title: '30 Years of Love',
    category: 'Vintage & Kokardy',
    image: '/images/cakes/IMG_8920.jpg',
    note: 'Głęboki, winny burgund, bogate rantowanie i karmazynowe wstążki — elegancki tort rocznicowy.',
    details: ['Głęboki burgund', 'Styl vintage', 'Satynowe wstążki'],
    aspect: 'editorial',
    featured: true,
  },
  {
    id: 'malinowa-elegancja',
    title: 'Malinowa Elegancja',
    category: 'Vintage & Kokardy',
    image: '/images/cakes/IMG_2656.jpg',
    note: 'Śmietankowa prostota przełamana koroną ze świeżych malin i srebrzystymi kokardami.',
    details: ['Świeże maliny', 'Srebrne kokardy', 'Klasyczny rant'],
    aspect: 'portrait',
  },
  {
    id: 'rozowy-lambeth',
    title: 'Różowy Lambeth & Kokardy',
    category: 'Vintage & Kokardy',
    image: '/images/cakes/IMG_1151.jpg',
    note: 'Prostokątny tort w pastelowym różu z kaskadą wstążek, perłowymi zawieszkami i ręcznie lepioną figurką.',
    details: ['Forma prostokątna', 'Różowe wstążki', 'Złote świece'],
    aspect: 'tall',
  },
  {
    id: 'blekitna-fala',
    title: 'Błękitna Fala',
    category: 'Kwiatowe & Subtelne',
    image: '/images/cakes/IMG_1251.jpg',
    note: 'Rzeźbiona kremowa wstęga w kolorze pastelowego błękitu, drobne kwiatuszki i falowane złote świece.',
    details: ['Rzeźbiona wstęga', 'Złote akcenty', 'Krem maślany'],
    aspect: 'portrait',
  },
  {
    id: 'kwiatowy-prostokat',
    title: 'Kwiatowy Prostokąt',
    category: 'Kwiatowe & Subtelne',
    image: '/images/cakes/IMG_6954.jpg',
    note: 'Nowoczesna, wydłużona bryła ozdobiona świeżymi goździkami, fioletem i falowanymi złotymi świeczkami.',
    details: ['Świeże kwiaty', 'Nowoczesna bryła', 'Złoty topper'],
    aspect: 'editorial',
  },
  {
    id: 'domek-swiateczny',
    title: 'Zimowy Domek 3D',
    category: 'Autorskie & 3D',
    image: '/images/cakes/IMG_1944.jpg',
    note: 'Bajkowy tort rzeźbiony w kształcie piernikowego domku z kremowym dachem, śniegiem i figurką bałwanka.',
    details: ['Konstrukcja 3D', 'Ręczne detale', 'Edycja zimowa'],
    aspect: 'tall',
  },
  {
    id: 'humorystyczny-26',
    title: 'Czas Płacić Podatki',
    category: 'Autorskie & 3D',
    image: '/images/cakes/IMG_8856.jpg',
    note: 'Ręcznie malowany kremem tort z przymrużeniem oka — idealny na 26. urodziny z humorem.',
    details: ['Ręczny rysunek', 'Czarny rant', 'Personalizacja'],
    aspect: 'portrait',
  },
];

export interface FlavorItem {
  name: string;
  description: string;
  tag?: string;
}

export interface FlavorGroup {
  id: string;
  label: string;
  subtitle: string;
  items: FlavorItem[];
}

export const FLAVOR_GROUPS: FlavorGroup[] = [
  {
    id: 'owocowe',
    label: 'Owocowe & Lekkie',
    subtitle: 'Orzeźwiające żelki owocowe, aksamitne musy i puszysty biszkopt waniliowy.',
    items: [
      {
        name: 'Malina & Biała Czekolada',
        description: 'Jasny biszkopt, krem na bazie belgijskiej białej czekolady, konfitura z całych malin i delikatna chrupka.',
        tag: 'Bestseller',
      },
      {
        name: 'Mango – Marakuja & Kokos',
        description: 'Egzotyczna, lekko kwaskowa żelka z mango i marakui, aksamitny krem kokosowy z nutą białej czekolady.',
      },
      {
        name: 'Truskawka & Wanilia Bourbon',
        description: 'Klasyczne, letnie połączenie delikatnego kremu mascarpone z prawdziwą laską wanilii i musem truskawkowym.',
      },
      {
        name: 'Czarna Porzeczka & Mascarpone',
        description: 'Wyrazista frużelina porzeczkowa przełamująca słodycz puszystego kremu śmietankowego.',
        tag: 'Wyrazisty',
      },
    ],
  },
  {
    id: 'czekoladowe',
    label: 'Czekoladowe & Orzechowe',
    subtitle: 'Głębokie, otulające smaki na kakaowym biszkopcie z pralinowymi akcentami.',
    items: [
      {
        name: 'Pistacja & Malina',
        description: 'Krem ze 100% pasty z prażonych pistacji, chrupiąca warstwa z ciastem kataifi lub feuilletine i malinowa żelka.',
        tag: 'Hit',
      },
      {
        name: 'Słony Karmel & Prażony Orzech',
        description: 'Czekoladowy biszkopt, domowy karmel z kryształkami soli morskiej i krem orzechowy z chrupką.',
      },
      {
        name: 'Ciemna Czekolada & Wiśnia',
        description: 'Głęboki mus z czekolady deserowej 60% przełożony soczystymi wiśniami z subtelną nutą wanilii.',
      },
      {
        name: 'Pralina Laskowa (Bueno)',
        description: 'Krem z palonych orzechów laskowych i mlecznej czekolady z kruchą warstwą wafelkową.',
      },
    ],
  },
  {
    id: 'rozmiary',
    label: 'Rozmiary & Porcje',
    subtitle: 'Każdy tort wyceniam indywidualnie — zależnie od liczby porcji i stopnia złożoności zdobień.',
    items: [
      {
        name: 'Mini / Kameralny (Ø 14 cm)',
        description: 'Idealny na intymne świętowanie, rocznicę lub prezent. Około 6–8 porcji.',
        tag: '6–8 porcji',
      },
      {
        name: 'Klasyczny (Ø 16 cm)',
        description: 'Najczęściej wybierany rozmiar na urodziny i rodzinne spotkania. Około 10–12 porcji.',
        tag: '10–12 porcji',
      },
      {
        name: 'Przyjęcie (Ø 18–20 cm)',
        description: 'Większy tort okolicznościowy z przestrzenią na bogate zdobienia Lambeth lub kwiaty. Około 14–20 porcji.',
        tag: '14–20 porcji',
      },
      {
        name: 'Prostokątny / Piętrowy / 3D',
        description: 'Autorskie formy na większe uroczystości, chrzciny, wesela i wyjątkowe projekty. Od 20 porcji wzwyż.',
        tag: '20+ porcji',
      },
    ],
  },
];

export const ORDER_STEPS = [
  {
    number: '01',
    title: 'Inspiracja i smak',
    description:
      'Wybierz ulubione połączenie smakowe, liczbę porcji i opowiedz mi o klimacie imprezy — możesz podesłać zdjęcie z mojej galerii lub własną wizję.',
  },
  {
    number: '02',
    title: 'Wspólny projekt',
    description:
      'W ciągu 24 godzin wracam z potwierdzeniem terminu, dopasowaniem detali (kolory, kokardy, kwiaty, napis) oraz indywidualną wyceną.',
  },
  {
    number: '03',
    title: 'Odbiór gotowego tortu',
    description:
      'Tort powstaje na świeżo tuż przed Twoją uroczystością. Odbiór osobisty w okolicach Krzepic, Kłobucka i Częstochowy.',
  },
];
