import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NetSuite",
  description: "面向财务与业务运营的云 ERP",
  auth: {
    custom_credential: {
      fields: {
        accountId: {
          label: "账户 ID",
          placeholder: "1234567_SB1",
          description:
            "NetSuite 账户 ID，用于构建 SuiteTalk REST 域。在 NetSuite 中，可在设置 > 公司 > 公司信息下找到；Oracle 在 https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1546938065.html 中记录了 REST 域。",
        },
        consumerKey: {
          label: "消费者密钥",
          placeholder: "netsuite_consumer_key",
          description:
            "用于 NetSuite 基于令牌的身份验证的集成记录消费者密钥。从 NetSuite 集成记录中创建或查看；Oracle 在 https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4247337262.html 中记录了 TBA 设置。",
        },
        consumerSecret: {
          label: "Consumer Secret",
          placeholder: "netsuite_consumer_secret",
          description:
            "用于签署 NetSuite OAuth 1.0 请求的集成记录 Consumer Secret。在创建或编辑 NetSuite 集成记录时复制：https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4247337262.html。",
        },
        tokenId: {
          label: "令牌 ID",
          placeholder: "netsuite_token_id",
          description:
            "为集成和用户角色创建的 NetSuite 访问令牌的令牌 ID。在设置 > 用户/角色 > 访问令牌下创建或查看令牌：https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4254081947.html。",
        },
        tokenSecret: {
          label: "令牌密钥",
          placeholder: "netsuite_token_secret",
          description:
            "与 NetSuite 令牌 ID 配对的令牌密钥，用于基于令牌的身份验证。从访问令牌创建页面复制：https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4254081947.html。",
        },
      },
    },
  },
};
