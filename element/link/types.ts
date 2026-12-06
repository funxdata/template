/** 链接语义类型。 */
export type link_type = 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'danger' 
  | 'warning' 
  | 'info' 
  | 'light' 
  | 'dark';

/** 链接尺寸。 */
export type link_size = 
  | 'sm' 
  | 'md' 
  | 'lg';
/** 链接元素数据。 */
export type link = {
    type:link_type
    size:link_size
    text:string 
    href:string
}

/** 按钮语义类型。 */
export type btn_type = 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'danger' 
  | 'warning' 
  | 'info' 
  | 'light' 
  | 'dark';

/** 按钮尺寸。 */
export type btn_size = 
  | 'sm' 
  | 'md' 
  | 'lg';

/** 按钮元素数据。 */
export type button = {
    btn_type:btn_type
    btn_size:btn_size
    text:string
}
