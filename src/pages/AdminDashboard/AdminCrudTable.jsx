import { useMemo, useState } from 'react'
import { ArrowUpDown, Download, Eye, Pencil, Plus, Trash2 } from 'lucide-react'
import SearchBar from '../../components/common/SearchBar'
import FilterDropdown from '../../components/common/FilterDropdown'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import InputField from '../../components/common/InputField'
import { exportCsv } from '../../utils/helpers'

export default function AdminCrudTable({
  title,
  subtitle,
  rows = [],
  columns = [],
  fields = [],
  filterKey,
  filterOptions = [],
  onAdd,
  onUpdate,
  onDelete,
  exportName,
  addLabel = 'Add New',
  disableAdd = false,
}) {
  const [search, setSearch] = useState('')
  const [filterVal, setFilterVal] = useState('All')
  const [sortCol, setSortCol] = useState(null)
  const [sortDir, setSortDir] = useState('asc')

  const [modalMode, setModalMode] = useState(null) // 'add' | 'edit' | 'view'
  const [activeRow, setActiveRow] = useState(null)
  const [formState, setFormState] = useState({})
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(() => {
    let list = rows.filter((row) => {
      const matchFilter = !filterKey || filterVal === 'All' || String(row[filterKey]) === filterVal
      const matchSearch =
        !search.trim() ||
        Object.values(row).some((val) => String(val ?? '').toLowerCase().includes(search.toLowerCase()))
      return matchFilter && matchSearch
    })
    if (sortCol) {
      list = [...list].sort((a, b) => {
        const av = String(a[sortCol] ?? '')
        const bv = String(b[sortCol] ?? '')
        const numA = Number(av)
        const numB = Number(bv)
        const cmp = !Number.isNaN(numA) && !Number.isNaN(numB) && av !== '' && bv !== ''
          ? numA - numB
          : av.localeCompare(bv)
        return sortDir === 'asc' ? cmp : -cmp
      })
    }
    return list
  }, [rows, search, filterKey, filterVal, sortCol, sortDir])

  const openAdd = () => {
    const defaults = {}
    fields.forEach((f) => {
      defaults[f.key] = f.defaultValue ?? (f.options?.[0]?.value ?? f.options?.[0] ?? '')
    })
    setFormState(defaults)
    setActiveRow(null)
    setModalMode('add')
  }

  const openEdit = (row) => {
    const next = {}
    fields.forEach((f) => {
      next[f.key] = row[f.key] ?? ''
    })
    setFormState(next)
    setActiveRow(row)
    setModalMode('edit')
  }

  const openView = (row) => {
    setActiveRow(row)
    setModalMode('view')
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (modalMode === 'add') onAdd?.(formState)
    if (modalMode === 'edit' && activeRow) onUpdate?.(activeRow.id, formState)
    setModalMode(null)
  }

  const toggleSort = (key) => {
    if (sortCol === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortCol(key)
      setSortDir('asc')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-extrabold uppercase text-white">{title}</h2>
          {subtitle && <p className="text-xs text-zinc-400 mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {exportName && (
            <Button
              variant="secondary"
              size="sm"
              icon={Download}
              onClick={() => exportCsv(exportName, filtered)}
            >
              Export CSV
            </Button>
          )}
          {!disableAdd && onAdd && (
            <Button variant="crimson" size="sm" icon={Plus} onClick={openAdd}>
              {addLabel}
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder={`Search ${title.toLowerCase()}...`} />
        </div>
        {filterKey && filterOptions.length > 0 && (
          <FilterDropdown
            label="Filter"
            value={filterVal}
            onChange={setFilterVal}
            options={filterOptions.map((o) => ({ value: o, label: o === 'All' ? 'All Records' : o }))}
            className="sm:w-52"
          />
        )}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/8 bg-[#141414]">
        <table className="w-full min-w-[700px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10 bg-[#0f0f0f] text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort(col.key)}
                    className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
                  >
                    {col.label}
                    <ArrowUpDown className="w-3 h-3 opacity-60" />
                  </button>
                </th>
              ))}
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/6 text-sm">
            {filtered.map((row) => (
              <tr key={row.id} className="hover:bg-white/[0.025] transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3.5 text-zinc-200 align-middle">
                    {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '—')}
                  </td>
                ))}
                <td className="px-4 py-3.5 text-right align-middle">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openView(row)}
                      title="View"
                      aria-label="View record"
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/12 text-zinc-300 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    {onUpdate && fields.length > 0 && (
                      <button
                        type="button"
                        onClick={() => openEdit(row)}
                        title="Edit"
                        aria-label="Edit record"
                        className="p-1.5 rounded-lg bg-[#C6FF00]/10 hover:bg-[#C6FF00]/20 text-[#C6FF00] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(row)}
                        title="Delete"
                        aria-label="Delete record"
                        className="p-1.5 rounded-lg bg-[#F44336]/12 hover:bg-[#F44336]/25 text-[#F44336] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr>
                <td colSpan={columns.length + 1} className="px-4 py-10 text-center text-zinc-500 text-sm">
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalMode === 'add' || modalMode === 'edit'}
        onClose={() => setModalMode(null)}
        title={modalMode === 'add' ? addLabel : `Edit ${title.replace(/s$/, '')}`}
        subtitle="Changes persist immediately to local demo storage"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map((field) => (
              <InputField
                key={field.key}
                label={field.label}
                type={field.type || 'text'}
                as={field.as || 'input'}
                options={field.options || []}
                required={field.required !== false}
                value={formState[field.key] ?? ''}
                className={field.fullWidth ? 'sm:col-span-2' : ''}
                onChange={(e) => setFormState((prev) => ({ ...prev, [field.key]: e.target.value }))}
              />
            ))}
          </div>
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/8">
            <Button variant="secondary" onClick={() => setModalMode(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="crimson">
              {modalMode === 'add' ? 'Create Record' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* View Modal */}
      <Modal
        isOpen={modalMode === 'view'}
        onClose={() => setModalMode(null)}
        title="Record Details"
        footer={<Button variant="secondary" onClick={() => setModalMode(null)}>Close</Button>}
      >
        {activeRow && (
          <div className="space-y-2.5 text-sm">
            {Object.entries(activeRow)
              .filter(([k]) => !['imageKey', 'social', 'highlights', 'notIncluded', 'features'].includes(k))
              .map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-4 border-b border-white/6 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">{k}</span>
                  <span className="text-zinc-200 text-right max-w-[65%] break-words">
                    {Array.isArray(v) ? v.join(', ') : String(v ?? '—')}
                  </span>
                </div>
              ))}
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Confirm Deletion"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="crimson"
              onClick={() => {
                onDelete?.(deleteTarget.id)
                setDeleteTarget(null)
              }}
            >
              Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-zinc-300">
          Are you sure you want to remove this record from local demo storage? This action cannot be undone unless you reset demo data in Settings.
        </p>
      </Modal>
    </div>
  )
}
