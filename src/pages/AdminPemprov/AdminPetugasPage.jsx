import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AdminLayout from "../../components/layout/AdminLayout";

import {
  getAdminOfficers,
  createAdminOfficer,
  updateAdminOfficer,
  deleteAdminOfficer,
  toggleAdminOfficerStatus,
} from "../../services/api";

const EMPTY_FORM = {
  nip: "",
  email: "",
  full_name: "",
  password: "",
  kode_kabupaten: "",
};

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StatusBadge({ active }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:text-xs ${
        active
          ? "bg-emerald-50 text-emerald-700"
          : "bg-slate-100 text-slate-500"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-emerald-500" : "bg-slate-400"
        }`}
      />
      {active ? "Aktif" : "Nonaktif"}
    </span>
  );
}

function FormInput({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm"
      >
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        autoComplete="off"
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#0164DD] focus:ring-4 focus:ring-blue-50 sm:px-4 sm:py-3"
      />
    </div>
  );
}

function SummaryCard({
  title,
  value,
  description,
  valueClass = "text-slate-900",
}) {
  return (
    <div className="h-full rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
      <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">
        {title}
      </p>

      <p className={`mt-1.5 text-xl font-bold sm:mt-2 sm:text-3xl ${valueClass}`}>
        {value}
      </p>

      <p className="mt-0.5 truncate text-[11px] text-slate-400 sm:mt-1 sm:text-xs">
        {description}
      </p>
    </div>
  );
}

export default function AdminPetugasPage() {
  const [officers, setOfficers] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingOfficer, setEditingOfficer] = useState(null);

  const [form, setForm] = useState({ ...EMPTY_FORM });

  const filteredOfficers = officers
    .filter((officer) => {
      const keyword = search.trim().toLowerCase();

      if (!keyword) return true;

      const haystack = [
        officer.full_name,
        officer.email,
        officer.nip,
        officer.kode_kabupaten,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(keyword);
    })
    .sort((a, b) => {
      const aKode = Number(a.kode_kabupaten ?? 0);
      const bKode = Number(b.kode_kabupaten ?? 0);

      return aKode - bKode;
    });

  // Mengambil data petugas
  async function loadOfficers() {
    try {
      setIsLoading(true);

      const data = await getAdminOfficers();
      setOfficers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Gagal mengambil petugas:", err);
      setError(err?.message || "Gagal mengambil data petugas.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadOfficers();
  }, []);

  // Mengosongkan form
  function resetForm() {
    setForm({ ...EMPTY_FORM });
    setEditingOfficer(null);
    setShowForm(false);
  }

  // Membuka form tambah petugas
  function openCreateForm() {
    setError("");
    setSuccess("");
    setForm({ ...EMPTY_FORM });
    setEditingOfficer(null);
    setShowForm(true);
  }

  // Mengisi form dengan data petugas yang dipilih
  function handleEdit(officer) {
    setError("");
    setSuccess("");

    setForm({
      nip: officer.nip || "",
      email: officer.email || "",
      full_name: officer.full_name || "",
      password: "",
      kode_kabupaten: String(officer.kode_kabupaten ?? ""),
    });

    setEditingOfficer(officer);
    setShowForm(true);
  }

  // Menangani perubahan input
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  // Menutup form
  function closeForm() {
    if (isSaving) return;
    resetForm();
  }

  // Menyimpan data petugas
  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (
      !form.nip.trim() ||
      !form.email.trim() ||
      !form.full_name.trim() ||
      !form.kode_kabupaten.trim()
    ) {
      setError("Nama, NIP, email, dan kode kabupaten wajib diisi.");
      return;
    }

    if (!editingOfficer && !form.password.trim()) {
      setError("Password wajib diisi untuk akun baru.");
      return;
    }

    const kodeKabupaten = Number(form.kode_kabupaten);

    if (!Number.isFinite(kodeKabupaten) || kodeKabupaten <= 0) {
      setError("Kode kabupaten harus berupa angka yang valid.");
      return;
    }

    const payload = {
      nip: form.nip.trim(),
      email: form.email.trim(),
      full_name: form.full_name.trim(),
      kode_kabupaten: kodeKabupaten,
    };

    // Password hanya dikirim saat diisi
    if (form.password.trim()) {
      payload.password = form.password;
    }

    try {
      setIsSaving(true);

      if (editingOfficer) {
        await updateAdminOfficer(editingOfficer.id, payload);
        setSuccess("Data petugas berhasil diperbarui.");
      } else {
        await createAdminOfficer({
          ...payload,
          password: form.password,
        });
        setSuccess("Akun Admin Pemda berhasil dibuat.");
      }

      resetForm();
      await loadOfficers();
    } catch (err) {
      console.error("Gagal menyimpan petugas:", err);
      setError(err?.message || "Gagal menyimpan data petugas.");
    } finally {
      setIsSaving(false);
    }
  }

  // Menghapus akun petugas
  async function handleDelete(officer) {
    const confirmed = window.confirm(
      `Yakin ingin menghapus akun petugas "${officer.full_name}"?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await deleteAdminOfficer(officer.id);

      setSuccess("Akun petugas berhasil dihapus.");
      await loadOfficers();
    } catch (err) {
      console.error("Gagal menghapus petugas:", err);
      setError(err?.message || "Gagal menghapus akun petugas.");
    }
  }

  // Mengaktifkan atau menonaktifkan akun petugas
  async function handleToggleStatus(officer) {
    const nextStatus = !officer.is_active;

    const confirmed = window.confirm(
      `Yakin ingin ${
        nextStatus ? "mengaktifkan" : "menonaktifkan"
      } akun ${officer.full_name}?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await toggleAdminOfficerStatus(officer.id, nextStatus);

      setSuccess(
        `Akun ${officer.full_name} berhasil ${
          nextStatus ? "diaktifkan" : "dinonaktifkan"
        }.`
      );

      await loadOfficers();
    } catch (err) {
      console.error("Gagal mengubah status:", err);
      setError(err?.message || "Gagal mengubah status petugas.");
    }
  }

  const activeCount = officers.filter((officer) => officer.is_active).length;
  const inactiveCount = officers.length - activeCount;

  return (
    <AdminLayout>
      <div className="min-h-[calc(100vh-4rem)] bg-[radial-gradient(circle_at_top_left,_rgba(1,100,221,0.14),_transparent_28%),linear-gradient(180deg,#f8fbff_0%,#eef5ff_100%)] lg:min-h-screen">
        {/* HEADER */}
        <Reveal delay={0.04}>
          <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-sm">
            <div className="px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h1 className="text-xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                    Manajemen Petugas
                  </h1>

                  <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-500 sm:mt-2 sm:text-sm sm:leading-6">
                    Kelola akun Admin Pemda yang bertugas menangani laporan di
                    setiap kabupaten/kota.
                  </p>
                </div>

                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={openCreateForm}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0164DD] to-[#1386FF] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_22px_rgba(1,100,221,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_26px_rgba(1,100,221,0.28)] active:scale-[0.99] sm:w-auto sm:rounded-2xl sm:px-5 sm:py-3"
                  >
                    <span className="text-base leading-none sm:text-lg">＋</span>
                    Tambah Petugas
                  </button>
                </div>
              </div>
            </div>
          </header>
        </Reveal>

        {/* CONTENT */}
        <div className="px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          {success && (
            <div
              role="status"
              className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 shadow-sm sm:mb-5"
            >
              <p className="text-xs font-medium text-emerald-700 sm:text-sm">
                ✓ {success}
              </p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 shadow-sm sm:mb-5"
            >
              <p className="text-xs font-medium text-red-700 sm:text-sm">
                {error}
              </p>
            </div>
          )}

          {/* HERO BANNER */}
          <Reveal delay={0.08}>
            <section className="relative mb-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A5BD6] via-[#0673E3] to-[#53A6FF] p-4 text-white shadow-[0_18px_40px_rgba(1,100,221,0.20)] sm:mb-6 sm:rounded-[28px] sm:p-7 lg:p-8">
              <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.22),_transparent_52%)]" />
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-white/10 sm:h-44 sm:w-44" />
              <div className="absolute -bottom-14 right-12 h-32 w-32 rounded-full bg-white/10 sm:right-20 sm:h-44 sm:w-44" />

              <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-5">
                <div className="max-w-2xl">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-100 sm:text-[11px]">
                    Super admin
                  </p>

                  <h2 className="mt-1.5 text-lg font-black leading-snug sm:mt-3 sm:text-2xl lg:text-3xl">
                    Kelola tim Admin Pemda dengan lebih terstruktur.
                  </h2>

                  <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-blue-100 sm:mt-3 sm:text-sm sm:leading-6">
                    Pantau data petugas, status akun, dan wilayah kerja secara
                    cepat dari satu halaman yang lebih rapi dan informatif.
                  </p>
                </div>

                <div className="flex w-fit items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 backdrop-blur-sm sm:rounded-2xl sm:px-4 sm:py-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-base font-bold shadow-inner sm:h-10 sm:w-10 sm:text-lg">
                    ↗
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.16em] text-blue-100 sm:text-[10px]">
                      Total akun
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-white sm:mt-1 sm:text-sm">
                      {officers.length} petugas
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>

          {/* SUMMARY CARDS */}
          <div className="mb-4 grid grid-cols-3 gap-2.5 sm:mb-6 sm:gap-4">
            <Reveal delay={0.1}>
              <SummaryCard
                title="Total Petugas"
                value={officers.length}
                description="Akun Admin Pemda"
              />
            </Reveal>
            <Reveal delay={0.15}>
              <SummaryCard
                title="Aktif"
                value={activeCount}
                description="Dapat masuk"
                valueClass="text-emerald-600"
              />
            </Reveal>
            <Reveal delay={0.2}>
              <SummaryCard
                title="Nonaktif"
                value={inactiveCount}
                description="Tidak aktif"
                valueClass="text-slate-500"
              />
            </Reveal>
          </div>

          {/* OFFICERS LIST SECTION */}
          <Reveal delay={0.14}>
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_35px_rgba(15,23,42,0.05)] sm:rounded-[28px]">
              {/* FILTER BAR */}
              <div className="flex flex-col gap-3 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                      Daftar Petugas
                    </h2>

                    <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                      {filteredOfficers.length} tampil
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                    Daftar akun Admin Pemda yang terdaftar pada sistem SIMPONI.
                  </p>
                </div>

                <div className="relative w-full lg:w-80">
                  <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Cari nama, email, NIP, kode..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-3.5 pr-9 text-sm text-slate-700 outline-none transition focus:border-[#0164DD] focus:bg-white focus:ring-4 focus:ring-blue-50"
                  />

                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      aria-label="Hapus pencarian"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-xs text-slate-400 hover:bg-slate-200/70 hover:text-slate-600"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {/* LOADING / EMPTY / LIST */}
              {isLoading ? (
                <div className="flex min-h-[240px] items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-[#0164DD] sm:h-10 sm:w-10" />
                    <p className="mt-3 text-xs text-slate-500 sm:mt-4 sm:text-sm">
                      Memuat data petugas...
                    </p>
                  </div>
                </div>
              ) : filteredOfficers.length === 0 ? (
                <div className="flex min-h-[240px] flex-col items-center justify-center px-5 py-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-xl text-[#0164DD] shadow-inner shadow-blue-100 sm:h-14 sm:w-14 sm:text-2xl">
                    ♙
                  </div>

                  <h3 className="mt-3.5 text-sm font-semibold text-slate-800 sm:mt-4 sm:text-base">
                    Tidak ada petugas yang cocok
                  </h3>

                  <p className="mt-1 max-w-sm text-xs text-slate-400 sm:text-sm">
                    Coba ubah kata kunci pencarian atau tambah akun baru untuk
                    wilayah lain.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      openCreateForm();
                    }}
                    className="mt-4 rounded-xl bg-[#0164DD] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0058C7] sm:mt-5 sm:text-sm"
                  >
                    Tambah Petugas
                  </button>
                </div>
              ) : (
                <>
                  {/* DESKTOP TABLE */}
                  <div className="hidden overflow-x-auto lg:block">
                    <table className="w-full min-w-[960px]">
                      <thead>
                        <tr className="border-b border-slate-100 bg-slate-50/80">
                          {[
                            "Petugas",
                            "NIP",
                            "Email",
                            "Kode Kabupaten",
                            "Status",
                            "Aksi",
                          ].map((heading) => (
                            <th
                              key={heading}
                              className="px-6 py-4 text-left text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400"
                            >
                              {heading}
                            </th>
                          ))}
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {filteredOfficers.map((officer) => (
                          <tr
                            key={officer.id}
                            className="transition hover:bg-slate-50/70"
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-[#dbeeff] font-bold text-[#0164DD] shadow-sm">
                                  {officer.full_name
                                    ?.charAt(0)
                                    ?.toUpperCase() || "P"}
                                </div>

                                <div>
                                  <p className="text-sm font-semibold text-slate-800">
                                    {officer.full_name || "-"}
                                  </p>

                                  <p className="text-xs text-slate-400">
                                    Admin Pemda
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="px-6 py-4 text-sm text-slate-600">
                              {officer.nip || "-"}
                            </td>

                            <td className="px-6 py-4 text-sm text-slate-500">
                              {officer.email || "-"}
                            </td>

                            <td className="px-6 py-4">
                              <span className="inline-flex rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                                {officer.kode_kabupaten ?? "-"}
                              </span>
                            </td>

                            <td className="px-6 py-4">
                              <StatusBadge active={officer.is_active} />
                            </td>

                            <td className="px-6 py-4">
                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleEdit(officer)}
                                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#0164DD] hover:text-[#0164DD]"
                                >
                                  Edit
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleToggleStatus(officer)}
                                  className={`whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                                    officer.is_active
                                      ? "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                                      : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                  }`}
                                >
                                  {officer.is_active
                                    ? "Nonaktifkan"
                                    : "Aktifkan"}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleDelete(officer)}
                                  className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                                >
                                  Hapus
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* MOBILE & TABLET CARDS */}
                  <div className="divide-y divide-slate-100 lg:hidden">
                    {filteredOfficers.map((officer) => (
                      <div key={officer.id} className="p-4 sm:p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-[#dbeeff] text-sm font-bold text-[#0164DD] shadow-sm">
                              {officer.full_name?.charAt(0)?.toUpperCase() ||
                                "P"}
                            </div>

                            <div className="min-w-0">
                              <p className="break-words text-sm font-bold text-slate-900">
                                {officer.full_name || "-"}
                              </p>

                              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                <span className="inline-flex rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
                                  Kab: {officer.kode_kabupaten ?? "-"}
                                </span>
                              </div>
                            </div>
                          </div>

                          <StatusBadge active={officer.is_active} />
                        </div>

                        <div className="mt-3.5 grid grid-cols-1 gap-2.5 rounded-xl bg-slate-50/80 p-3 sm:grid-cols-2">
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              NIP
                            </p>
                            <p className="mt-0.5 break-all text-xs font-medium text-slate-700">
                              {officer.nip || "-"}
                            </p>
                          </div>

                          <div className="min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Email
                            </p>
                            <p className="mt-0.5 break-all text-xs font-medium text-slate-700">
                              {officer.email || "-"}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3.5 grid grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(officer)}
                            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-center text-xs font-semibold text-slate-700 transition hover:border-[#0164DD] hover:text-[#0164DD] active:scale-[0.99]"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleStatus(officer)}
                            className={`truncate rounded-xl border px-2.5 py-2 text-center text-xs font-semibold transition active:scale-[0.99] ${
                              officer.is_active
                                ? "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                                : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            }`}
                          >
                            {officer.is_active ? "Nonaktifkan" : "Aktifkan"}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(officer)}
                            className="rounded-xl border border-red-200 bg-red-50 px-2.5 py-2 text-center text-xs font-semibold text-red-600 transition hover:bg-red-100 active:scale-[0.99]"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </section>
          </Reveal>
        </div>

        {/* MODAL FORM */}
        {showForm && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/40 p-3 backdrop-blur-sm sm:p-4"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeForm();
              }
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-petugas-title"
              className="relative z-[10000] max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-[0_24px_60px_rgba(15,23,42,0.22)] sm:rounded-[28px]"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="border-b border-slate-100 bg-gradient-to-r from-[#f4f9ff] to-white px-4 py-4 sm:px-6 sm:py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0164DD] sm:text-[11px]">
                      {editingOfficer ? "Perbarui" : "Baru"}
                    </p>
                    <h2
                      id="modal-petugas-title"
                      className="mt-1 text-lg font-bold text-slate-900 sm:mt-2 sm:text-xl"
                    >
                      {editingOfficer
                        ? "Edit Data Petugas"
                        : "Tambah Akun Petugas"}
                    </h2>
                  </div>

                  <button
                    type="button"
                    aria-label="Tutup modal"
                    onClick={closeForm}
                    disabled={isSaving}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-slate-200 disabled:opacity-50 sm:h-9 sm:w-9"
                  >
                    ×
                  </button>
                </div>

                <p className="mt-1.5 text-xs text-slate-400 sm:mt-2 sm:text-sm">
                  {editingOfficer
                    ? "Perbarui informasi akun Admin Pemda."
                    : "Buat akun baru untuk Admin Pemda."}
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4 p-4 sm:space-y-5 sm:p-6"
              >
                <FormInput
                  label="Nama Lengkap"
                  name="full_name"
                  value={form.full_name}
                  onChange={handleChange}
                  placeholder="Contoh: Petugas Garut"
                  required
                />

                <FormInput
                  label="NIP"
                  name="nip"
                  value={form.nip}
                  onChange={handleChange}
                  placeholder="Masukkan NIP petugas"
                  required
                />

                <FormInput
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="petugas@pemda.id"
                  required
                />

                <FormInput
                  label={
                    editingOfficer ? "Password Baru (Opsional)" : "Password"
                  }
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder={
                    editingOfficer
                      ? "Kosongkan jika tidak ingin mengubah password"
                      : "Masukkan password awal"
                  }
                  required={!editingOfficer}
                />

                <div>
                  <label
                    htmlFor="kode_kabupaten"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm"
                  >
                    Kode Kabupaten/Kota
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <input
                    id="kode_kabupaten"
                    type="number"
                    name="kode_kabupaten"
                    value={form.kode_kabupaten}
                    onChange={handleChange}
                    placeholder="Contoh: 3205"
                    required
                    min="1"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#0164DD] focus:ring-4 focus:ring-blue-50 sm:px-4 sm:py-3"
                  />

                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400 sm:mt-2 sm:text-xs sm:leading-5">
                    Kode ini menentukan wilayah kerja Admin Pemda.
                  </p>
                </div>

                <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end sm:gap-3">
                  <button
                    type="button"
                    onClick={closeForm}
                    disabled={isSaving}
                    className="w-full rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 sm:w-auto sm:py-3"
                  >
                    Batal
                  </button>

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="w-full rounded-xl bg-gradient-to-r from-[#0164DD] to-[#1386FF] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_25px_rgba(1,100,221,0.2)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:py-3"
                  >
                    {isSaving
                      ? "Menyimpan..."
                      : editingOfficer
                        ? "Simpan Perubahan"
                        : "Buat Akun Petugas"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}