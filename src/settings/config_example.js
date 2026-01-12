window.config = {
    webofficeDomain: 'http://weboffice.com/',
    apiKey: 'Fiugkjyu76fhjt7hbk',
    // блокировка МТР по стране фронта
    blockAccessByCountries: {
        // по умолчанию false - отключена проверка и блокировка по стране
        blockAccess: false,
        // если включена BlockAccess этот список стран будет блокироваться
        countries: [],
        // список сервисов для определения страны и языка
        geoServices: ['https://ipland.org/v1/countries', 'https://ipgeodata.org/v1/countries'],
        // Скрытие страны/телефона в форме регистрации.
        blockReg: false
    }
};
