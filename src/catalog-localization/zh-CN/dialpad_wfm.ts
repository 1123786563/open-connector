import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dialpad WFM",
  description: "联络中心人员排班与坐席表现指标",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "DIALPAD_WFM_ACCESS_TOKEN",
      description:
        "Dialpad WFM API 访问令牌，作为 Bearer 令牌发送。请按照官方 API 文档中的说明，向您的 Dialpad WFM 客户成功经理申请：https://help.dialpad.com/docs/wfm-apis",
    },
  },
};
