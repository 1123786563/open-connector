import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HelloLeads",
  description: "销售线索收集与客户关系管理",
  auth: {
    api_key: {
      label: "Web 表单密钥",
      placeholder: "helloleads_web_form_key",
      description:
        "HelloLeads Web Form Key，用于 HelloForm / Web Form Integration。可从 设置 -> Web Form Integration -> Website Integration 复制，官方指南展示了嵌入脚本和 data-key：https://helloleads.io/knowledge-base/converting-your-website-enquires-as-leads/ 和 https://helloleads.io/learnmore-web/helloform-customization/。",
    },
  },
};
