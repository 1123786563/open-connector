import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AppDrag",
  description: "支持自定义应用流程的云端后端函数",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "APPDRAG_API_KEY",
      description:
        "AppDrag 项目 API 密钥，作为 APIKey 请求参数传递。打开官方 AppDrag 仪表盘，然后使用“API”或“Databases”仪表盘复制或重新生成共享项目 API 密钥，详见：https://support.appdrag.com/doc/Authentication-and-Access-Control。",
    },
  },
};
