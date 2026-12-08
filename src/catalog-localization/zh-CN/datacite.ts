import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DataCite",
  description: "科研成果元数据与 DOI 登记记录",
  auth: {
    api_key: {
      label: "存储库 API 密钥",
      placeholder: "DC.xxxxxxxxxx_API_KEY",
      description:
        "对于公开的 DOI 元数据是可选的，对于授权的草稿或已注册记录是必需的。请按照 DataCite 官方指南为您的存储库创建 API 密钥：https://support.datacite.org/docs/api-keys",
    },
  },
};
