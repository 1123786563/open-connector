import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "QuintaDB",
  description: "用于结构化业务记录的在线数据库与表单",
  auth: {
    api_key: {
      label: "REST API 密钥",
      placeholder: "QUINTADB_REST_API_KEY",
      description:
        "QuintaDB REST API 密钥，作为 rest_api_key 查询参数发送。在您的 QuintaDB 账户的 API 菜单中找到它：https://quintadb.com/rest_apis",
    },
  },
};
