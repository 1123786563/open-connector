import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Money Forward MCP",
  description: "云会计分录、交易与财务报表",
  auth: {
    api_key: {
      label: "Money Forward API 密钥",
      placeholder: "粘贴 Money Forward 应用门户签发的 API 密钥",
      description:
        "前往 https://app-portal.moneyforward.com，选择任一事业者 → APIキー管理 → 複数の事業者（或单一事业者）→ 新建密钥，并启用事业者信息与云会计／报税服务。密钥通过 Mf-API-Key 请求头发送，沿用你对各事业者的权限；仅显示一次，可在任一事业者的同一管理页面撤销。",
    },
  },
};
