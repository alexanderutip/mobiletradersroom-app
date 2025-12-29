window.config = {
    webofficeDomain: 'http://weboffice.com/',
    apiKey: 'Fiugkjyu76fhjt7hbk',
    // блокировка МТР по стране фронт
    blockAccessByCountries: {
        blockAccess: false, // по умолчанию false - отключена проверка и блокировка по стране
        countries: [], // если включена BlockAccess этот список стран будет блокироваться
        geoServices: ['https://ipland.org/v1/countries', 'https://ipgeodata.org/v1/countries'], // список сервисов для определения страны и языка
        blockReg: false // Скрытие страны/телефона в форме регистрации. По умолчанию "false" - не скрывать из списка Countries (работает независимо от BlockAccess)
    }
};
