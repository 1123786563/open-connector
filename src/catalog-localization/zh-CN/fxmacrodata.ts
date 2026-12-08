import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FXMacroData",
  description: "宏观经济发布、汇率与期货持仓数据",
  auth: {
    api_key: {
      label: "API Key",
      description:
        "Get an FXMacroData API key at https://fxmacrodata.com/subscribe. Catalogue and calendar discovery and limited USD data are available without a key. Requests use X-API-Key.",
    },
  },
};
