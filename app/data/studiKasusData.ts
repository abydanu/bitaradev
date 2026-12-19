
export interface LocalizedText {
    id: string;
    en: string;
}

export interface StudiKasus {
    /** Masalah / kebutuhan klien (tampil di bagian "Studi Kasus"). */
    problem?: LocalizedText;
    /** Hasil nyata. Satu item = satu kartu bernomor. Kosong = bagian "Hasil" tidak tampil. */
    results?: LocalizedText[];
}

export const studiKasusData: Record<string, StudiKasus> = {
    'danu-rent-car': {
        problem: {
            id: 'Bisnis rental mobil membutuhkan halaman yang menampilkan layanan, daftar mobil, dan kontak secara ringkas, dengan konten yang mudah dikelola.',
            en: 'A car rental business needed a page that presents its services, car list and contact details concisely, with content that is easy to manage.',
        },
        results: [
            {
                id: 'Website menampilkan informasi layanan dan pilihan mobil dalam satu halaman yang terstruktur.',
                en: 'The website presents service information and available cars in one well-structured page.',
            },
            {
                id: 'Informasi bisnis dan kontak disajikan dengan jelas untuk memudahkan calon pelanggan menghubungi penyedia rental.',
                en: 'Business information and contact details are presented clearly, making it easier for prospective customers to reach the rental provider.',
            },
        ],
    },

    'sistem-pengaduan-masyarakat': {
        problem: {
            id: 'Laporan warga perlu ditampung, dikelola, dan ditindaklanjuti secara terstruktur dan transparan.',
            en: 'Citizen reports needed to be received, managed and followed up in a structured and transparent way.',
        },
        results: [
            {
                id: 'Menyediakan sistem terpusat untuk menerima dan menyimpan laporan masyarakat secara terstruktur.',
                en: 'Provides a centralized system for receiving and storing citizen reports in a structured manner.',
            },
            {
                id: 'Memudahkan petugas dalam mengelola laporan dan memantau status penanganannya.',
                en: 'Helps staff manage reports and monitor their handling status.',
            },
            {
                id: 'Membantu proses tindak lanjut laporan menjadi lebih terorganisir dan mudah dipantau.',
                en: 'Makes report follow-ups more organized and easier to monitor.',
            },
        ],
    },

    'sistem-manajemen-indibiz-telkom': {
        problem: {
            id: 'Pengelolaan data sales, paket layanan, dan input pelanggan Indibiz perlu lebih efisien dan terstruktur.',
            en: 'Managing sales data, service packages and Indibiz customer entry needed to be more efficient and structured.',
        },
        results: [
            {
                id: 'Mengintegrasikan pengelolaan data sales dan pelanggan Indibiz dalam satu dashboard.',
                en: 'Integrates Indibiz sales and customer data management into a single dashboard.',
            },
            {
                id: 'Menyediakan pengelolaan informasi paket layanan untuk mempermudah akses data.',
                en: 'Provides service package management for easier access to information.',
            },
            {
                id: 'Membantu proses input dan monitoring data pelanggan melalui antarmuka yang terstruktur.',
                en: 'Supports customer data entry and monitoring through a structured interface.',
            },
        ],
    },

    'website-booking-bus-ad-trans': {
        problem: {
            id: 'Layanan transportasi perlu menampilkan informasi armada dan keunggulan layanan, serta memudahkan pemesanan dan komunikasi antara pelanggan dan admin.',
            en: 'A transport service needed to show its fleet and service highlights, and make booking and customer-admin communication easier.',
        },
        results: [
            {
                id: 'Menyajikan informasi armada, fasilitas, dan keunggulan layanan dalam website yang informatif.',
                en: 'Presents fleet information, facilities and service highlights through an informative website.',
            },
            {
                id: 'Memudahkan pelanggan mengakses informasi perjalanan dan mengajukan pemesanan secara online.',
                en: 'Makes it easier for customers to access travel information and submit bookings online.',
            },
            {
                id: 'Menghubungkan kebutuhan pemesanan pelanggan dengan proses komunikasi bersama admin.',
                en: 'Connects customer booking requests with the communication process involving administrators.',
            },
        ],
    },

    'sistem-absensi-karyawan': {
        problem: {
            id: 'Absensi karyawan perlu dikelola secara real-time, dengan rekap kehadiran dan monitoring bulanan di satu tempat.',
            en: 'Employee attendance needed to be managed in real time, with attendance summaries and monthly monitoring in one place.',
        },
        results: [
            {
                id: 'Menyediakan pencatatan kehadiran karyawan yang terintegrasi dalam satu sistem.',
                en: 'Provides employee attendance recording through an integrated system.',
            },
            {
                id: 'Mempermudah pemantauan data kehadiran dan status absensi karyawan.',
                en: 'Simplifies monitoring employee attendance records and attendance status.',
            },
            {
                id: 'Menyajikan rekap kehadiran bulanan untuk membantu proses evaluasi dan administrasi.',
                en: 'Provides monthly attendance summaries to support evaluation and administrative processes.',
            },
        ],
    },

    'website-promosi-perumahan': {
        problem: {
            id: 'Informasi perumahan, tipe rumah, harga, dan promo perlu tampil secara visual dan mudah diakses calon pembeli.',
            en: 'Housing information, house types, prices and offers needed to be presented visually and be easy for prospective buyers to access.',
        },
        results: [
            {
                id: 'Menampilkan informasi properti, tipe rumah, dan harga dalam satu platform yang mudah diakses.',
                en: 'Displays property information, house types and prices on one accessible platform.',
            },
            {
                id: 'Menyajikan foto dan informasi perumahan secara visual untuk membantu calon pembeli mengenal properti.',
                en: 'Presents housing photos and information visually to help prospective buyers explore the properties.',
            },
            {
                id: 'Mempermudah calon pembeli menemukan informasi promo dan menghubungi pihak pemasaran.',
                en: 'Helps prospective buyers find promotional offers and contact the sales team.',
            },
        ],
    },

    'website-rental-mobil': {
        problem: {
            id: 'Bisnis rental mobil membutuhkan website profesional yang menampilkan layanan, daftar mobil, harga sewa, dan kontak, dengan konten yang mudah dikelola.',
            en: 'A car rental business needed a professional website showing services, the car list, rental prices and contact details, with content that is easy to manage.',
        },
        results: [
            {
                id: 'Membangun website profesional yang menyajikan layanan dan pilihan kendaraan secara terstruktur.',
                en: 'Builds a professional website presenting services and vehicle options in a structured layout.',
            },
            {
                id: 'Memudahkan pelanggan membandingkan pilihan kendaraan dan melihat informasi harga sewa.',
                en: 'Makes it easier for customers to compare vehicle options and view rental prices.',
            },
            {
                id: 'Menyediakan akses informasi kontak untuk mempermudah pelanggan melakukan konsultasi dan pemesanan.',
                en: 'Provides contact information to make customer inquiries and bookings easier.',
            },
        ],
    },

    'website-klinik-kesehatan': {
        problem: {
            id: 'Pasien perlu mudah menemukan layanan medis, profil dokter, jadwal praktik, dan kontak klinik.',
            en: 'Patients needed to easily find medical services, doctor profiles, practice schedules and clinic contact details.',
        },
        results: [
            {
                id: 'Menyajikan informasi layanan kesehatan dan fasilitas klinik dalam satu website.',
                en: 'Presents healthcare services and clinic facilities through a single website.',
            },
            {
                id: 'Memudahkan pasien mengenal profil dokter dan melihat jadwal praktik yang tersedia.',
                en: 'Helps patients explore doctor profiles and view available practice schedules.',
            },
            {
                id: 'Mempermudah akses informasi lokasi dan kontak klinik bagi calon pasien.',
                en: 'Makes clinic location and contact information more accessible to prospective patients.',
            },
        ],
    },

    'website-travel-tour': {
        problem: {
            id: 'Pelanggan perlu melihat paket wisata, harga, dan galeri foto, lalu memesan lewat formulir.',
            en: 'Customers needed to see tour packages, prices and a photo gallery, then book through a form.',
        },
        results: [
            {
                id: 'Menampilkan berbagai pilihan paket wisata beserta informasi harga dan detail perjalanan.',
                en: 'Displays various tour packages along with pricing and trip details.',
            },
            {
                id: 'Menyediakan galeri foto untuk memberikan gambaran destinasi wisata kepada calon pelanggan.',
                en: 'Provides a photo gallery to give prospective customers a visual overview of travel destinations.',
            },
            {
                id: 'Mengintegrasikan formulir pemesanan untuk mempermudah pelanggan mengajukan reservasi.',
                en: 'Integrates a booking form to make it easier for customers to submit reservations.',
            },
        ],
    },

    'website-kontraktor-bangunan': {
        problem: {
            id: 'Kontraktor perlu menampilkan portofolio proyek, layanan konstruksi, dan testimoni klien agar menarik calon klien.',
            en: 'A contractor needed to show project portfolios, construction services and client testimonials to attract prospective clients.',
        },
        results: [
            {
                id: 'Menyajikan portofolio proyek konstruksi sebagai referensi hasil pekerjaan perusahaan.',
                en: 'Showcases construction project portfolios as references for the company’s previous work.',
            },
            {
                id: 'Menampilkan layanan konstruksi dan informasi perusahaan secara profesional.',
                en: 'Presents construction services and company information professionally.',
            },
            {
                id: 'Membangun kepercayaan calon klien melalui dokumentasi proyek dan testimoni pelanggan.',
                en: 'Builds prospective client confidence through project documentation and customer testimonials.',
            },
        ],
    },
};
