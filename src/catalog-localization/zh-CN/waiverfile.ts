import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WaiverFile",
  description: "电子免责协议表单与签署记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WAIVERFILE_API_KEY",
      description:
        "WaiverFile API 密钥，随每个请求发送。在 Settings > API > API keys 下创建或查看：https://www.waiverfile.com/Resources/Help/Export-and-Integrations/Integrations/Zapier.aspx",
    },
  },
};
