window.config = {
    webofficeDomain: 'http://weboffice.com/',
    apiKey: 'Fiugkjyu76fhjt7hbk',
    metricsAPIKey: 88184443, // APIKey Yandex метрики
    wt1: { // первый веб-терминал
        url: '' // ссылка на терминал. при отсутствии (и пустой строке) - кнопка не отображается (пример http://webterminal.client-x.com)
    },
    mwtRedirectApp: { // ссылка на приложение терминала (в которой будет редирект), имеет приоритет над wt1.url
        url: '' // например https://redirect-mobile.utip.work
    },
    // Данные для формирования url адреса, необходимого для отправки фидбека в телеграм канал
    // при отсутствии данного блока и отправке фидбека будет выбрасываться ошибка
    telegramFeedback: {
        protocol: 'http',
        host: 'localhost',
        port: '9020',
        path: '/api/v1/chats/',
        chatAlias: 'exampleChat'
    },
    // блокировка МТР по стране фронта (пояснения в задаче #8545)
    blockAccessByCountries: {
        blockAccess: false, // по умолчанию false - отключена проверка и блокировка по стране
        countries: [], // если включена BlockAccess этот список стран будет блокироваться, если пустой список понятно никого не заблокирует
        geoServices: ['https://ipland.org/v1/countries', 'https://ipgeodata.org/v1/countries'], // список сервисов для определения страны и языка
        blockReg: false // Скрытие страны/телефона в форме регистрации. По умолчанию "false" - не скрывать из списка Countries (работает независимо от BlockAccess)
    },
    // Дополнительные платные языковые локализации
    additionalLanguages: {
        enableCzech: false // включение чешского языка. По умолчанию "false".
    }
};
