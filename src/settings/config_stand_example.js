window.config = {
    webofficeDomain: 'http://###WEBOFFICEDOMAIN###/', // url к API LK1-Admin. Пример: "http://weboffice.com/",
    mobileDomain: 'http://###MOBILE_TRADERSROOM_URL###/', // url к Mobile Trader's Room. Пример: "http://mobiletradersroom.com/",
    mcheeseWidgetsDomain: 'https://api.marketcheese.com/widgets/', // API url к виджетам Market Cheese
    geoIpUrl: 'https://ipland.org', // url API сервиса определения локации (страны) по IP адресу
    language: 'en', // язык
    theme: 'lime', // цветовая тема
    apiKey: '###WEBOFFICE_APIKEY###', // значение apiKey берется из настроек продукта LK1-Admin (protected/config/local.php блок params)
    customMainPageEnabled: false, // подключение настраиваемой главной страницы (по умолчанию - отключено). Пример в папке - customPage
    customMainPageCSSDomain: '', // Путь к CSS файлу настраиваемой главной страницы в другом домене: http://...
    metricsAPIKey: 68319754, // APIKey Yandex метрики
    // wt1 первый веб-терминал ушел навсегда
    wt2: { // новый веб-трейдер (2.0)
        url: 'http://###WEBTERMINAL_URL###', // ссылка на новый терминал. при отсутствии - кнопка не отображается. Пример http://webtrader.client-x.com
        iframe: false, // режим работы терминала. false (по умолчанию) - веб-приложение, true - страница в Trader's Room
        newTab: false, // открывать ли вт 2.0 в новой вкладке или нет (true/false, по умолчанию false)
        name_ru: '', // название для кнопки wt2 на русском языке               (по умолчанию перевод на русский WebTrader + ' NEW')
        name_en: '', // название для кнопки wt2 на английском языке             (по умолчанию перевод на английский WebTrader + 'NEW')
        name_pl: '' // название для кнопки wt2 на польском языке                (по умолчанию перевод на польский WebTrader + ' NEW')
        // name_<код языка>: 'текст кнопки'                          (по умолчанию на X-язык WebTrader  + ' NEW')

    },
    recommendedTopUpAmountsList: [], // Рекомендуемые суммы пополнения для счетов с валютой: USD или EUR. При пустых скобках и отсутствии параметра: [100, 500, 1000, 5000] плюс значения предыдущих депозитов
    // Для отправки feedback в телеграм канал
    // при отсутствии данного блока и отправке фидбека будет выбрасываться ошибка
    telegramFeedback: {
        protocol: '###WEBOFFICE_TELEGRAM_FEEDBACK_PROTOCOL###',
        host: '###WEBOFFICE_TELEGRAM_FEEDBACK_HOST###',
        port: '###WEBOFFICE_TELEGRAM_FEEDBACK_PORT###',
        path: '###WEBOFFICE_TELEGRAM_FEEDBACK_PATH###',
        chatAlias: '###WEBOFFICE_TELEGRAM_FEEDBACK_CHATALIAS###'
    }
};
