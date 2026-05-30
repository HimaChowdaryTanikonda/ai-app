import InputComponent from "@/components/dynamic/InputComponent"
import ButtonComponent from "@/components/dynamic/ButtonComponent"
import StatsCard from "@/components/dynamic/StatsCard"
import TableComponent from "@/components/dynamic/TableComponent"
import LayoutGrid from "@/components/dynamic/LayoutGrid"
import UnknownComponent from "@/components/dynamic/UnknownComponent"

export const componentRegistry = {
  input: InputComponent,

  button: ButtonComponent,

  stats: StatsCard,

  table: TableComponent,

  layoutGrid: LayoutGrid,

  unknown: UnknownComponent,
}