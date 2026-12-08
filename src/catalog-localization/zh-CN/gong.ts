import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gong",
  description: "销售会话分析与通话转录分析",
  auth: {
    custom_credential: {
      fields: {
        apiBaseUrl: {
          label: "API 基础 URL",
          placeholder: "https://api.gong.io",
          description:
            "贵公司的 Gong API 基础 URL。可在 Gong 的管理中心 > 设置 > 生态系统 > API 中查看，详见 https://help.gong.io/docs/receive-access-to-the-api。",
        },
        accessKey: {
          label: "访问密钥",
          placeholder: "GONG_ACCESS_KEY",
          description:
            "用作 Basic Auth 用户名的 Gong 访问密钥。在 Gong 的管理中心 > 设置 > 生态系统 > API 中生成：https://help.gong.io/docs/receive-access-to-the-api。",
        },
        accessKeySecret: {
          label: "访问密钥密码",
          placeholder: "GONG_ACCESS_KEY_SECRET",
          description:
            "用作 Basic Auth 密码的 Gong 访问密钥密码。在 Gong 的管理中心 > 设置 > 生态系统 > API 中生成密钥时复制：https://help.gong.io/docs/receive-access-to-the-api。",
        },
      },
    },
  },
};
