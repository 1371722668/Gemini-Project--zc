
export enum AssetLevel {
  A = 'A类(品牌核心资产)',
  B = 'B类(产品与解决方案资产)',
  C = 'C类(市场活动资产)',
  D = 'D类(内部参考资产)'
}

export enum AssetStatus {
  Draft = '待提交',
  Under_Review = '审批中',
  Approved = '审批通过',
  Rejected = '审批拒绝',
  Expired = '已失效',
  Deprecated = '已作废'
}

export enum AssetType {
  Image = '图片',
  Video = '视频',
  PPT = 'PPT',
  Document = '文档'
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  time: string;
  comment?: string;
}

export interface Asset {
  // 1-10 基础信息
  assetName: string;            // 1. 资产名称
  assetId: string;              // 2. 资产编码
  assetType: AssetType;         // 3. 资产类型
  assetCategory: string;        // 4. 资产分类
  assetSubCategory: string;     // 5. 资产小类
  assetLevel: AssetLevel;       // 6. 资产级别
  purposes: string[];           // 7. 用途
  usageScenarios: string[];     // 8. 使用场景
  applicableRegions: string;    // 9. 适用区域与国家
  businessLine: string;         // 10. 关联业务线或产品线

  // 11-20 业务属性
  isCustomized: boolean;        // 11. 是否为定制或活动专用
  requirementDesc: string;      // 12. 需求详情描述
  version: string;              // 13. 版本号
  effectiveDate: string;        // 14. 生效日期
  expiryDate: string;           // 15. 失效日期
  producer: string;             // 16. 资料制作人
  department: string;           // 17. 归口部门
  attachmentUrl?: string;       // 18. 资产附件
  isValid: boolean;             // 19. 有效状态
  status: AssetStatus;          // 20. 审批状态

  // 21-31 系统状态与追踪
  isExpired: boolean;           // 21. 是否过期
  isDeprecated: boolean;        // 22. 是否作废
  remarks: string;              // 23. 备注
  applicant: string;            // 24. 申请人
  applyTime: string;            // 25. 申请时间
  uploader: string;             // 26. 上传人
  uploadTime: string;           // 27. 上传时间
  owner: string;                // 28. 资产所有者
  modifier: string;             // 29. 修改人
  modifyTime: string;           // 30. 修改时间
  downloadCount: number;        // 31. 下载次数

  // 扩展功能字段
  language: 'zh' | 'en';        // 多语言支持
  logs: AuditLog[];             // 操作与审批日志
}

export enum UserRole {
  Marketing = '营销岗',
  MarketOps = '市场运营岗',
  Admin = '管理员'
}
