import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OneDesk",
  description: "项目管理与客户支持工作跟踪",
  auth: {
    api_key: {
      label: "公共 API 密钥",
      placeholder: "OD_PUBLIC_API_KEY",
      description:
        "OneDesk 公共 API 密钥，随 OD-Public-API-Key 请求头发送。参见 OneDesk 公共 API 文档：https://onedesk.com/dev/",
    },
  },
};
