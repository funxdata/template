/** 表单分组。 */
export type FormSection = {
  title: string;
  /** 字段数组，交给 `tpl_field` 渲染 */
  fields: Array<Record<string, unknown>>;
};

/** 通用表单页数据：编辑抽屉 + 分组字段 + 底部操作。 */
export type FormPageData = {
  title: string;
  sections?: FormSection[];
  submitText?: string;
  cancelText?: string;
};

/**
 * 通用表单页：组合 `tpl_drawer_form` + `tpl_form_section` + `tpl_form_actions`。
 * 适合门店、成员、分组、商品、项目设置等编辑场景。
 */
export const form_tpl = `
<% var body = (it.sections || []).map(function(section){ return include("tpl_form_section", section); }).join(""); %>
<% var actions = include("tpl_form_actions", { submitText: it.submitText, cancelText: it.cancelText }); %>
<%~ include("tpl_drawer_form", { title: it.title, body: body, actions: actions }) %>
`;
