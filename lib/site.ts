// One place for the links and facts the whole site repeats.

export const APP_VERSION = "1.39";
export const TRIAL_DAYS = 7;

export const DOWNLOAD_WINDOWS = "https://admin.bizstock.net/updates/bizstock-latest.exe";
export const DOWNLOAD_ANDROID = "https://admin.bizstock.net/updates/bizstock-latest.apk";
export const APP_LOGIN = "https://app.bizstock.net/auth/signin";

export const SUPPORT_PHONE = "+92 346 6955928";
const WHATSAPP_NUMBER = "923466955928";

export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const ENTERPRISE_CONTACT = whatsappLink(
  "Hi Bizstock team, I'd like to discuss an Enterprise plan for my business.",
);
