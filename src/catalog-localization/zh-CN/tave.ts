import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Táve",
  description: "工作室业务与客户联系人记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TAVE_API_KEY",
      description:
        "VSCO Workspace API 密钥，与 X-API-KEY 请求头一起使用。在工作区 API 设置中创建或查看：https://workspace.vsco.co/settings/api",
    },
  },
};
