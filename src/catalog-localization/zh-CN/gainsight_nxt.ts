import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gainsight NXT",
  description: "客户成功管理与客户关系跟踪",
  auth: {
    api_key: {
      label: "访问密钥",
      placeholder: "GAINSIGHT_ACCESS_KEY",
      description:
        "Gainsight NXT REST API 访问密钥，通过 Accesskey 请求头发送。可在“管理 > 连接器 2.0 > 创建连接 > Gainsight API > Access_Key”中生成：https://support.gainsight.com/gainsight_nxt/Connectors/API_Integrations/Generate_REST_API_Key。",
    },
  },
};
