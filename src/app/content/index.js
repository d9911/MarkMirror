import { getLanguage } from '../../shared/i18n/index.js';
import * as en from './en.js';
import * as es from './es.js';
import * as ru from './ru.js';

const CONTENT = { ru, en, es };

export const getSample = () => CONTENT[getLanguage()].sample;
export const getHelp = () => CONTENT[getLanguage()].help;
