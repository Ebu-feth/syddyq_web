// ============================================================
//  BU DOSYA: fiyat, yazı ve Instagram'ı buradan değiştirirsin.
//  GitHub'da bu dosyayı aç -> kalem ikonu -> değiştir -> Commit.
//  Vercel 1-2 dakikada siteyi kendisi yeniler.
// ============================================================

export const INSTAGRAM = 'https://instagram.com/syddyq.tm' // kendi kullanıcı adınla değiştir
export const CURRENCY = 'TMT'
export const PHONE = '+99363549407'      // "Jaň et" düwmesi
export const WHATSAPP = '99363549407'    // + işaretsiz, boşluksuz

// WhatsApp-a öňünden ýazylan hat (ölçeg saýlanan bolsa awtomatik goşulýar)
export const WA_MESSAGE = {
  tm: 'Salam! Mont barada soramakçy.',
  ru: 'Здравствуйте! Хочу узнать про куртку.',
}

// Sıra = rail'deki sıra (soldan sağa)
export const PRODUCTS = [
  {
    id: 'navy',
    color: { tm: 'goýy gök', ru: 'тёмно-синяя' },
    price: 0, // <-- fiyatı yaz, örn: 1850
    sizes: ['M', 'L', 'XL'],
    line: { tm: 'Täze ýygyndy', ru: 'Новая коллекция' },
  },
  {
    id: 'burgundy',
    color: { tm: 'bordo', ru: 'бордовая' },
    price: 0,
    sizes: ['M', 'L', 'XL'],
    line: { tm: 'Täze ýygyndy', ru: 'Новая коллекция' },
  },
  {
    id: 'black',
    color: { tm: 'gara', ru: 'чёрная' },
    price: 0,
    sizes: ['M', 'L', 'XL'],
    line: { tm: 'Täze ýygyndy', ru: 'Новая коллекция' },
  },
]

// Fiyat 0 ise "—" gösterilir (fiyat belli olana kadar)
export const TEXT = {
  tm: {
    soon: 'Tizada',
    chromeTitle: 'Çaltrak açmak üçin Chrome-da aç',
    chromeBtn: 'Chrome-da aç',
    chromeHelp: 'Sagdaky ⋯ düwmesine bas → “Brauzerde aç”',
    close: 'Ýap',
    front: 'Ön',
    back: 'Arka',
    order: 'Instagram arkaly sargyt et',
    call: 'Jaň et',
    size: 'Ölçeg',
    copy: 'Linki kopirle',
    copied: 'Kopirlendi ✓',
  },
  ru: {
    soon: 'Скоро',
    chromeTitle: 'Для быстрой загрузки откройте в Chrome',
    chromeBtn: 'Открыть в Chrome',
    chromeHelp: 'Нажмите ⋯ справа → «Открыть в браузере»',
    close: 'Закрыть',
    front: 'Спереди',
    back: 'Сзади',
    order: 'Заказать через Instagram',
    call: 'Позвонить',
    size: 'Размер',
    copy: 'Скопировать ссылку',
    copied: 'Скопировано ✓',
  },
}
