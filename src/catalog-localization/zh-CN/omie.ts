import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Omie",
  description: "管理 Omie ERP 客户、供应商与商品档案",
  auth: {
    api_key: {
      label: "App Key",
      placeholder: "OMIE_APP_KEY",
      description:
        "由 Omie 管理员在 Meus Aplicativos 或 Developer 获取企业的 App Key 与 App Secret，在此粘贴 App Key：https://ajuda.omie.com.br/pt-BR/articles/499061-obtendo-a-chave-de-acesso-para-integracoes-de-api。付费企业需启用 API 套餐。",
    },
  },
};
