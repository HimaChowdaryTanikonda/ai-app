type Props = {
  columns?: string[]
  rows?: Record<string, string>[]
}

export default function TableComponent({
  columns = [],
  rows = [],
}: Props) {
  return (
    <div
      className="
        overflow-auto
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
      "
    >

      <table className="w-full">

        <thead className="bg-white/10">

          <tr>

            {columns.map(
              (column) => (
                <th
                  key={column}
                  className="
                    text-left
                    p-4
                    text-white
                  "
                >
                  {column}
                </th>
              )
            )}

          </tr>

        </thead>

        <tbody>

          {rows.map(
            (
              row,
              index
            ) => (
              <tr
                key={index}
                className="
                  border-t
                  border-white/10
                "
              >
                {columns.map(
                  (
                    column
                  ) => (
                    <td
                      key={column}
                      className="
                        p-4
                        text-slate-300
                      "
                    >
                      {row[column]}
                    </td>
                  )
                )}
              </tr>
            )
          )}

        </tbody>

      </table>

    </div>
  )
}