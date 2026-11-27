// Заполните дополнительные ссылки и контакты в любое время.
// Пустое значение "" автоматически скрывает блок на странице.

window.TAPLINK_CONFIG = {
  brand: {
    name: "Альтушка × Абушка",
    tagline: {
      ru: "Анимационный сериал про Настю и Алихана • Финал 9-й части скоро",
      kz: "Настя мен Алихан туралы анимациялық сериал • 9-бөлім финал жақында",
      en: "Animated series about Nastya & Alikhan • Finale Part 9 coming soon",
    },
    badge: {
      ru: "ПОДДЕРЖКА И ЗАКАЗЫ",
      kz: "ҚОЛДАУ ЖӘНЕ ТАПСЫРЫС",
      en: "SUPPORT & ORDERS",
    },
  },

  // Ссылка на документ / прайс / форму для заказов (если пусто — кнопка откроет почту)
  orders: {
    url: "https://docs.google.com/forms/d/e/1FAIpQLSdeYwk61zDqpMk0FiqIC7ydLuLVdN9MlEAiaXI9w_M7rjRFsg/viewform",
    label: {
      ru: "Форма на заказы и рекламу",
      kz: "Тапсырыс және жарнама формасы",
      en: "Orders & Collabs Form",
    },
    sub: {
      ru: "Заполнить заявку на рекламу, интеграцию или ролик",
      kz: "Жарнама, интеграция немесе роликке өтінім қалдыру",
      en: "Submit a request for ads, collabs or custom animations",
    },
  },

  // Почта для связи по заказам и сотрудничеству
  contactEmail: "knightsstoryy@gmail.com",

  // Разные способы доната (телефон, ФИО и номер карты скрыты от зрителей)
  donations: [
    {
      id: "tribute_web",
      icon: "💳",
      style: "primary",
      type: "link",
      url: "https://web.tribute.tg/d/V4t",
      title: {
        ru: "Донат картой / Apple Pay (браузер)",
        kz: "Картамен / Apple Pay донат (браузер)",
        en: "Donate by Card / Apple Pay (Web)",
      },
      sub: {
        ru: "Из любой страны мира через Tribute · без номера карты",
        kz: "Кез келген елден Tribute арқылы · карта нөмірінсіз",
        en: "Worldwide via Tribute · personal details hidden",
      },
    },
    {
      id: "tribute_tg",
      icon: "✈️",
      style: "orders",
      type: "link",
      url: "https://t.me/tribute/app?startapp=dV4t",
      title: {
        ru: "Донат через Telegram (@Tribute)",
        kz: "Telegram арқылы донат (@Tribute)",
        en: "Donate in Telegram (@Tribute)",
      },
      sub: {
        ru: "Удобно прямо в Telegram: карты, Crypto / TON Wallet",
        kz: "Telegram ішінде жылдам төлем: карта, Crypto / TON Wallet",
        en: "Pay inside Telegram: cards, Crypto / TON Wallet",
      },
    },
    {
      id: "donationalerts",
      icon: "🎙️",
      style: "default",
      type: "link",
      url: "",
      title: {
        ru: "DonationAlerts (РФ / СНГ)",
        kz: "DonationAlerts (ТМД / РФ)",
        en: "DonationAlerts (CIS)",
      },
      sub: {
        ru: "Альтернативный шлюз для зрителей из СНГ",
        kz: "ТМД көрермендеріне арналған балама тәсіл",
        en: "Alternative gateway for CIS viewers",
      },
    },
    {
      id: "usdt_trc20",
      icon: "🪙",
      style: "crypto",
      type: "copy",
      value: "",
      title: {
        ru: "Крипта: USDT (TRC-20)",
        kz: "Крипто: USDT (TRC-20)",
        en: "Crypto: USDT (TRC-20)",
      },
      sub: {
        ru: "Нажмите, чтобы скопировать адрес кошелька",
        kz: "Әмиян мекенжайын көшіру үшін басыңыз",
        en: "Tap to copy wallet address",
      },
    },
    {
      id: "ton",
      icon: "💎",
      style: "crypto",
      type: "copy",
      value: "",
      title: {
        ru: "Крипта: TON (Toncoin / USDT TON)",
        kz: "Крипто: TON (Toncoin / USDT TON)",
        en: "Crypto: TON (Toncoin / USDT TON)",
      },
      sub: {
        ru: "Нажмите, чтобы скопировать адрес TON",
        kz: "TON мекенжайын көшіру үшін басыңыз",
        en: "Tap to copy TON address",
      },
    },
  ],

  // Официальные каналы проекта (появляются сразу после добавления ссылки)
  socials: [
    {
      id: "tiktok",
      icon: "🎵",
      url: "https://www.tiktok.com/@knightsstory",
      label: "TikTok",
    },
    {
      id: "instagram",
      icon: "📸",
      url: "https://www.instagram.com/knighstsstory/",
      label: "Instagram",
    },
    {
      id: "telegram",
      icon: "✈️",
      url: "https://t.me/Knightsstoryy",
      label: "Telegram",
    },
    {
      id: "youtube",
      icon: "▶️",
      url: "",
      label: "YouTube",
    },
  ],
};
