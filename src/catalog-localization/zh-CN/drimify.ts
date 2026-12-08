import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Drimify",
  description: "互动游戏化活动与参与者行为数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DRIMIFY_API_KEY",
      description:
        "Drimify API 密钥，随 X-AUTH-TOKEN 头发送。在 Drimify 仪表板的 My Account 下的 API 管理页面生成或查看；参见 https://help.drimify.com/en/article/api-data-structure-1ykdmtj/。",
    },
  },
};
