/** 对话框回调。 */
// deno-lint-ignore no-explicit-any
export type Callback = (value:any)=>void
/** 旧版输入对话框数据。 */
export type dialogtpl ={
    title?:string,
    placeholder:string,
    value:string|number
}
/** 旧版输入对话框函数类型。 */
export type DialogBox = (node:HTMLElement,cfg:dialogtpl,sure_cb:Callback,change_cb:Callback|null)=>void;

/** 图片预览函数类型。 */
export type DialogPreview= (node:HTMLImageElement)=>void;