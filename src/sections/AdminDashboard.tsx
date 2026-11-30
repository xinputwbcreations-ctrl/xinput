import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Clock3,
  Inbox,
  LogOut,
  Mail,
  MessageSquareText,
  Phone,
  Search,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { supabase } from "../lib/supabase";

const ADMIN_USER_ID = "e5b7fab0-55cf-46dc-9411-125844404014";

type EnquiryStatus =
  | "new"
  | "contacted"
  | "in_progress"
  | "completed"
  | "archived";

type Enquiry = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string | null;
  business_name: string | null;
  service: string;
  budget: string | null;
  message: string;
  status: EnquiryStatus;
};

const STATUS_OPTIONS: { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in_progress", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "archived", label: "Archived" },
];

const statusStyles: Record<EnquiryStatus, string> = {
  new: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
  contacted: "border-blue-400/30 bg-blue-400/10 text-blue-200",
  in_progress: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  completed: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  archived: "border-white/10 bg-white/5 text-white/45",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function StatusBadge({ status }: { status: EnquiryStatus }) {
  const label = STATUS_OPTIONS.find((item) => item.value === status)?.label ?? status;
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {label}
    </span>
  );
}

export default function AdminDashboard() {
  const [sessionChecked, setSessionChecked] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [pageError, setPageError] = useState("");
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const initialise = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (!mounted) return;

      if (error) setPageError(error.message);
      setUserId(data.session?.user.id ?? null);
      setSessionChecked(true);
    };

    void initialise();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setUserId(session?.user.id ?? null);
      setPageError("");
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (userId !== ADMIN_USER_ID) {
      setEnquiries([]);
      setSelected(null);
      return;
    }

    let cancelled = false;

    const loadEnquiries = async () => {
      setDataLoading(true);
      setPageError("");

      const { data, error } = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (cancelled) return;

      if (error) {
        setPageError(error.message);
      } else {
        const rows = (data ?? []) as Enquiry[];
        setEnquiries(rows);
        setSelected((current) =>
          current ? rows.find((row) => row.id === current.id) ?? null : null
        );
      }

      setDataLoading(false);
    };

    void loadEnquiries();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const filteredEnquiries = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return enquiries.filter((item) => {
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      const matchesSearch =
        !query ||
        [
          item.name,
          item.email,
          item.business_name ?? "",
          item.service,
          item.message,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [enquiries, searchTerm, statusFilter]);

  const stats = useMemo(
    () => ({
      total: enquiries.length,
      fresh: enquiries.filter((item) => item.status === "new").length,
      active: enquiries.filter((item) => item.status === "in_progress").length,
      completed: enquiries.filter((item) => item.status === "completed").length,
    }),
    [enquiries]
  );

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginLoading(true);
    setPageError("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) setPageError(error.message);
    setLoginLoading(false);
  }

  async function handleLogout() {
    setPageError("");
    const { error } = await supabase.auth.signOut();
    if (error) setPageError(error.message);
    else {
      setPassword("");
      setSelected(null);
    }
  }

  async function updateStatus(id: string, status: EnquiryStatus) {
    setSavingId(id);
    setPageError("");

    const { error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id);

    if (error) {
      setPageError(error.message);
    } else {
      setEnquiries((current) =>
        current.map((item) => (item.id === id ? { ...item, status } : item))
      );
      setSelected((current) =>
        current?.id === id ? { ...current, status } : current
      );
    }

    setSavingId(null);
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/10";

  if (!sessionChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080d12] text-white">
        <div className="flex items-center gap-3 text-sm text-white/60">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
          Checking secure session…
        </div>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080d12] px-5 py-12 text-white">
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-cyan-400/10 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />

        <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#0d151d]/90 p-7 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-9">
          <a
            href="#"
            className="mb-9 inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-cyan-200"
          >
            <ArrowLeft size={14} /> Back to Xinput
          </a>

          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
            <ShieldCheck size={23} />
          </div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
            Xinput / Private
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Admin sign in</h1>
          <p className="mt-3 text-sm leading-6 text-white/50">
            Sign in with the administrator account to manage incoming project
            enquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <label className="block space-y-2">
              <span className="text-xs font-medium text-white/65">Email address</span>
              <input
                className={inputClass}
                type="email"
                autoComplete="username"
                placeholder="admin@yourdomain.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            <label className="block space-y-2">
              <span className="text-xs font-medium text-white/65">Password</span>
              <input
                className={inputClass}
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>

            {pageError && (
              <p className="rounded-xl border border-rose-400/20 bg-rose-400/10 px-3 py-2.5 text-xs leading-5 text-rose-200">
                {pageError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-4 py-3.5 text-sm font-semibold text-[#071016] transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loginLoading ? "Signing in…" : "Sign in securely"}
              {!loginLoading && <ShieldCheck size={16} />}
            </button>
          </form>
          <p className="mt-6 text-center text-[11px] leading-5 text-white/30">
            Restricted access · Protected by Supabase authentication and database
            policies
          </p>
        </div>
      </div>
    );
  }

  if (userId !== ADMIN_USER_ID) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080d12] px-5 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0d151d] p-8 text-center">
          <ShieldCheck className="mx-auto mb-4 text-amber-200" size={30} />
          <h1 className="text-xl font-semibold">Access not authorised</h1>
          <p className="mt-2 text-sm leading-6 text-white/50">
            This account is signed in, but it is not registered as the Xinput
            administrator.
          </p>
          <button
            onClick={() => void handleLogout()}
            className="mt-6 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-white/75 transition hover:bg-white/5"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080d12] text-white">
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#080d12]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
              <Activity size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide">XINPUT</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                Admin workspace
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-white/40 sm:block">
              {email || "Administrator"}
            </span>
            <a
              href="#"
              className="hidden items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/60 transition hover:bg-white/5 sm:inline-flex"
            >
              <ArrowLeft size={13} /> View website
            </a>
            <button
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70 transition hover:border-rose-300/30 hover:text-rose-200"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 sm:py-10">
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
            Overview
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Enquiry dashboard
              </h1>
              <p className="mt-2 text-sm text-white/45">
                Review leads and keep every project conversation moving.
              </p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="rounded-xl border border-white/10 px-3.5 py-2.5 text-xs text-white/65 transition hover:bg-white/5"
            >
              Refresh data
            </button>
          </div>
        </div>

        {pageError && (
          <div className="mb-6 flex items-start gap-2 rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
            <X size={16} className="mt-0.5 shrink-0" />
            <span>{pageError}</span>
          </div>
        )}

        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total enquiries",
              value: stats.total,
              icon: Inbox,
              note: "All submitted enquiries",
            },
            {
              label: "New enquiries",
              value: stats.fresh,
              icon: Clock3,
              note: "Awaiting first response",
            },
            {
              label: "In progress",
              value: stats.active,
              icon: BriefcaseBusiness,
              note: "Currently being worked on",
            },
            {
              label: "Completed",
              value: stats.completed,
              icon: Check,
              note: "Marked as completed",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/45">{card.label}</span>
                  <Icon size={17} className="text-cyan-200/75" />
                </div>
                <p className="mt-4 text-3xl font-semibold tabular-nums">
                  {card.value}
                </p>
                <p className="mt-1 text-[11px] text-white/35">{card.note}</p>
              </div>
            );
          })}
        </section>

        <section className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_390px]">
          <div className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025]">
            <div className="border-b border-white/[0.07] p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-semibold">Client enquiries</h2>
                  <p className="mt-1 text-xs text-white/40">
                    {filteredEnquiries.length} result
                    {filteredEnquiries.length === 1 ? "" : "s"}
                  </p>
                </div>
                {dataLoading && (
                  <span className="text-xs text-cyan-200/70">Updating…</span>
                )}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative min-w-0 flex-1">
                  <Search
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30"
                  />
                  <input
                    className={`${inputClass} pl-10`}
                    placeholder="Search name, email, service…"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                  />
                </div>
                <div className="relative sm:w-48">
                  <select
                    className={`${inputClass} appearance-none pr-9`}
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                  >
                    <option value="all" className="bg-[#0d151d]">All statuses</option>
                    {STATUS_OPTIONS.map((status) => (
                      <option
                        key={status.value}
                        value={status.value}
                        className="bg-[#0d151d]"
                      >
                        {status.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/35"
                  />
                </div>
              </div>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <Inbox className="mx-auto mb-3 text-white/20" size={28} />
                <p className="text-sm text-white/65">
                  {dataLoading ? "Loading enquiries…" : "No enquiries found"}
                </p>
                <p className="mt-1 text-xs text-white/35">
                  New contact form submissions will appear here.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {filteredEnquiries.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelected(item)}
                    className={`grid w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.035] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center ${
                      selected?.id === item.id ? "bg-cyan-300/[0.06]" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate text-sm font-medium">
                          {item.name}
                        </span>
                        <StatusBadge status={item.status} />
                      </div>
                      <p className="mt-1 truncate text-xs text-white/45">
                        {item.business_name || item.email}
                        {item.business_name ? ` · ${item.email}` : ""}
                      </p>
                      <p className="mt-2 truncate text-xs text-white/60">
                        {item.service}
                        <span className="px-2 text-white/20">/</span>
                        {item.message}
                      </p>
                    </div>
                    <span className="text-[11px] text-white/35 sm:text-right">
                      {formatDate(item.created_at)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <aside className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">
            {selected ? (
              <div>
                <div className="flex items-start justify-between border-b border-white/[0.07] p-5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
                      Enquiry details
                    </p>
                    <h2 className="mt-2 text-lg font-semibold">{selected.name}</h2>
                    <p className="mt-1 text-xs text-white/40">
                      Received {formatDate(selected.created_at)}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    aria-label="Close enquiry details"
                    className="rounded-lg p-1.5 text-white/40 transition hover:bg-white/5 hover:text-white"
                  >
                    <X size={17} />
                  </button>
                </div>

                <div className="space-y-5 p-5">
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <Mail size={15} className="mt-0.5 shrink-0 text-cyan-200/70" />
                      <a
                        href={`mailto:${selected.email}`}
                        className="break-all text-white/75 hover:text-cyan-200"
                      >
                        {selected.email}
                      </a>
                    </div>
                    {selected.phone && (
                      <div className="flex items-center gap-3">
                        <Phone size={15} className="shrink-0 text-cyan-200/70" />
                        <a
                          href={`tel:${selected.phone}`}
                          className="text-white/75 hover:text-cyan-200"
                        >
                          {selected.phone}
                        </a>
                      </div>
                    )}
                    {selected.business_name && (
                      <div className="flex items-center gap-3">
                        <UserRound
                          size={15}
                          className="shrink-0 text-cyan-200/70"
                        />
                        <span className="text-white/75">
                          {selected.business_name}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="rounded-xl border border-white/[0.07] bg-black/10 p-4">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">
                      Service
                    </p>
                    <p className="mt-1.5 text-sm text-white/85">{selected.service}</p>
                    {selected.budget && (
                      <>
                        <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-white/35">
                          Budget
                        </p>
                        <p className="mt-1.5 text-sm text-white/85">
                          {selected.budget}
                        </p>
                      </>
                    )}
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/35">
                      <MessageSquareText size={13} /> Project message
                    </div>
                    <p className="whitespace-pre-wrap text-sm leading-6 text-white/70">
                      {selected.message}
                    </p>
                  </div>

                  <div className="border-t border-white/[0.07] pt-4">
                    <label className="mb-2 block text-xs font-medium text-white/55">
                      Update enquiry status
                    </label>
                    <div className="relative">
                      <select
                        className={`${inputClass} appearance-none pr-9`}
                        value={selected.status}
                        disabled={savingId === selected.id}
                        onChange={(event) =>
                          void updateStatus(
                            selected.id,
                            event.target.value as EnquiryStatus
                          )
                        }
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option
                            key={status.value}
                            value={status.value}
                            className="bg-[#0d151d]"
                          >
                            {status.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={15}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/35"
                      />
                    </div>
                    {savingId === selected.id && (
                      <p className="mt-2 text-[11px] text-cyan-200/70">
                        Saving status…
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="px-6 py-16 text-center">
                <MessageSquareText
                  className="mx-auto mb-3 text-white/20"
                  size={27}
                />
                <h3 className="text-sm font-medium text-white/65">
                  Select an enquiry
                </h3>
                <p className="mx-auto mt-1 max-w-[230px] text-xs leading-5 text-white/35">
                  Choose a client enquiry to view their details and update its
                  status.
                </p>
              </div>
            )}
          </aside>
        </section>

        <p className="mt-8 text-center text-[10px] tracking-wide text-white/25">
          XINPUT ADMIN · PRIVATE WORKSPACE · DATA SECURED BY SUPABASE ROW LEVEL SECURITY
        </p>
      </main>
    </div>
  );
}
