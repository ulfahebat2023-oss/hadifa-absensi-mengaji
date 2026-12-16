
import {
  BookOpen,
  CalendarCheck,
  Users,
  UserCheck,
  UserX,
  BookCheck,
  ChartNoAxesCombined,
  FileText,
  Settings,
  Bell,
  Search,
  ChevronRight,
  GraduationCap,
} from "lucide-react";

const stats = [
  { title: "Jumlah Siswa", value: "360", icon: Users },
  { title: "Hadir Hari Ini", value: "342", icon: UserCheck },
  { title: "Belum Hadir", value: "18", icon: UserX },
  { title: "Sudah Dinilai", value: "86", icon: BookCheck },
];

const menus = [
  { title: "Dashboard", icon: ChartNoAxesCombined },
  { title: "Data Siswa", icon: Users },
  { title: "Data Guru", icon: GraduationCap },
  { title: "Absensi Siswa", icon: CalendarCheck },
  { title: "Penilaian Mengaji", icon: BookOpen },
  { title: "Tahfidz", icon: BookCheck },
  { title: "Perkembangan", icon: ChartNoAxesCombined },
  { title: "Laporan", icon: FileText },
  { title: "Pengaturan", icon: Settings },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 bg-emerald-950 p-5 text-white md:block">
          <div className="mb-10 flex items-center gap-3">
            <div className="rounded-xl bg-amber-400 p-2 text-emerald-950">
              <BookOpen size={27} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">HADIFA</h1>
              <p className="text-xs text-emerald-200">Education System</p>
            </div>
          </div>

          <p className="mb-4 text-xs uppercase text-emerald-300">
            Menu Utama
          </p>

          <nav className="space-y-2">
            {menus.map((menu, index) => {
              const Icon = menu.icon;
              return (
                <a
                  key={menu.title}
                  href="#"
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${
                    index === 0
                      ? "bg-emerald-700 text-white"
                      : "text-emerald-100 hover:bg-emerald-900"
                  }`}
                >
                  <Icon size={19} />
                  {menu.title}
                </a>
              );
            })}
          </nav>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b bg-white px-5 py-4 md:px-8">
            <div>
              <h2 className="text-lg font-bold">Dashboard</h2>
              <p className="text-xs text-slate-500">
                Sistem Absensi dan Penilaian Mengaji
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button aria-label="Cari">
                <Search size={21} />
              </button>
              <button aria-label="Notifikasi">
                <Bell size={21} />
              </button>
              <div className="rounded-full bg-emerald-100 px-3 py-2 text-sm font-bold text-emerald-900">
                Admin
              </div>
            </div>
          </header>

          <div className="p-5 md:p-8">
            <div className="mb-7">
              <h2 className="text-2xl font-bold">
                Selamat Datang di HADIFA!
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Pantau kehadiran dan perkembangan mengaji siswa.
              </p>
            </div>

            <div className="mb-8 grid grid-cols-2 gap-4 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
                  >
                    <div className="mb-4 flex justify-between">
                      <span className="text-sm text-slate-500">
                        {stat.title}
                      </span>
                      <Icon className="text-emerald-700" size={23} />
                    </div>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                );
              })}
            </div>

            <h3 className="mb-4 text-lg font-bold">Menu Cepat</h3>

            <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { name: "Isi Absensi", icon: CalendarCheck },
                { name: "Nilai Mengaji", icon: BookOpen },
                { name: "Perkembangan", icon: ChartNoAxesCombined },
                { name: "Cetak Laporan", icon: FileText },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    className="flex items-center gap-3 rounded-2xl border bg-white p-4 text-left shadow-sm hover:border-emerald-500"
                  >
                    <Icon className="text-emerald-700" size={25} />
                    <span className="text-sm font-semibold">{item.name}</span>
                    <ChevronRight className="ml-auto text-slate-400" size={17} />
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <h3 className="mb-4 font-bold">Aktivitas Sekolah</h3>
              <div className="space-y-4">
                {[
                  ["Absensi Kelas 3A", "Kehadiran siswa"],
                  ["Penilaian Kelas 4B", "Kegiatan mengaji"],
                  ["Evaluasi Tahfidz", "Perkembangan hafalan"],
                ].map(([title, detail]) => (
                  <div
                    key={title}
                    className="flex items-center justify-between border-b pb-3 last:border-0"
                  >
                    <div>
                      <p className="text-sm font-semibold">{title}</p>
                      <p className="text-xs text-slate-500">{detail}</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
                      Contoh
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-slate-400">
              HADIFA Education System © 2026
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
