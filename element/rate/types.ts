/** 评分数据。 */
export type RateData = {
  value?: number;
  max?: number;
  allowHalf?: boolean;
  disabled?: boolean;
  showScore?: boolean;
  showText?: boolean;
  texts?: string[];
  clearable?: boolean;
  label?: string;
};
