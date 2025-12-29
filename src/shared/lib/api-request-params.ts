import MD5 from 'crypto-js/md5';
import { RAND_PARAM_MIN, RAND_PARAM_MAX } from 'shared/constants';
import { configService } from './config';
import { i18n } from './i18n';

export const getRandParam = (): number =>
    Math.floor(Math.random() * (RAND_PARAM_MAX - RAND_PARAM_MIN + 1)) + RAND_PARAM_MIN;

export const getRequestKey = (randParam: number): string => {
    const apiKey = configService.getApiKey();

    return new MD5(apiKey + randParam).toString();
};

export const getAuthParams = () => {
    const randParam = getRandParam();
    const key = getRequestKey(randParam);
    const language = i18n.getLanguage();

    return {
        key,
        rand_param: randParam,
        languages: language
    };
};
