import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FinerWorks",
  description: "艺术品印刷产品、介质选项与报价",
  auth: {
    api_key: {
      label: "Web API 密钥",
      placeholder: "FINERWORKS_WEB_API_KEY",
      description:
        "通过 web_api_key 头发送的 FinerWorks Web API 密钥。在 FinerWorks 账户 API 凭据中与 App Key 一起找到：https://v2.api.finerworks.com/Documentation",
    },
  },
};
