import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mezmo",
  description: "遥测采集与日志数据管道监测",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "MEZMO_ACCESS_TOKEN",
      description:
        "Mezmo 访问令牌，用于 Authorization: Token 头。按照 https://docs.mezmo.com/2.8/docs/authenticating-with-the-api 中的 Mezmo IAM 指南创建个人访问密钥或服务账户访问密钥。",
    },
  },
};
