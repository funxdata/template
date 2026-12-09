/** 下拉选择配置。 */
export type selecttpltype = {
    option_uid?:string,     // 选中的编号
    field_name:string,      // 需要渲染的类名
    placeholder:string,     // 提示词
    option_data:[object],   // 选项内容
};
/** 选择回调。 */
export type callback=(uuid:string)=>void;
/** 下拉选择函数类型。 */
export type select_option_type = (node:HTMLElement,cfg:selecttpltype,cb:callback)=>void;