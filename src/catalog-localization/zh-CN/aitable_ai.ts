import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AITable",
  description: "用于组织和管理业务数据的协作数据表",
  auth: {
    api_key: {
      label: "API Token",
      placeholder: "YOUR_API_TOKEN",
      description:
        "AITable API Token，以 Bearer 凭据发送。可在用户中心的开发者配置中生成：https://developers.aitable.ai/api/quick-start/",
    },
  },
};
