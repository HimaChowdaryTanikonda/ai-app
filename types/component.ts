export interface BaseComponent {
  type: string
  id?: string

  label?: string
  placeholder?: string

  text?: string

  title?: string
  value?: string

  columns?: string[] | number
  rows?: Record<
    string,
    string
  >[]

  children?: ComponentConfig[]
}

export interface InputComponentConfig
  extends BaseComponent {
  type: "input"
  label?: string
  placeholder?: string
}

export interface ButtonComponentConfig
  extends BaseComponent {
  type: "button"
  text?: string
}

export interface StatsCardConfig
  extends BaseComponent {
  type: "stats"
  title?: string
  value?: string
}

export interface TableComponentConfig
  extends BaseComponent {
  type: "table"
  columns?: string[]
  rows?: Record<string, string>[]
}

export interface LayoutGridConfig
  extends BaseComponent {
  type: "layoutGrid"
  columns?: number
  children?: ComponentConfig[]
}

export type ComponentConfig =
  | InputComponentConfig
  | ButtonComponentConfig
  | StatsCardConfig
  | TableComponentConfig
  | LayoutGridConfig
  | BaseComponent