import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Process Street",
  description: "工作流检查清单与日常业务流程管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PROCESS_STREET_API_KEY",
      description:
        "Process Street API 密钥，通过 X-API-Key 请求头发送。可在 Process Street 应用的组织设置中生成，详见官方公共 API 文档：https://public-api.process.st/api/v1.1/docs/openapi.json",
    },
  },
};
