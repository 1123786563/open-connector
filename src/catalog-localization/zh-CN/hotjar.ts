import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Hotjar",
  description: "网站行为洞察与访客反馈问卷",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "客户端 ID",
          placeholder: "HOTJAR_CLIENT_ID",
          description:
            "管理员生成的 Hotjar API 凭据中的客户端 ID。可在 Hotjar API 设置页面创建或查看凭据：https://insights.hotjar.com/settings/api。",
        },
        clientSecret: {
          label: "客户端密钥",
          placeholder: "HOTJAR_CLIENT_SECRET",
          description:
            "与 Hotjar API 凭据配对的客户端密钥。可在 Hotjar API 设置页面生成并安全存储：https://insights.hotjar.com/settings/api。",
        },
      },
    },
  },
};
