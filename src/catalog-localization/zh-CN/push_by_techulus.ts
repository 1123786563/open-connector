import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Push by Techulus",
  description: "向个人设备及设备分组发送推送通知",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PUSH_BY_TECHULUS_API_KEY",
      description:
        "Push by Techulus 账户或团队 API 密钥，随 x-api-key 请求头发送。账户密钥可在控制台集成页面找到：https://push.techulus.com/console/integrations；团队密钥显示在团队详情页面。",
    },
  },
};
