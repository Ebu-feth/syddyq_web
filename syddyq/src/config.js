// ============================================================
//  BU DOSYA: fiyat, yazı ve Instagram'ı buradan değiştirirsin.
//  GitHub'da bu dosyayı aç -> kalem ikonu -> değiştir -> Commit.
//  Vercel 1-2 dakikada siteyi kendisi yeniler.
// ============================================================

export const INSTAGRAM = 'https://instagram.com/syddyq.tm' // kendi kullanıcı adınla değiştir
export const CURRENCY = 'TMT'

// Sıra = rail'deki sıra (soldan sağa)
export const PRODUCTS = [
  {
    id: 'navy',
    price: 0, // <-- fiyatı yaz, örn: 1850
    sizes: ['M', 'L', 'XL'],
    line: { tm: 'Täze ýygyndy', ru: 'Новая коллекция' },
  },
  {
    id: 'burgundy',
    price: 0,
    sizes: ['M', 'L', 'XL'],
    line: { tm: 'Täze ýygyndy', ru: 'Новая коллекция' },
  },
  {
    id: 'black',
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
    copy: 'Скопировать ссылку',
    copied: 'Скопировано ✓',
  },
}
