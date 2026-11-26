import { useCallback, useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import { deleteAdminFAQ, getAdminFAQs, saveAdminFAQ } from "../../services/api";

const CATEGORIES = [
  "Alur Pelaporan",
  "Privasi & Keamanan Data",
  "Tindak Lanjut Kasus",
  "Kendala Akun",
];

const EMPTY_FORM = {
  category: CATEGORIES[0],
  question: "",
  answer: "",
  order_index: 0,
  is_active: true,
};

export default function AdminFAQPage() {
  const [faqs, setFaqs] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadFaqs = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setFaqs(await getAdminFAQs());
    } catch (requestError) {
      setError(requestError.message || "Gagal memuat FAQ.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getAdminFAQs()
      .then((items) => {
        if (active) setFaqs(items);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "Gagal memuat FAQ.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const editFaq = (faq) => {
    setForm({
      category: faq.category,
      question: faq.question,
      answer: faq.answer,
      order_index: faq.order_index,
      is_active: faq.is_active,
    });
    setEditingId(faq.id);
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await saveAdminFAQ(
        { ...form, order_index: Number(form.order_index) },
        editingId
      );
      resetForm();
      setNotice(editingId ? "FAQ berhasil diperbarui." : "FAQ berhasil ditambahkan.");
      await loadFaqs();
    } catch (requestError) {
      setError(requestError.message || "Gagal menyimpan FAQ.");
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (faq) => {
    setError("");
    setNotice("");
    try {
      await saveAdminFAQ({ ...faq, is_active: !faq.is_active }, faq.id);
      setNotice(faq.is_active ? "FAQ dipindahkan ke draf." : "FAQ dipublikasikan.");
      await loadFaqs();
    } catch (requestError) {
      setError(requestError.message || "Gagal mengubah status FAQ.");
    }
  };

  const removeFaq = async (faq) => {
    if (!window.confirm(`Hapus pertanyaan "${faq.question}"?`)) return;
    setError("");
    setNotice("");
    try {
      await deleteAdminFAQ(faq.id);
      if (editingId === faq.id) resetForm();
      setNotice("FAQ berhasil dihapus.");
      await loadFaqs();
    } catch (requestError) {
      setError(requestError.message || "Gagal menghapus FAQ.");
    }
  };

  return (
    <AdminLayout>
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-20 sm:px-8 lg:pt-10">
        <header className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Konten Pusat Bantuan
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900">
            Manajemen FAQ
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Tambahkan jawaban, atur urutan, dan simpan pertanyaan sebagai draf.
          </p>
        </header>

        {error && (
          <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {notice && (
          <div role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {notice}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900">
              {editingId ? "Edit pertanyaan" : "Tambah pertanyaan"}
            </h2>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-sm font-semibold text-slate-500 hover:text-slate-800">
                Batal edit
              </button>
            )}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Kategori
              <select
                value={form.category}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none focus:border-blue-500"
              >
                {CATEGORIES.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Urutan tampil
              <input
                type="number"
                min="0"
                required
                value={form.order_index}
                onChange={(event) => setForm({ ...form, order_index: event.target.value })}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500"
              />
            </label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
              Pertanyaan
              <input
                type="text"
                required
                minLength={5}
                maxLength={500}
                value={form.question}
                onChange={(event) => setForm({ ...form, question: event.target.value })}
                placeholder="Tulis pertanyaan yang sering diajukan"
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500"
              />
            </label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
              Jawaban
              <textarea
                required
                minLength={5}
                maxLength={10000}
                rows={5}
                value={form.answer}
                onChange={(event) => setForm({ ...form, answer: event.target.value })}
                placeholder="Jelaskan jawaban dengan ringkas dan jelas"
                className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 font-normal leading-6 outline-none focus:border-blue-500"
              />
            </label>
          </div>
          <label className="mt-5 flex w-fit cursor-pointer items-center gap-3 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(event) => setForm({ ...form, is_active: event.target.checked })}
              className="h-4 w-4 accent-blue-600"
            />
            Tampilkan ke publik (nonaktifkan untuk menyimpan sebagai draf)
          </label>
          <button
            type="submit"
            disabled={saving}
            className="mt-6 rounded-xl bg-[#0768e5] px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : editingId ? "Simpan perubahan" : "Tambah FAQ"}
          </button>
        </form>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <h2 className="font-bold text-slate-900">Daftar pertanyaan</h2>
            <span className="text-sm text-slate-500">{faqs.length} item</span>
          </div>
          {loading ? (
            <p className="p-8 text-center text-sm text-slate-500">Memuat daftar FAQ...</p>
          ) : faqs.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">Belum ada FAQ untuk dikelola.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {faqs.map((faq) => (
                <li key={faq.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {faq.category}
                      </span>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        faq.is_active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
                      }`}>
                        {faq.is_active ? "Aktif" : "Draf"}
                      </span>
                      <span className="text-xs text-slate-400">Urutan {faq.order_index}</span>
                    </div>
                    <p className="font-semibold text-slate-900">{faq.question}</p>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-500">{faq.answer}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => toggleStatus(faq)}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      {faq.is_active ? "Jadikan draf" : "Publikasikan"}
                    </button>
                    <button
                      type="button"
                      onClick={() => editFaq(faq)}
                      className="rounded-lg border border-blue-200 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFaq(faq)}
                      className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </AdminLayout>
  );
}
