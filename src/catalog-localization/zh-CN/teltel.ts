import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TelTel",
  description: "短信发送、投递报告与账户信息查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TELTEL_API_KEY",
      description:
        "TelTel API 密钥，随 X-API-KEY 请求头发送。在 TelTel 账户的设置下找到：https://teltel.io/v2/login，API 文档见 https://apidoc.teltel.io/。",
    },
  },
};
