import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

import enChat from "#locales/en/messenger/chat.json";
import enMessage from "#locales/en/messenger/message.json";
import enOption from "#locales/en/messenger/option.json";
import enSender from "#locales/en/messenger/sender.json";
import enServer from "#locales/en/messenger/server.json";

import enAuthorization from "#locales/en/authorization/authorization.json";
import enSignin from "#locales/en/authorization/signin.json";
import enSignup from "#locales/en/authorization/signup.json";

import ruChat from "#locales/ru/messenger/chat.json";
import ruMessage from "#locales/ru/messenger/message.json";
import ruOption from "#locales/ru/messenger/option.json";
import ruSender from "#locales/ru/messenger/sender.json";
import ruServer from "#locales/ru/messenger/server.json";

import ruAuthorization from "#locales/ru/authorization/authorization.json";
import ruSignin from "#locales/ru/authorization/signin.json";
import ruSignup from "#locales/ru/authorization/signup.json";


const resources = {
    en: {
        chat: enChat,
        message: enMessage,
        option: enOption,
        sender: enSender,
        server: enServer,
        authorization: enAuthorization,
        signin: enSignin,
        signup: enSignup,
    },
    ru: {
        chat: ruChat,
        message: ruMessage,
        option: ruOption,
        sender: ruSender,
        server: ruServer,
        authorization: ruAuthorization,
        signin: ruSignin,
        signup: ruSignup,
    },
}

i18n
.use(LanguageDetector)
.use(initReactI18next)
.init({
    resources,
    fallbackLng: "en",
    ns: [
        "authorization",
        "signin",
        "signup",
        "chat",
        "message",
        "option",
        "sender",
        "server"
    ],
    interpolation: {
        escapeValue: false
    }
})

export default i18n
