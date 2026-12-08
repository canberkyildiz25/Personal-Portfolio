import type { L } from './site';

/* Single source for every project on the page. `id` is also the screenshot
   file name under /public/work. `started` is the month of the first commit
   in the project's repository; `rev` is B when the project was rebuilt or
   redesigned after its first version. */

export type Standing = 'product' | 'demo' | 'concept';

export interface Project {
  id: string;
  name: string;
  kind: L;
  standing: Standing;
  blurb: L;
  stack: string[];
  started: string;
  rev: 'A' | 'B';
  live: string;
  code?: string;
  feature?: {
    lede: L;
    detail: L;
    revision?: L;
  };
}

export const STANDING: Record<Standing, L> = {
  product: { en: 'Live product', tr: 'Yayındaki ürün' },
  demo: { en: 'Working demo', tr: 'Çalışan demo' },
  concept: { en: 'Concept project', tr: 'Konsept proje' },
};

const gh = (repo: string) => `https://github.com/canberkyildiz25/${repo}`;

export const PROJECTS: Project[] = [
  {
    id: 'rainbow',
    name: 'Rainbow Design',
    kind: { en: 'Website builder', tr: 'Site kurucu' },
    standing: 'product',
    blurb: {
      en: 'Site builder for small businesses: describe the business, publish on your own address.',
      tr: 'Küçük işletmeler için site kurucu: işini anlat, kendi adresinde yayınla.',
    },
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL', 'Tailwind CSS 4'],
    started: '2026-08',
    rev: 'B',
    live: 'https://rainbowdesign.com.tr',
    feature: {
      lede: {
        en: 'A website builder for small businesses that have never had a site.',
        tr: 'Hiç sitesi olmamış küçük işletmeler için bir site kurucu.',
      },
      detail: {
        en: 'The owner describes the business in a few sentences and is walked through the rest in five steps. Every published site gets its own subdomain, so one Next.js app serves all customers behind a single wildcard domain. The data layer speaks PostgreSQL and falls back to an in-process database when none is configured, and payments sit behind a provider-neutral interface.',
        tr: 'İşletme sahibi işini birkaç cümleyle anlatıyor, gerisini beş adımda birlikte kuruyoruz. Yayınlanan her site kendi alt alan adını alıyor; tek bir Next.js uygulaması, tek bir joker alan adının arkasından bütün müşterilere hizmet veriyor. Veri katmanı PostgreSQL konuşuyor, veritabanı tanımlı değilse süreç içi bir veritabanına düşüyor; ödeme tarafı sağlayıcıdan bağımsız bir arayüzün arkasında duruyor.',
      },
      revision: {
        en: 'Rev B, December 2026: ten ready-made designs to choose from, and the interface redrawn in graphite with the spectrum kept to five thin lines.',
        tr: 'Rev B, Aralık 2026: seçilebilen on hazır tasarım; arayüz grafit zeminde yeniden çizildi, gökkuşağı beş ince çizgide kaldı.',
      },
    },
  },
  {
    id: 'spectra',
    name: 'Spectra CRM',
    kind: { en: 'Sales CRM', tr: 'Satış CRM’i' },
    standing: 'demo',
    blurb: {
      en: 'Full-stack CRM with a pipeline board, proposals, tasks and a dashboard.',
      tr: 'Satış hattı, teklifler, görevler ve gösterge paneli olan tam yığın CRM.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'GSAP', 'Node.js', 'Express', 'MongoDB'],
    started: '2026-05',
    rev: 'B',
    live: 'https://client-xi-three-50.vercel.app',
    code: gh('Spectra-CRM'),
    feature: {
      lede: {
        en: 'A sales CRM where every deal has a temperature.',
        tr: 'Her fırsatın bir sıcaklığı olduğu bir satış CRM’i.',
      },
      detail: {
        en: 'Built after years of running B2B sales cycles myself. A new lead is cold blue and a deal at the negotiating table is hot orange; that one scale runs through the pipeline board, the charts and the task list. Deals move between stages by drag, keyboard or touch, and proposals are built from line items and print to PDF. The Express and MongoDB API is deployed separately from the client.',
        tr: 'Yıllarca B2B satış döngüsünü kendim yürüttükten sonra yazdım. Yeni bir müşteri adayı soğuk mavi, pazarlık masasındaki fırsat sıcak turuncu; aynı ölçek satış hattında, grafiklerde ve görev listesinde kullanılıyor. Fırsatlar sürükleyerek, klavyeyle ya da dokunarak aşama değiştiriyor, teklifler kalemlerden kurulup PDF olarak basılıyor. Express ve MongoDB üzerindeki API istemciden ayrı yayınlanıyor.',
      },
      revision: {
        en: 'Rev B, September 2026: the frontend was rebuilt on Next.js 16 around the temperature scale.',
        tr: 'Rev B, Eylül 2026: arayüz, sıcaklık ölçeği etrafında Next.js 16 ile yeniden kuruldu.',
      },
    },
  },
  {
    id: 'vending',
    name: 'Cashless Vending Payback',
    kind: { en: 'Sales tool', tr: 'Satış aracı' },
    standing: 'demo',
    blurb: {
      en: 'Shows a vending operator when card readers pay for themselves, using their own figures, and turns it into a proposal.',
      tr: 'Otomat işletmecisine kart okuyucuların kendini ne zaman ödediğini kendi rakamlarıyla gösteriyor ve bunu teklife çeviriyor.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Vitest', 'D3'],
    started: '2026-10',
    rev: 'A',
    live: 'https://vending-payback.vercel.app',
    code: gh('vending-payback'),
    feature: {
      lede: {
        en: 'A sales tool that answers “I don’t believe that number” before anyone argues.',
        tr: '“O rakama inanmıyorum” itirazına tartışma başlamadan cevap veren bir satış aracı.',
      },
      detail: {
        en: 'Buyers decide when they can defend the numbers to their own finance team, so the tool only counts margin as gain and marks every estimate as an estimate. It shows the smallest sales increase that still pays the readers back, what waiting costs, and walks a seller through the meeting question by question. A pilot’s sales file replaces the estimates with measured figures, and the result prints as a client proposal in English, Turkish or Dutch.',
        tr: 'Alıcı, rakamları kendi finans ekibine savunabildiğinde karar verir; bu yüzden araç kazanç olarak yalnızca marjı sayıyor ve her tahmini tahmin diye işaretliyor. Okuyucuları hâlâ amorti eden en küçük satış artışını ve beklemenin maliyetini gösteriyor, satışçıyı görüşme boyunca soru soru yönlendiriyor. Pilotun satış dosyası tahminlerin yerine ölçülmüş rakamları koyuyor; sonuç İngilizce, Türkçe veya Hollandaca müşteri teklifi olarak basılıyor.',
      },
    },
  },
  {
    id: 'linecheck',
    name: 'Line Check',
    kind: { en: 'Engineering tool', tr: 'Mühendislik aracı' },
    standing: 'demo',
    blurb: {
      en: 'Reads a kitchen drawing, finds the hoods and the cooking line, and lays out a wet chemical fire suppression system for each hood.',
      tr: 'Mutfak çizimini okuyor, davlumbazları ve pişirme hattını buluyor, her davlumbaz için yaş kimyasal söndürme sistemini yerleştiriyor.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'WebAssembly', 'pdf.js', 'Vitest'],
    started: '2026-11',
    rev: 'A',
    live: 'https://line-check-kitchen.vercel.app',
    code: gh('line-check'),
    feature: {
      lede: {
        en: 'Drop a kitchen plan and get the first draft of the fire suppression design.',
        tr: 'Mutfak planını bırakın, yangın söndürme tasarımının ilk taslağını alın.',
      },
      detail: {
        en: 'A DWG, DXF or PDF is read in the browser and leaves the machine only if you ask for an AI suggestion. The tool finds the equipment from the drawing’s own blocks and tags, groups it under each hood and works out nozzles, flow numbers, tanks, detectors and pipe runs from the published design limits, each check citing the manual page. The result is a front elevation, a design sheet and a DXF to put back in the drawing. I built it for the pre-design work I see every day in fire safety.',
        tr: 'DWG, DXF ya da PDF tarayıcıda okunuyor; yalnızca AI önerisi istenirse bilgisayardan çıkıyor. Araç ekipmanı çizimin kendi blok ve etiketlerinden buluyor, her davlumbazın altında topluyor; nozulları, akış numaralarını, tankları, dedektörleri ve boru hatlarını yayımlanmış tasarım sınırlarından hesaplıyor, her kontrol kılavuzdaki sayfasını gösteriyor. Sonuç bir ön görünüş, bir tasarım föyü ve çizime geri konacak bir DXF. Yangın güvenliğinde her gün gördüğüm ön tasarım işi için yaptım.',
      },
    },
  },
  {
    id: 'mise',
    name: 'MISE',
    kind: { en: 'Recipe planner', tr: 'Tarif planlayıcı' },
    standing: 'concept',
    blurb: {
      en: 'Recipes written as prep tickets, with a schedule that runs backwards from dinner.',
      tr: 'Hazırlık fişi gibi yazılmış tarifler ve yemek saatinden geriye işleyen bir çizelge.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Zustand', 'Tailwind CSS 4', 'GSAP'],
    started: '2026-01',
    rev: 'B',
    live: 'https://mise-prep.vercel.app',
    code: gh('Tasty-Treats'),
    feature: {
      lede: {
        en: 'Recipes written as prep tickets, with a schedule that runs backwards.',
        tr: 'Hazırlık fişi gibi yazılmış tarifler ve geriye doğru işleyen bir çizelge.',
      },
      detail: {
        en: 'Say what time you want to eat and every step is handed a start time. The minutes that need you at the bench are marked apart from the ones you can walk away from, so a four-hour braise turns out to be an easy Tuesday and a thirty-minute pasta does not. Portions scale in quarter units and saved recipes stay in the browser.',
        tr: 'Kaçta yemek istediğini söylüyorsun, her adım kendi başlangıç saatini alıyor. Tezgâh başında durman gereken dakikalar, başından ayrılabileceklerinden ayrı işaretleniyor; dört saatlik bir fırın yemeği rahat bir salı akşamına dönüşüyor, otuz dakikalık makarna dönüşmüyor. Porsiyonlar çeyreklik birimlerle ölçekleniyor, kaydedilen tarifler tarayıcıda kalıyor.',
      },
      revision: {
        en: 'Rev B: began in January 2026 as a vanilla JavaScript assignment called Tasty Treats.',
        tr: 'Rev B: Ocak 2026’da Tasty Treats adlı sade JavaScript ödevi olarak başladı.',
      },
    },
  },
  {
    id: 'verdant',
    name: 'VERDANT',
    kind: { en: 'Online shop', tr: 'Çevrimiçi mağaza' },
    standing: 'concept',
    blurb: {
      en: 'Organic vegetable box shop where one seasonal calendar drives the catalogue.',
      tr: 'Kataloğu tek bir mevsim takviminin yönettiği organik sebze kutusu mağazası.',
    },
    stack: ['React 19', 'React Router 7', 'Zustand', 'Tailwind CSS 4', 'Vite'],
    started: '2025-11',
    rev: 'B',
    live: 'https://verdant-produce.netlify.app/',
    code: gh('verdant'),
    feature: {
      lede: {
        en: 'A vegetable box shop driven by one seasonal calendar.',
        tr: 'Tek bir mevsim takviminin yönettiği bir sebze kutusu mağazası.',
      },
      detail: {
        en: 'Every crop carries the months it is in the ground. The same data draws the twelve-month band, powers the season filter and stamps what is in season today. Around it sits a complete storefront: catalogue, product pages, a basket that survives a refresh and a checkout that issues an order reference.',
        tr: 'Her ürün, tarlada olduğu ayları taşıyor. Aynı veri on iki aylık şeridi çiziyor, mevsim filtresini besliyor ve bugün mevsiminde olanları damgalıyor. Çevresinde eksiksiz bir mağaza var: katalog, ürün sayfaları, sayfa yenilense de kaybolmayan sepet ve sipariş referansı üreten ödeme adımı.',
      },
      revision: {
        en: 'Rev B, July 2026: began in November 2025 as a course project called Green Harvest.',
        tr: 'Rev B, Temmuz 2026: Kasım 2025’te Green Harvest adlı kurs projesi olarak başladı.',
      },
    },
  },
  {
    id: 'aperture',
    name: 'APERTURE',
    kind: { en: 'Course enrolment site', tr: 'Kurs kayıt sitesi' },
    standing: 'concept',
    blurb: {
      en: 'Photography school with an exposure simulator drawn in CSS.',
      tr: 'CSS ile çizilmiş pozlama simülatörü olan bir fotoğraf okulu.',
    },
    stack: ['React 19', 'React Router 7', 'Zustand', 'Tailwind CSS 4', 'Vite'],
    started: '2025-09',
    rev: 'B',
    live: 'https://aperture-school.netlify.app/',
    code: gh('aperture'),
    feature: {
      lede: {
        en: 'A photography school with an exposure simulator drawn in CSS.',
        tr: 'Pozlama simülatörü CSS ile çizilmiş bir fotoğraf okulu.',
      },
      detail: {
        en: 'Aperture blurs the background, shutter speed smears the subject, ISO lifts the grain, and all three feed one exposure reading. The scene is drawn in CSS instead of a photograph, so the light responds to the controls. Around it is an enrolment flow: courses filtered by level and location, places held per start date, and a confirmation with a reference.',
        tr: 'Diyafram arka planı bulanıklaştırıyor, enstantane özneyi sürüklüyor, ISO greni yükseltiyor; üçü birden tek bir pozlama değerine bağlanıyor. Sahne fotoğraf değil, CSS ile çizildi; bu yüzden ışık ayarlara gerçekten tepki veriyor. Çevresinde bir kayıt akışı var: seviyeye ve mekâna göre filtrelenen kurslar, başlangıç tarihine göre tutulan kontenjan ve referans numaralı onay.',
      },
      revision: {
        en: 'Rev B, July 2026: began in September 2025 as Focus Frame, my first team project in HTML and CSS.',
        tr: 'Rev B, Temmuz 2026: Eylül 2025’te, HTML ve CSS ile yaptığım ilk ekip projesi Focus Frame olarak başladı.',
      },
    },
  },
  {
    id: 'forge',
    name: 'FORGE Athletic',
    kind: { en: 'Marketing site', tr: 'Tanıtım sitesi' },
    standing: 'concept',
    blurb: {
      en: 'Cinematic site for a performance gym: video hero and scroll-driven sequences.',
      tr: 'Bir performans salonu için sinematik site: video açılış ve kaydırmayla ilerleyen sahneler.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'GSAP', 'Framer Motion'],
    started: '2026-07',
    rev: 'A',
    live: 'https://forge-athletic.netlify.app',
    code: gh('forge'),
    feature: {
      lede: {
        en: 'A cinematic site for a London performance gym.',
        tr: 'Londra’daki bir performans salonu için sinematik bir site.',
      },
      detail: {
        en: 'A full-screen video hero, scroll-driven GSAP sequences and headlines that reveal word by word. The typefaces are self-hosted, and the page is laid out for a phone first. The gym is invented; the build is real.',
        tr: 'Tam ekran video açılış, kaydırmayla ilerleyen GSAP sahneleri ve kelime kelime beliren başlıklar. Yazı tipleri sitenin kendi sunucusundan geliyor, sayfa önce telefona göre kuruldu. Salon hayal ürünü, yapım gerçek.',
      },
    },
  },
  {
    id: 'infodaily',
    name: 'InfoDaily',
    kind: { en: 'Content site', tr: 'İçerik sitesi' },
    standing: 'product',
    blurb: {
      en: 'Technology and gaming guides on its own domain: getting more out of the hardware and software you already own.',
      tr: 'Kendi alan adında teknoloji ve oyun rehberleri: elindeki donanım ve yazılımdan daha fazlasını almak üzerine.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Markdown'],
    started: '2026-04',
    rev: 'B',
    live: 'https://www.infodaily.net',
    code: gh('info-daily'),
  },
  {
    id: 'fornace',
    name: 'Fornace',
    kind: { en: 'Restaurant site', tr: 'Restoran sitesi' },
    standing: 'concept',
    blurb: {
      en: 'Wood-fired pizzeria site with a menu and a reservation flow.',
      tr: 'Menüsü ve rezervasyon akışı olan odun fırınlı pizzacı sitesi.',
    },
    stack: ['Next.js 15', 'React 19'],
    started: '2026-06',
    rev: 'A',
    live: 'https://fornace-next.vercel.app/',
    code: gh('fornace-next'),
  },
  {
    id: 'apex',
    name: 'Apex Engineering',
    kind: { en: 'Machine exhibition', tr: 'Makine sergisi' },
    standing: 'concept',
    blurb: {
      en: 'Three machines modelled in code and shown open on their plinths: a turbofan, a 60° V6 and a planetary gearbox, every part named and the working told step by step while it runs.',
      tr: 'Kodla modellenip kaidelerinde açık sergilenen üç makine: bir turbofan, 60° V6 ve bir planet dişli kutusu; her parçası adıyla, nasıl çalıştığı makine dönerken adım adım anlatılıyor.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Three.js', 'React Three Fiber', 'Tailwind CSS 4'],
    started: '2026-05',
    rev: 'B',
    live: 'https://apex-engineering-two.vercel.app/',
    code: gh('apex-engineering'),
  },
  {
    id: 'pokeduel',
    name: 'PokéDuel',
    kind: { en: 'Card game', tr: 'Kart oyunu' },
    standing: 'concept',
    blurb: {
      en: 'The Pokémon Trading Card Game against the computer, with real cards and its own rules: eight sixty-card decks, every card doing what is printed on it, attacks acted out on a red baize table, and a coach for a first match.',
      tr: 'Pokémon Kart Oyunu, bilgisayara karşı, gerçek kartlarla ve kendi kurallarıyla: altmışar kartlık sekiz deste, her kart üstünde yazanı yapıyor, saldırılar kırmızı çuhalı bir masada canlanıyor, ilk maç için bir koç var.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Zustand'],
    started: '2026-04',
    rev: 'B',
    live: 'https://pokedueltr.netlify.app/',
    code: gh('PokeDuel'),
    feature: {
      lede: {
        en: 'The Pokémon card game against the computer, by its own rules.',
        tr: 'Pokémon kart oyunu, bilgisayara karşı ve kendi kurallarıyla.',
      },
      detail: {
        en: 'Every card does what is printed on it. Each attack’s text is read into a short list of instructions, and a card joins the game only if every word under its attacks is understood. The rules are pure functions over a seeded shuffle, held in place by thirty tests; the opponent plays through the same two functions as the page and never looks at a hidden card. Attacks are drawn on a canvas, and a coach talks a newcomer through the first match.',
        tr: 'Her kart üstünde yazanı yapıyor. Her saldırının metni kısa bir talimat listesine çevriliyor; saldırılarının altındaki her kelime anlaşılmayan kart oyuna alınmıyor. Kurallar, tohumlu bir karıştırma üzerinde çalışan saf fonksiyonlar ve otuz test onları yerinde tutuyor. Rakip, sayfanın kullandığı aynı iki fonksiyonla oynuyor ve gizli hiçbir karta bakmıyor. Saldırılar bir canvas üzerinde çiziliyor, ilk maçı yeni başlayana bir koç anlatıyor.',
      },
      revision: {
        en: 'Rev B, October 2026: began in April 2026 as a five-card duel against a trainer.',
        tr: 'Rev B, Ekim 2026: Nisan 2026’da bir antrenöre karşı beş kartlık bir düello olarak başladı.',
      },
    },
  },
  {
    id: 'mystic',
    name: 'Mistik',
    kind: { en: 'Fortune table', tr: 'Fal masası' },
    standing: 'concept',
    blurb: {
      en: 'A fortune teller’s table at night: Turkish coffee, the 1909 Rider-Waite tarot, dreams and the zodiac, each read from the traditional meanings onto a slip of paper on green velvet, with a notebook to keep them.',
      tr: 'Gece bir fal masası: kahve falı, 1909 Rider-Waite tarotu, rüya tabiri ve burçlar; her fal geleneksel anlamlarıyla yeşil kadifenin üstündeki bir kâğıda yazılıyor, isteyen fal defterinde saklıyor.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Firebase', 'Tailwind CSS 4'],
    started: '2026-05',
    rev: 'B',
    live: 'https://mystic-app-gules.vercel.app/',
  },
  {
    id: 'epharmacy',
    name: 'NÖBET',
    kind: { en: 'Marketplace', tr: 'Pazar yeri' },
    standing: 'demo',
    blurb: {
      en: 'The pharmacy in Istanbul that is open now, nearest first: a film of a night street on the cover, a shelf with prices for every pharmacy, and orders followed a step at a time, with a counter for the pharmacist.',
      tr: 'İstanbul’da şu an açık olan eczane, en yakından başlayarak: kapakta bir gece sokağı filmi, her eczanenin fiyatlı rafı, adım adım izlenen siparişler ve eczacı için bir tezgâh.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'MongoDB'],
    started: '2026-03',
    rev: 'B',
    live: 'https://nobet-istanbul.vercel.app/',
    code: gh('E-Pharmacy'),
    feature: {
      lede: {
        en: 'The pharmacy in Istanbul that is open now, nearest first.',
        tr: 'İstanbul’da şu an açık olan eczane, en yakından başlayarak.',
      },
      detail: {
        en: 'Who keeps the night watch is worked out from the clock in Istanbul, and a lamp beside each name is lit while that pharmacy is open. Every pharmacy keeps its own shelf at its own prices; an order goes to one of them and is followed a step at a time, while the pharmacist moves it on from a counter of their own. Without a database the whole thing runs in the browser; with MongoDB the same pages talk to an API with signed sessions.',
        tr: 'Nöbeti kimin tuttuğu İstanbul saatinden hesaplanıyor; eczane açıkken adının yanındaki lamba yanıyor. Her eczanenin kendi fiyatlarıyla kendi rafı var. Sipariş tek bir eczaneye gidiyor ve adım adım izleniyor, eczacı da onu kendi tezgâhından ilerletiyor. Veritabanı yokken her şey tarayıcıda çalışıyor; MongoDB tanımlıysa aynı sayfalar imzalı oturumlarla bir API’ye bağlanıyor.',
      },
      revision: {
        en: 'Rev B, October 2026: began in March 2026 as E-Pharmacy, four separate apps on a stock design.',
        tr: 'Rev B, Ekim 2026: Mart 2026’da hazır bir tasarım üzerinde dört ayrı uygulamadan oluşan E-Pharmacy olarak başladı.',
      },
    },
  },
  {
    id: 'petlove',
    name: 'YUVA',
    kind: { en: 'Notice board', tr: 'İlan panosu' },
    standing: 'demo',
    blurb: {
      en: 'Lost and found pet notices for Istanbul, laid out like a magazine: a film on the cover, sightings anybody can add, and every notice prints as a poster.',
      tr: 'İstanbul için kayıp ve bulunan evcil hayvan ilanları, bir dergi gibi dizilmiş: kapakta bir film, herkesin ekleyebildiği görüldü bildirimleri ve her ilan için basılabilir afiş.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'MongoDB'],
    started: '2026-03',
    rev: 'B',
    live: 'https://yuva-istanbul.vercel.app/',
    code: gh('Pet-Love'),
  },
  {
    id: 'psychologist',
    name: 'FIFTY',
    kind: { en: 'Session timetable', tr: 'Seans çizelgesi' },
    standing: 'demo',
    blurb: {
      en: 'Ten psychologists on one timetable of open fifty-minute hours: pick the hour first, then the person.',
      tr: 'On psikoloğun boş elli dakikalık saatleri tek çizelgede: önce saati, sonra kişiyi seçersiniz.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Zustand'],
    started: '2026-03',
    rev: 'B',
    live: 'https://resilient-salmiakki-c08a67.netlify.app/',
    code: gh('Psychologist-Services'),
  },
  {
    id: 'purrpedia',
    name: 'CATALOGUE',
    kind: { en: 'Breed atlas', tr: 'Irk atlası' },
    standing: 'concept',
    blurb: {
      en: 'Cat breeds filed by where each began: a map that tours six regions as you scroll, a timeline and sourced articles.',
      tr: 'Kedi ırkları, çıktıkları yere göre dizili: kaydırdıkça altı bölgeyi gezen bir harita, zaman çizelgesi ve kaynaklı yazılar.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Zustand'],
    started: '2026-03',
    rev: 'B',
    live: 'https://purr-pedia.vercel.app/',
    code: gh('Purr-Pedia'),
  },
  {
    id: 'moneyguard',
    name: 'Money Guard',
    kind: { en: 'Personal ledger', tr: 'Kişisel hesap defteri' },
    standing: 'demo',
    blurb: {
      en: 'Income and expenses kept as rows in a ledger, with category totals and a demo that needs no account.',
      tr: 'Gelir ve giderlerin satır satır tutulduğu bir hesap defteri; kategori toplamları ve hesap gerektirmeyen demo.',
    },
    stack: ['React 19', 'Redux Toolkit', 'React Router 7', 'Chart.js'],
    started: '2026-02',
    rev: 'B',
    live: 'https://money-guard-pi.vercel.app/',
    code: gh('Money-Guard'),
  },
  {
    id: 'overland',
    name: 'OVERLAND',
    kind: { en: 'Rental site', tr: 'Kiralama sitesi' },
    standing: 'concept',
    blurb: {
      en: 'Campervan hire with fleet filters, favourites and a booking flow.',
      tr: 'Filo filtreleri, favoriler ve rezervasyon akışı olan karavan kiralama.',
    },
    stack: ['React 19', 'Redux Toolkit', 'React Router 7', 'Vite'],
    started: '2026-02',
    rev: 'B',
    live: 'https://overland-vans.vercel.app',
    code: gh('overland'),
  },
  {
    id: 'bookshelf',
    name: 'SHELFMARK',
    kind: { en: 'Bestseller archive', tr: 'Çok satanlar arşivi' },
    standing: 'concept',
    blurb: {
      en: 'A rack of bestsellers where each spine is as thick as the weeks the book stayed on its list.',
      tr: 'Her sırtın, kitabın listede kaldığı hafta kadar kalın olduğu bir çok satanlar rafı.',
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Zustand'],
    started: '2026-01',
    rev: 'B',
    live: 'https://book-shelf-brown.vercel.app/',
    code: gh('Book-Shelf'),
  },
  {
    id: 'filmhub',
    name: 'FILMHUB',
    kind: { en: 'Film discovery', tr: 'Film keşfi' },
    standing: 'concept',
    blurb: {
      en: 'Film discovery on TMDB data with in-page trailers and a watchlist.',
      tr: 'TMDB verisiyle film keşfi; sayfa içinde fragman ve izleme listesi.',
    },
    stack: ['React 19', 'TypeScript', 'Zustand', 'Tailwind CSS 4'],
    started: '2025-12',
    rev: 'B',
    live: 'https://filmhub-tr.netlify.app/',
    code: gh('Cinemania'),
  },
];

/* The projects that get a scene of their own, in the order they come on.
   Each id needs a `feature`, a phone capture (<id>-m-520.webp) and a stage
   colour in app/globals.css. Aperture and Forge keep their text so either
   can be swapped back in. */
const STAGED = ['rainbow', 'spectra', 'vending', 'linecheck', 'pokeduel', 'epharmacy', 'mise', 'verdant'] as const;

export const FEATURED = STAGED.map((id) => {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project?.feature) throw new Error(`${id} has no feature text`);
  return project;
});
