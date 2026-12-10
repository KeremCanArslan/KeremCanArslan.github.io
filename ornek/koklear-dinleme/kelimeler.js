// Kelime listesi: tek kaynak. Sayfa (uygulama.js) ve ses-uret.sh bu dosyayı okur.
// Aşağıdaki nesne geçerli JSON olmalı. Değiştirdikten sonra ./ses-uret.sh çalıştırın.
// "sesler": kelime -> ses/ klasöründeki dosya adı (uzantısız, ASCII).
window.KELIMELER = {
  "sesler": {
    "kol": "kol", "gol": "gol", "yol": "yol", "sol": "sol",
    "dal": "dal", "bal": "bal", "mal": "mal", "kal": "kal",
    "gel": "gel", "gül": "guel", "göl": "goel",
    "bar": "bar", "var": "var", "dar": "dar", "nar": "nar",
    "bul": "bul", "bil": "bil", "bol": "bol", "bel": "bel",
    "kan": "kan", "kaz": "kaz", "kar": "kar",
    "zil": "zil", "dil": "dil", "pil": "pil", "kil": "kil",
    "şal": "shal", "sal": "sal", "fal": "fal",
    "saç": "sach", "taç": "tach", "kaç": "kach", "haç": "hach",
    "kas": "kas", "kaş": "kash", "kat": "kat",
    "çok": "chok", "yok": "yok", "şok": "shok", "tok": "tok",
    "fen": "fen", "ten": "ten", "sen": "sen", "ben": "ben",
    "fiş": "fish", "diş": "dish", "şiş": "shish", "piş": "pish",
    "çam": "cham", "tam": "tam", "dam": "dam", "cam": "cam"
  },
  "bolumler": [
    {
      "id": "tek-heceli",
      "ad": "Tek heceli kelimeler",
      "sorular": [
        { "dogru": "kol", "secenekler": ["kol", "gol", "yol", "sol"] },
        { "dogru": "bal", "secenekler": ["dal", "bal", "mal", "kal"] },
        { "dogru": "göl", "secenekler": ["gel", "gül", "göl", "gol"] },
        { "dogru": "nar", "secenekler": ["bar", "var", "dar", "nar"] },
        { "dogru": "bil", "secenekler": ["bul", "bil", "bol", "bel"] },
        { "dogru": "kaz", "secenekler": ["kan", "kal", "kaz", "kar"] },
        { "dogru": "zil", "secenekler": ["zil", "dil", "pil", "kil"] }
      ]
    },
    {
      "id": "ince-sesler",
      "ad": "İnce sesler (s, ş, f, ç, t, k)",
      "sorular": [
        { "dogru": "şal", "secenekler": ["şal", "sal", "fal", "kal"] },
        { "dogru": "saç", "secenekler": ["saç", "taç", "kaç", "haç"] },
        { "dogru": "kaş", "secenekler": ["kas", "kaş", "kat", "kaç"] },
        { "dogru": "çok", "secenekler": ["çok", "yok", "şok", "tok"] },
        { "dogru": "fen", "secenekler": ["fen", "ten", "sen", "ben"] },
        { "dogru": "fiş", "secenekler": ["fiş", "diş", "şiş", "piş"] },
        { "dogru": "çam", "secenekler": ["çam", "tam", "dam", "cam"] }
      ]
    }
  ]
};
