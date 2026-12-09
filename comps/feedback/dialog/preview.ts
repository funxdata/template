import type { DialogPreview as DialogPreviewType } from "./type.ts";
import { dialog_preview } from "./tpl.ts";
import { getTpl } from "../../utils/tpl.ts";
/** 图片预览对话框。 */
export const DialogPreview:DialogPreviewType = async (node:HTMLImageElement)=>{
    const popup = document.getElementById("popup") as HTMLElement;
    popup.innerHTML = await getTpl().renderString(dialog_preview,{url:node.src});
    const close_btn = popup.querySelector("#cancel") as HTMLElement;
    close_btn.onclick = ()=>{
        popup.innerHTML = "";
    }
}