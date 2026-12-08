import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Amara",
  description: "多人协作字幕制作、翻译与管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "amara_api_key",
      description:
        "随 x-api-key 头发送的 Amara API 密钥。可从您的 Amara 账户页面底部生成，详见 https://apidocs.amara.org/。",
    },
  },
};
