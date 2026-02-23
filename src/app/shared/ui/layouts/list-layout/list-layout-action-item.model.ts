import { ButtonSeverity } from "primeng/button"

export interface ListLayoutActionItem {
  label: string
  icon: string
  severity?: ButtonSeverity
  command: () => void
}