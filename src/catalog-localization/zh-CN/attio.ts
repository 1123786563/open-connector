import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Attio",
  description: "支持自定义对象与客户记录的灵活 CRM",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "ATTIO_ACCESS_TOKEN",
      description:
        "Attio 访问令牌，以 Bearer token 形式发送。从 Attio 开发者仪表盘创建或复制令牌：https://build.attio.com/。",
    },
  },
};
