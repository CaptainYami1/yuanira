import { useMemo, useState } from 'react'
import { Eye, Pencil, Plus, Search, Trash2, X } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PageHeader } from '../../components/ui/PageHeader'
import { Pagination } from '../../components/ui/Pagination'
import { Panel } from '../../components/ui/Panel'
import { adminRoles, adminStatusVariant, type AdminRole, type AdminStatus, type AdminUser } from './adminTypes'

const PAGE_SIZE = 7

const seedAdmins: AdminUser[] = [
  {
    id: 'adm-1',
    name: 'Tunde Adeyemi',
    email: 'tunde@yuanira.com',
    role: 'Super admin',
    status: 'Active',
    createdAt: '12 Jan, 2026',
  },
  {
    id: 'adm-2',
    name: 'Adesola Solarin',
    email: 'adesola@yuanira.com',
    role: 'Desk admin',
    status: 'Active',
    createdAt: '3 Feb, 2026',
  },
  {
    id: 'adm-3',
    name: 'Ngozi Bello',
    email: 'ngozi@yuanira.com',
    role: 'Viewer',
    status: 'Suspended',
    createdAt: '18 Mar, 2026',
  },
]

type Draft = {
  name: string
  email: string
  role: AdminRole
  status: AdminStatus
}

const emptyDraft: Draft = {
  name: '',
  email: '',
  role: 'Desk admin',
  status: 'Active',
}

type Mode = 'list' | 'create' | 'view' | 'edit'

export default function AdminUsers() {
  const [admins, setAdmins] = useState<AdminUser[]>(seedAdmins)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [mode, setMode] = useState<Mode>('list')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const [notice, setNotice] = useState('')

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return admins
    return admins.filter(
      (admin) =>
        admin.name.toLowerCase().includes(needle) ||
        admin.email.toLowerCase().includes(needle) ||
        admin.role.toLowerCase().includes(needle),
    )
  }, [admins, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
  const selected = admins.find((admin) => admin.id === selectedId) ?? null

  const openCreate = () => {
    setDraft(emptyDraft)
    setSelectedId(null)
    setMode('create')
    setNotice('')
  }

  const openView = (admin: AdminUser) => {
    setSelectedId(admin.id)
    setMode('view')
    setNotice('')
  }

  const openEdit = (admin: AdminUser) => {
    setSelectedId(admin.id)
    setDraft({
      name: admin.name,
      email: admin.email,
      role: admin.role,
      status: admin.status,
    })
    setMode('edit')
    setNotice('')
  }

  const closePanel = () => {
    setMode('list')
    setSelectedId(null)
    setDraft(emptyDraft)
  }

  const saveAdmin = () => {
    if (!draft.name.trim() || !draft.email.trim()) {
      setNotice('Name and email are required.')
      return
    }

    if (mode === 'create') {
      const created: AdminUser = {
        id: `adm-${Date.now()}`,
        name: draft.name.trim(),
        email: draft.email.trim(),
        role: draft.role,
        status: draft.status,
        createdAt: 'Just now',
      }
      setAdmins((previous) => [created, ...previous])
      setSelectedId(created.id)
      setMode('view')
      setNotice('Admin account created.')
      return
    }

    if (mode === 'edit' && selectedId) {
      setAdmins((previous) =>
        previous.map((admin) =>
          admin.id === selectedId
            ? {
                ...admin,
                name: draft.name.trim(),
                email: draft.email.trim(),
                role: draft.role,
                status: draft.status,
              }
            : admin,
        ),
      )
      setMode('view')
      setNotice('Admin account updated.')
    }
  }

  const removeAdmin = (admin: AdminUser) => {
    const confirmed = window.confirm(`Remove ${admin.name}? They will lose desk access.`)
    if (!confirmed) return
    setAdmins((previous) => previous.filter((item) => item.id !== admin.id))
    if (selectedId === admin.id) closePanel()
    setNotice(`${admin.name} was removed.`)
  }

  return (
    <section className="grid gap-4 sm:gap-5" aria-labelledby="admin-users-title">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <PageHeader
          titleId="admin-users-title"
          title="Admin accounts"
          description="Create and manage staff who can operate the exchange desk."
        />
        <Button className="w-full sm:w-auto" startIcon={<Plus />} onClick={openCreate}>
          Create admin
        </Button>
      </div>

      <p className="rounded-xl border border-border bg-surface px-3 py-2 text-sm empty:sr-only" role="status">
        {notice}
      </p>

      <div
        className={`grid gap-4 lg:items-start ${
          mode === 'list' ? '' : 'lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.9fr)]'
        }`}
      >
        <Panel className="overflow-hidden" contentClassName="grid gap-4">
          <label className="relative w-full max-w-sm">
            <span className="sr-only">Search admins</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              placeholder="Search name, email, or role"
              className="h-11 w-full rounded-xl border border-border bg-surface-soft pr-3 pl-10 text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
          </label>

          <div className="overflow-hidden rounded-xl border border-border">
            <div className="overflow-x-auto overscroll-x-contain">
              <table className="min-w-[48rem] w-full border-collapse text-left text-sm">
                <thead className="bg-surface-soft">
                  <tr className="text-[0.7rem] font-semibold tracking-wide text-text-muted uppercase">
                    <th className="px-4 py-3 font-semibold">Name</th>
                    <th className="px-4 py-3 font-semibold">Role</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Created</th>
                    <th className="px-4 py-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pageItems.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-12 text-center text-sm text-text-muted">
                        No admin accounts match your search.
                      </td>
                    </tr>
                  ) : (
                    pageItems.map((admin) => (
                      <tr
                        key={admin.id}
                        className={`border-t border-border transition-colors hover:bg-secondary/50 ${
                          selectedId === admin.id ? 'bg-secondary/40' : ''
                        }`}
                      >
                        <td className="px-4 py-3.5">
                          <div className="grid gap-0.5">
                            <p className="font-semibold text-text">{admin.name}</p>
                            <p className="text-xs text-text-muted">{admin.email}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-text">{admin.role}</td>
                        <td className="px-4 py-3.5">
                          <Badge variant={adminStatusVariant[admin.status]}>{admin.status}</Badge>
                        </td>
                        <td className="px-4 py-3.5 text-text-muted">{admin.createdAt}</td>
                        <td className="px-4 py-3.5">
                          <div className="flex justify-end gap-1.5">
                            <Button
                              variant="secondary"
                              size="icon"
                              className="rounded-full"
                              aria-label={`View ${admin.name}`}
                              startIcon={<Eye />}
                              onClick={() => openView(admin)}
                            />
                            <Button
                              variant="secondary"
                              size="icon"
                              className="rounded-full"
                              aria-label={`Edit ${admin.name}`}
                              startIcon={<Pencil />}
                              onClick={() => openEdit(admin)}
                            />
                            <Button
                              variant="secondary"
                              size="icon"
                              className="rounded-full text-danger hover:bg-danger-bg"
                              aria-label={`Remove ${admin.name}`}
                              startIcon={<Trash2 />}
                              onClick={() => removeAdmin(admin)}
                            />
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <Pagination
            page={currentPage}
            pageSize={PAGE_SIZE}
            total={filtered.length}
            onPageChange={setPage}
          />
        </Panel>

        {mode !== 'list' && (
          <Panel className="lg:sticky lg:top-4" contentClassName="grid gap-5">
            <div className="flex items-center justify-between gap-3">
              <h2 id="admin-panel-title" className="text-base font-bold text-primary sm:text-lg">
                {mode === 'create' ? 'Create admin' : mode === 'edit' ? 'Edit admin' : 'Admin details'}
              </h2>
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full"
                aria-label="Close panel"
                startIcon={<X />}
                onClick={closePanel}
              />
            </div>

            {mode === 'view' && selected ? (
              <div className="grid gap-5">
                <dl className="grid gap-4 text-sm">
                  <div className="grid gap-1">
                    <dt className="text-text-muted">Name</dt>
                    <dd className="font-semibold text-primary">{selected.name}</dd>
                  </div>
                  <div className="grid gap-1">
                    <dt className="text-text-muted">Email</dt>
                    <dd className="font-semibold text-primary">{selected.email}</dd>
                  </div>
                  <div className="grid gap-1">
                    <dt className="text-text-muted">Role</dt>
                    <dd className="font-semibold text-primary">{selected.role}</dd>
                  </div>
                  <div className="grid gap-1">
                    <dt className="text-text-muted">Status</dt>
                    <dd>
                      <Badge variant={adminStatusVariant[selected.status]}>{selected.status}</Badge>
                    </dd>
                  </div>
                  <div className="grid gap-1">
                    <dt className="text-text-muted">Created</dt>
                    <dd className="font-semibold text-primary">{selected.createdAt}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="secondary"
                    className="min-h-10 min-w-28"
                    startIcon={<Pencil />}
                    onClick={() => openEdit(selected)}
                  >
                    Edit
                  </Button>
                  <Button
                    className="min-h-10 min-w-28 bg-danger-bg text-danger hover:bg-danger/15"
                    startIcon={<Trash2 />}
                    onClick={() => removeAdmin(selected)}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ) : (
              <form
                className="grid gap-3"
                onSubmit={(event) => {
                  event.preventDefault()
                  saveAdmin()
                }}
              >
                <Input
                  label="Full name"
                  value={draft.name}
                  onChange={(event) => setDraft((previous) => ({ ...previous, name: event.target.value }))}
                  className="h-11 rounded-xl"
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  value={draft.email}
                  onChange={(event) => setDraft((previous) => ({ ...previous, email: event.target.value }))}
                  className="h-11 rounded-xl"
                  required
                />
                <label className="grid gap-1 text-sm font-semibold">
                  Role
                  <select
                    value={draft.role}
                    onChange={(event) =>
                      setDraft((previous) => ({ ...previous, role: event.target.value as AdminRole }))
                    }
                    className="h-11 rounded-xl border border-border bg-surface px-3 text-base font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {adminRoles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1 text-sm font-semibold">
                  Status
                  <select
                    value={draft.status}
                    onChange={(event) =>
                      setDraft((previous) => ({
                        ...previous,
                        status: event.target.value as AdminStatus,
                      }))
                    }
                    className="h-11 rounded-xl border border-border bg-surface px-3 text-base font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <option value="Active">Active</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button type="submit" className="min-h-10 min-w-28">
                    {mode === 'create' ? 'Create admin' : 'Save changes'}
                  </Button>
                  <Button type="button" variant="secondary" className="min-h-10 min-w-28" onClick={closePanel}>
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </Panel>
        )}
      </div>
    </section>
  )
}
