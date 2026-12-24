import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ImagePlus,
  KeyRound,
  Lock,
  LogOut,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import { compressImageToWebp } from '@/utils/imageCompressor';
import {
  ARMAN_BACKUP_CREDENTIALS,
  deleteCustomReview,
  getAdminCredentials,
  getCustomReviews,
  isAdminLoggedIn,
  saveCustomReview,
  setAdminLoggedIn,
  updateAdminCredentials,
} from '@/utils/reviewStore';
import type { TestimonialItem } from '@/data/testimonialsData';
import { usePageMeta } from '@/utils/usePageMeta';

function formatKb(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function AdminPage() {
  usePageMeta({
    title: 'Admin Panel — Ms.LiyuGo',
    description: 'Halaman admin internal Ms.LiyuGo.',
    path: '/admin',
    noIndex: true,
  });
  const [loggedIn, setLoggedIn] = useState<boolean>(() => isAdminLoggedIn());
  const [creds, setCreds] = useState(() => getAdminCredentials());

  // Login form
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  // Change credentials form (prompted after first default login)
  const [showCredsEditor, setShowCredsEditor] = useState(
    () => creds.mustChangeCredentials
  );
  const [newUsername, setNewUsername] = useState(creds.username);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [credsMessage, setCredsMessage] = useState('');

  // Upload review form
  const [customReviews, setCustomReviews] = useState<TestimonialItem[]>(() =>
    getCustomReviews()
  );
  const [customerName, setCustomerName] = useState('');
  const [tag, setTag] = useState('Trusted Service');
  const [quote, setQuote] = useState('');
  const [createdAt, setCreatedAt] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [compressionStats, setCompressionStats] = useState<{
    before: number;
    after: number;
  } | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const current = getAdminCredentials();
    const inputUser = loginUser.trim();
    const isOwner =
      inputUser === current.username && loginPass === current.password;
    const isArman =
      inputUser === ARMAN_BACKUP_CREDENTIALS.username &&
      loginPass === ARMAN_BACKUP_CREDENTIALS.password;

    if (isOwner || isArman) {
      setAdminLoggedIn(true);
      setLoggedIn(true);
      setCreds(current);
      setNewUsername(current.username);
      setShowCredsEditor(isOwner && current.mustChangeCredentials);
      setLoginError('');
    } else {
      setLoginError('Username atau password salah.');
    }
  };

  const handleLogout = () => {
    setAdminLoggedIn(false);
    setLoggedIn(false);
    setLoginPass('');
  };

  const handleUpdateCredentials = (e: FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setCredsMessage('Password baru minimal 6 karakter.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setCredsMessage('Konfirmasi password belum cocok.');
      return;
    }
    const updated = updateAdminCredentials(newUsername, newPassword);
    setCreds(updated);
    setShowCredsEditor(false);
    setNewPassword('');
    setConfirmPassword('');
    setCredsMessage('Username & password berhasil diperbarui!');
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCompressing(true);
    setUploadStatus('');
    try {
      const result = await compressImageToWebp(file, 900, 0.78);
      setPreviewDataUrl(result.dataUrl);
      setCompressionStats({
        before: result.originalBytes,
        after: result.compressedBytes,
      });
    } catch (err) {
      setUploadStatus(
        err instanceof Error ? err.message : 'Gagal memproses gambar.'
      );
    } finally {
      setCompressing(false);
    }
  };

  const handleAddReview = (e: FormEvent) => {
    e.preventDefault();
    if (!previewDataUrl) {
      setUploadStatus('Pilih gambar screenshot review terlebih dahulu.');
      return;
    }
    const item: TestimonialItem = {
      id: `custom-${Date.now()}`,
      image: previewDataUrl,
      customer: customerName.trim(),
      tag: tag.trim() || 'Customer Review',
      quote: quote.trim(),
      createdAt,
      isCustom: true,
    };
    const updated = saveCustomReview(item);
    setCustomReviews(updated);
    setCustomerName('');
    setQuote('');
    setPreviewDataUrl(null);
    setCompressionStats(null);
    setUploadStatus('Review berhasil disimpan & dikompres ke WebP!');
  };

  const handleDelete = (id: string) => {
    const updated = deleteCustomReview(id);
    setCustomReviews(updated);
  };

  if (!loggedIn) {
    return (
      <div className="py-14 sm:py-20">
        <div className="mx-auto max-w-md px-4">
          <div className="rounded-3xl border border-pink-border bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-soft text-pink">
                <Lock className="h-5 w-5" />
              </span>
              <div>
                <h1 className="font-display text-2xl font-bold text-cocoa">
                  Admin Ms.LiyuGo
                </h1>
                <p className="text-xs text-cocoa-muted">
                  Masuk untuk upload review pelanggan
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-cocoa">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  placeholder="Masukkan username"
                  className="w-full rounded-2xl border border-pink-border bg-cream-soft px-4 py-3 text-sm text-cocoa outline-none focus:border-pink focus:ring-2 focus:ring-pink-soft"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-cocoa">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full rounded-2xl border border-pink-border bg-cream-soft px-4 py-3 text-sm text-cocoa outline-none focus:border-pink focus:ring-2 focus:ring-pink-soft"
                />
              </div>

              {loginError && (
                <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-pink px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-pink-hover"
              >
                Masuk ke Dashboard
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-pink-border bg-white p-5 shadow-xs">
          <div>
            <span className="inline-block rounded-full bg-pink-soft px-3 py-0.5 text-xs font-bold text-pink">
              Admin Panel • @{creds.username}
            </span>
            <h1 className="font-display mt-1 text-2xl font-bold text-cocoa">
              Kelola &amp; Upload Review Pelanggan
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setShowCredsEditor((prev) => !prev);
                setCredsMessage('');
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-pink-border bg-cream-soft px-4 py-2 text-xs font-semibold text-cocoa hover:bg-pink-soft hover:text-pink"
            >
              <KeyRound className="h-3.5 w-3.5" />
              Ubah Akun
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-pink-border bg-white px-4 py-2 text-xs font-semibold text-cocoa-muted hover:text-rose-600"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>
        </div>

        {/* Prompt Ganti Username & Password Default */}
        {showCredsEditor && (
          <div className="rounded-3xl border-2 border-amber-300 bg-yellow-soft/60 p-6 shadow-xs">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <h2 className="font-display text-lg font-bold text-cocoa">
                  {creds.mustChangeCredentials
                    ? 'Wajib Ganti Password Default'
                    : 'Perbarui Akun Admin'}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-cocoa-muted">
                  Demi keamanan, silakan ganti password default dengan password baru.
                  Username bersifat <strong className="text-cocoa">opsional</strong> (boleh
                  tetap pakai <code>{creds.username}</code> atau diganti).
                </p>
              </div>
            </div>

            <form
              onSubmit={handleUpdateCredentials}
              className="mt-5 grid gap-4 sm:grid-cols-3"
            >
              <div>
                <label className="mb-1 block text-xs font-bold text-cocoa">
                  Username (Opsional)
                </label>
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder={creds.username}
                  className="w-full rounded-2xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-pink"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-cocoa">
                  Password Baru (Min. 6 karakter)
                </label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Password baru"
                  className="w-full rounded-2xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-pink"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-cocoa">
                  Ulangi Password Baru
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi password"
                  className="w-full rounded-2xl border border-amber-200 bg-white px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-pink"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:col-span-3">
                <button
                  type="submit"
                  className="rounded-full bg-pink px-5 py-2.5 text-xs font-bold text-white hover:bg-pink-hover"
                >
                  Simpan Akun Baru
                </button>
                {credsMessage && (
                  <span className="text-xs font-semibold text-amber-900">
                    {credsMessage}
                  </span>
                )}
              </div>
            </form>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Upload Form */}
          <form
            onSubmit={handleAddReview}
            className="space-y-4 rounded-3xl border border-pink-border bg-white p-6 shadow-xs lg:col-span-6"
          >
            <div className="flex items-center gap-2.5">
              <ImagePlus className="h-5 w-5 text-pink" />
              <h2 className="font-display text-xl font-bold text-cocoa">
                Upload Review Baru
              </h2>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-cocoa">
                Screenshot Review (Otomatis Kompres ke WebP)
              </label>
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-pink-border bg-cream-soft p-5 text-center transition-colors hover:border-pink hover:bg-pink-soft/30">
                <Upload className="h-6 w-6 text-pink" />
                <span className="mt-2 text-xs font-semibold text-cocoa">
                  {compressing
                    ? 'Mengompres gambar ke WebP...'
                    : 'Klik untuk pilih gambar (JPG/PNG/WebP)'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {previewDataUrl && compressionStats && (
                <div className="mt-3 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3">
                  <img
                    src={previewDataUrl}
                    alt="Preview WebP"
                    className="h-16 w-12 rounded-xl object-cover"
                  />
                  <div className="text-xs text-emerald-900">
                    <p className="font-bold">Siap dalam format WebP!</p>
                    <p>
                      {formatKb(compressionStats.before)} →{' '}
                      <strong>{formatKb(compressionStats.after)}</strong>
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-cocoa">
                  Nama Customer
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Aisyah • Singapore"
                  className="w-full rounded-2xl border border-pink-border bg-cream-soft px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-pink"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-cocoa">
                  Kategori / Tag
                </label>
                <input
                  type="text"
                  required
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  placeholder="Contoh: Parfum & Fashion"
                  className="w-full rounded-2xl border border-pink-border bg-cream-soft px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-pink"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-cocoa">
                Tanggal Review
              </label>
              <input
                type="date"
                required
                value={createdAt}
                onChange={(e) => setCreatedAt(e.target.value)}
                className="w-full rounded-2xl border border-pink-border bg-cream-soft px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-pink"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-cocoa">
                Kutipan Singkat
              </label>
              <textarea
                rows={3}
                required
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Contoh: Paket sampai cepat & aman, makasih Ms.Liyu!"
                className="w-full rounded-2xl border border-pink-border bg-cream-soft px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-pink"
              />
            </div>

            {uploadStatus && (
              <p className="flex items-center gap-1.5 rounded-xl bg-pink-soft px-3 py-2 text-xs font-semibold text-pink">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {uploadStatus}
              </p>
            )}

            <button
              type="submit"
              disabled={compressing}
              className="w-full rounded-full bg-pink px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-pink-hover disabled:opacity-50"
            >
              Simpan &amp; Tampilkan Review
            </button>

            <p className="text-[11px] leading-relaxed text-cocoa-muted">
              Catatan: Review yang diupload di sini tersimpan di browser perangkat ini
              (<code>localStorage</code>) dalam format WebP. Untuk sinkronisasi lintas
              perangkat semua pengunjung, dapat dihubungkan ke database cloud kapan saja.
            </p>
          </form>

          {/* Uploaded List */}
          <div className="space-y-4 rounded-3xl border border-pink-border bg-white p-6 shadow-xs lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-cocoa">
                Review Tambahan ({customReviews.length})
              </h2>
              <Link
                to="/reviews"
                className="text-xs font-bold text-pink hover:underline"
              >
                Lihat Halaman Review →
              </Link>
            </div>

            {customReviews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-pink-border bg-cream-soft p-8 text-center text-sm text-cocoa-muted">
                Belum ada review yang diupload dari admin. 14 review bawaan sudah aktif di{' '}
                <Link to="/reviews" className="font-bold text-pink hover:underline">
                  /reviews
                </Link>
                .
              </div>
            ) : (
              <div className="space-y-3">
                {customReviews.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-pink-border/70 bg-cream-soft p-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.customer}
                        className="h-14 w-11 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-bold text-cocoa">
                          {item.customer}
                        </p>
                        <p className="text-[11px] font-semibold text-pink">
                          {item.tag} • {item.createdAt}
                        </p>
                        <p className="truncate text-xs text-cocoa-muted">{item.quote}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Hapus review ${item.customer}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-rose-500 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
