import Head from "next/head";
import Image from "next/image";

type FocusVisual = "character" | "cinematic" | "models";

type FocusArea = {
    number: string;
    title: string;
    description: string;
    visual: FocusVisual;
};

const focusAreas: FocusArea[] = [
    {
        number: "01",
        title: "Animasi karakter",
        description:
            "Gerakan yang punya ritme dan ekspresi, dari blocking sampai sentuhan akhir.",
        visual: "character"
    },
    {
        number: "02",
        title: "Adegan sinematik",
        description:
            "Menyusun kamera, pencahayaan, dan suasana untuk membangun cerita.",
        visual: "cinematic"
    },
    {
        number: "03",
        title: "Model kustom",
        description:
            "Membuat karakter dan aset bergaya Minecraft dengan Modelbench.",
        visual: "models"
    }
];

const characters = [
    {
        name: "Miotro",
        image: "https://f2.toyhou.se/file/f2-toyhou-se/images/105286145_Xs5FF9qvh7zpgRB.png"
    },
    {
        name: "Valt",
        image: "https://f2.toyhou.se/file/f2-toyhou-se/images/105286117_NaGqHH1Dm23SvWA.png"
    },
    {
        name: "Jessica",
        image: "https://f2.toyhou.se/file/f2-toyhou-se/images/105286184_mdsdw2kcrWwzscz.png"
    }
];

function FocusArtwork({ visual }: { visual: FocusVisual }) {
    return (
        <svg
            aria-hidden="true"
            className="h-full w-full"
            viewBox="0 0 400 190"
            preserveAspectRatio="xMidYMid slice"
        >
            {visual === "character" && (
                <>
                    <rect width="400" height="190" fill="#29385b" />
                    <circle cx="306" cy="47" r="20" fill="#a89bff" opacity=".8" />
                    <path d="M0 150 105 85l92 65 93-100 110 100v40H0z" fill="#1f2d4b" />
                    <path d="M0 166 115 119l86 48 94-67 105 66v24H0z" fill="#17243a" />
                    <rect x="177" y="52" width="46" height="45" fill="#d6ad82" />
                    <rect x="170" y="97" width="60" height="48" fill="#a89bff" />
                    <rect x="176" y="145" width="22" height="40" fill="#39434b" />
                    <rect x="204" y="145" width="22" height="40" fill="#39434b" />
                    <rect x="187" y="70" width="6" height="6" fill="#242238" />
                    <rect x="207" y="70" width="6" height="6" fill="#242238" />
                </>
            )}
            {visual === "cinematic" && (
                <>
                    <rect width="400" height="190" fill="#40577a" />
                    <circle cx="300" cy="48" r="22" fill="#c9c6ff" />
                    <path d="M0 155 94 52l62 87 78-106 82 106 48-56 70 72v35H0z" fill="#2e4365" />
                    <path d="m0 166 112-61 80 46 92-71 116 75v35H0z" fill="#202e4a" />
                    <path d="M0 172h400v18H0z" fill="#22364f" />
                    <path d="M0 179h250" stroke="#96a8d9" strokeWidth="4" opacity=".65" />
                </>
            )}
            {visual === "models" && (
                <>
                    <rect width="400" height="190" fill="#222e4b" />
                    <path d="M0 151h400v39H0z" fill="#151f35" />
                    <path d="m108 79 42-24 42 24-42 24z" fill="#b3abff" />
                    <path d="M108 79v48l42 24v-48z" fill="#8581c7" />
                    <path d="m150 103 42-24v48l-42 24z" fill="#565a8d" />
                    <path d="m202 93 29-17 29 17-29 17z" fill="#a89bff" />
                    <path d="M202 93v34l29 17v-34z" fill="#8582cb" />
                    <path d="m231 110 29-17v34l-29 17z" fill="#575a95" />
                    <path d="m275 58 20-12 20 12-20 12z" fill="#9aa9d6" />
                    <path d="M275 58v24l20 12V70z" fill="#616d9f" />
                    <path d="m295 70 20-12v24l-20 12z" fill="#414c78" />
                </>
            )}
        </svg>
    );
}

export default function HomePage() {
    return (
        <>
            <Head>
                <title>LensKase 23 | Minecraft 3D Animator</title>
                <meta
                    name="description"
                    content="Portofolio LensKase 23, animator 3D Minecraft yang berkarya menggunakan Mine-imator dan Modelbench."
                />
            </Head>
            <main
                className="min-h-screen overflow-hidden bg-[#080d18] font-sans text-[#f2f3ff]"
                id="top"
            >
                <header className="mx-auto flex min-h-[76px] max-w-6xl items-center justify-between border-b border-white/10 px-5 md:min-h-[86px] md:px-8">
                    <a className="text-lg font-bold tracking-tight text-white no-underline" href="#top">
                        LensKase <span className="text-[#a89bff]">23</span>
                    </a>
                    <nav
                        aria-label="Navigasi utama"
                        className="hidden items-center gap-8 text-xs text-[#a1a8bc] sm:flex"
                    >
                        <a
                            className="text-[#a1a8bc] no-underline transition hover:text-[#a89bff]"
                            href="#karya"
                        >
                            Fokus
                        </a>
                        <a
                            className="text-[#a1a8bc] no-underline transition hover:text-[#a89bff]"
                            href="#tentang"
                        >
                            Tentang
                        </a>
                        <a
                            className="text-[#a1a8bc] no-underline transition hover:text-[#a89bff]"
                            href="#tools"
                        >
                            Peralatan
                        </a>
                        <a
                            className="text-[#a1a8bc] no-underline transition hover:text-[#a89bff]"
                            href="#karakter"
                        >
                            Karakter
                        </a>
                        <a
                            className="rounded-full border border-white/20 px-4 py-2 text-white transition hover:border-[#a89bff] hover:text-[#a89bff]"
                            href="#kontak"
                        >
                            Hubungi saya <span aria-hidden="true">↗</span>
                        </a>
                    </nav>
                </header>

                <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1fr_0.92fr] md:px-8 md:py-24">
                    <div>
                        <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a1a8bc]">
                            <span className="h-2 w-2 rounded-full bg-[#a89bff] shadow-[0_0_14px_#a89bff]" />
                            Animator 3D Minecraft
                        </p>
                        <h1 className="mb-5 text-5xl font-semibold leading-[0.98] tracking-[-0.07em] md:text-6xl">
                            Cerita blok.
                            <br />
                            <span className="text-[#a89bff]">Gerakan hidup.</span>
                        </h1>
                        <p className="mb-7 max-w-lg text-sm leading-7 text-[#a1a8bc]">
                            Saya LensKase 23. Saya membuat animasi Minecraft 3D
                            yang mengubah dunia kotak-kotak menjadi cerita yang
                            terasa dekat.
                        </p>
                        <div className="flex flex-wrap items-center gap-6">
                            <a
                                className="inline-flex items-center gap-3 rounded-full bg-[#a89bff] px-5 py-3 text-xs font-semibold text-[#151328] no-underline transition hover:-translate-y-0.5 hover:bg-[#c7c1ff]"
                                href="#karya"
                            >
                                Jelajahi portofolio <span aria-hidden="true">↓</span>
                            </a>
                            <a
                                className="text-xs text-[#a1a8bc] no-underline transition hover:text-[#a89bff]"
                                href="#tentang"
                            >
                                Kenali saya <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                        <div className="mt-12 flex flex-wrap items-center gap-3 text-xs">
                            <span className="mr-1 text-[9px] tracking-[0.14em] text-[#a1a8bc]">
                                BERKARYA DENGAN
                            </span>
                            <b>Mine-imator</b>
                            <span className="h-1 w-1 rounded-full bg-[#a89bff]" />
                            <b>Modelbench</b>
                        </div>
                    </div>

                    <div className="relative min-h-[300px] overflow-hidden rounded-lg border border-white/15 bg-[#293b63] shadow-2xl md:min-h-[405px]">
                        <svg
                            aria-hidden="true"
                            className="absolute inset-0 h-full w-full"
                            viewBox="0 0 640 480"
                            preserveAspectRatio="xMidYMid slice"
                        >
                            <defs>
                                <linearGradient id="hero-sky" x2="0" y2="1">
                                    <stop stopColor="#8899c2" />
                                    <stop offset="1" stopColor="#293b63" />
                                </linearGradient>
                            </defs>
                            <rect width="640" height="480" fill="url(#hero-sky)" />
                            <rect x="455" y="63" width="76" height="76" fill="#c9c6ff" />
                            <g fill="#e2e5ff" opacity=".55">
                                <path d="M75 132h72v12H75zm18-12h48v12H93zm16 24h48v12h-48z" />
                                <path d="M438 190h52v10h-52zm12-10h36v10h-36z" />
                            </g>
                            <path d="m0 340 145-160 98 118 130-208 119 188 63-92 85 115v119H0z" fill="#4b5e8a" />
                            <path d="m0 365 112-106 92 66 138-133 121 131 88-84 89 91v70H0z" fill="#293b63" />
                            <path d="M0 386h640v94H0z" fill="#1a2744" />
                            <path d="M0 407h640v18H0zm0 38h640v17H0z" fill="#233255" />
                            <path d="m416 377 242-22v20l-242 22z" fill="#6465a8" />
                            <path d="m416 399 242-22v10l-242 22z" fill="#454b83" />
                            <g>
                                <path d="M274 192h72v72h-72z" fill="#d8aa7c" />
                                <path d="M286 220h9v9h-9zm39 0h9v9h-9z" fill="#242238" />
                                <path d="M268 264h84v84h-84z" fill="#8581c7" />
                                <path d="M250 272h19v72h-19zm101 0h19v72h-19z" fill="#d1a174" />
                                <path d="M273 348h31v69h-31zm45 0h31v69h-31z" fill="#424a5a" />
                            </g>
                        </svg>
                        <div className="absolute inset-x-5 bottom-4 flex justify-between text-[8px] tracking-[0.16em] text-white/75">
                            <span>FRAME 001</span>
                            <span>STORY IN MOTION</span>
                        </div>
                    </div>
                </section>

                <section
                    className="mx-auto max-w-6xl border-t border-white/10 px-5 py-16 md:px-8 md:py-20"
                    id="tentang"
                >
                    <p className="mb-6 text-[10px] font-semibold tracking-[0.15em] text-[#a1a8bc]">
                        <span className="text-[#a89bff]">01</span> / TENTANG SAYA
                    </p>
                    <div className="grid gap-7 md:grid-cols-[1fr_0.72fr] md:gap-16">
                        <h2 className="text-3xl font-medium leading-tight tracking-[-0.06em] md:text-5xl">
                            Dunia sederhana,
                            <br />
                            <span className="text-[#929ab5]">
                                kemungkinan tanpa batas.
                            </span>
                        </h2>
                        <div className="space-y-4 text-sm leading-7 text-[#a1a8bc]">
                            <p>
                                Saya adalah animator 3D yang berfokus pada dunia
                                Minecraft. Saya suka merancang adegan, memberi
                                karakter kepribadian lewat gerakan, dan
                                menyatukan semuanya menjadi cerita visual.
                            </p>
                            <p>
                                Setiap karya dimulai dari ide kecil, lalu
                                berkembang lewat eksperimen dengan model,
                                kamera, dan pencahayaan.
                            </p>
                        </div>
                    </div>
                </section>

                <section
                    className="mx-auto max-w-6xl border-t border-white/10 px-5 py-16 md:px-8 md:py-20"
                    id="karya"
                >
                    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="mb-4 text-[10px] font-semibold tracking-[0.15em] text-[#a1a8bc]">
                                <span className="text-[#a89bff]">02</span> / RUANG KREATIF
                            </p>
                            <h2 className="text-3xl font-medium tracking-[-0.06em] md:text-5xl">
                                Hal yang saya buat
                            </h2>
                        </div>
                        <p className="max-w-xs text-sm leading-6 text-[#a1a8bc]">
                            Dari gerakan karakter sampai suasana sebuah dunia.
                        </p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                        {focusAreas.map(area => (
                            <article
                                className="overflow-hidden rounded-md border border-white/10 bg-[#11192b]"
                                key={area.number}
                            >
                                <div
                                    className="relative h-48 overflow-hidden"
                                    aria-hidden="true"
                                >
                                    <FocusArtwork visual={area.visual} />
                                    <span className="absolute left-3 top-3 text-[9px] tracking-[0.15em] text-white/70">
                                        {area.number}
                                    </span>
                                </div>
                                <div className="p-5">
                                    <h3 className="mb-2 text-base font-medium">
                                        {area.title}
                                    </h3>
                                    <p className="text-xs leading-6 text-[#a1a8bc]">
                                        {area.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section
                    className="mx-auto max-w-6xl border-t border-white/10 px-5 py-16 md:px-8 md:py-20"
                    id="karakter"
                >
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="mb-4 text-[10px] font-semibold tracking-[0.15em] text-[#a1a8bc]">
                                <span className="text-[#a89bff]">03</span> / GALERI KARAKTER
                            </p>
                            <h2 className="text-3xl font-medium tracking-[-0.06em] md:text-5xl">
                                Kenalan dengan karakterku.
                            </h2>
                        </div>
                        <a
                            className="w-fit rounded-full border border-[#a89bff]/40 px-4 py-2 text-xs text-[#d2ceff] no-underline transition hover:border-[#a89bff] hover:bg-[#a89bff]/10"
                            href="https://toyhou.se/LensKase23/characters"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Lihat semua karakter <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                        {characters.map(character => (
                            <a
                                className="group overflow-hidden rounded-lg border border-white/10 bg-[#11192b] no-underline transition hover:-translate-y-1 hover:border-[#a89bff]/50"
                                href="https://toyhou.se/LensKase23/characters"
                                target="_blank"
                                rel="noreferrer"
                                key={character.name}
                            >
                                <div className="relative aspect-square overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,rgba(119,119,204,0.2),transparent_65%)]">
                                    <Image
                                        src={character.image}
                                        alt={`${character.name}, karakter original LensKase 23`}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                                        unoptimized
                                        className="object-contain p-5 transition duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
                                    <h3 className="m-0 text-base font-medium text-white">
                                        {character.name}
                                    </h3>
                                    <span className="text-sm text-[#a89bff]" aria-hidden="true">
                                        ↗
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>
                </section>

                <section
                    className="mx-auto grid max-w-6xl gap-8 border-t border-white/10 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-8 md:py-20"
                    id="tools"
                >
                    <div>
                        <p className="mb-4 text-[10px] font-semibold tracking-[0.15em] text-[#a1a8bc]">
                            <span className="text-[#a89bff]">04</span> / PERALATAN
                        </p>
                        <h2 className="text-3xl font-medium leading-tight tracking-[-0.06em] md:text-4xl">
                            Dibangun dengan alat yang tepat.
                        </h2>
                        <p className="mt-4 text-sm leading-6 text-[#a1a8bc]">
                            Dua aplikasi utama dalam proses kreatif saya.
                        </p>
                    </div>
                    <div className="border-t border-white/15">
                        <article className="grid grid-cols-[32px_1fr_16px] gap-4 border-b border-white/15 py-6">
                            <span className="grid h-7 w-7 place-items-center rounded-full border border-[#a89bff]/50 text-[10px] text-[#a89bff]">
                                A
                            </span>
                            <div>
                                <h3 className="mb-2 text-lg font-medium">
                                    Mine-imator
                                </h3>
                                <p className="max-w-lg text-xs leading-6 text-[#a1a8bc]">
                                    Untuk menganimasikan karakter, mengatur
                                    kamera, dan membangun pencahayaan setiap
                                    adegan.
                                </p>
                            </div>
                            <span className="text-[#a89bff]" aria-hidden="true">
                                ↗
                            </span>
                        </article>
                        <article className="grid grid-cols-[32px_1fr_16px] gap-4 border-b border-white/15 py-6">
                            <span className="grid h-7 w-7 place-items-center rounded-full border border-[#a89bff]/50 text-[10px] text-[#a89bff]">
                                B
                            </span>
                            <div>
                                <h3 className="mb-2 text-lg font-medium">
                                    Modelbench
                                </h3>
                                <p className="max-w-lg text-xs leading-6 text-[#a1a8bc]">
                                    Untuk merancang dan menyesuaikan model
                                    karakter maupun aset yang muncul di dalam
                                    cerita.
                                </p>
                            </div>
                            <span className="text-[#a89bff]" aria-hidden="true">
                                ↗
                            </span>
                        </article>
                    </div>
                </section>

                <section
                    className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-20"
                    id="kontak"
                >
                    <div className="flex flex-col justify-between gap-8 rounded-lg border border-[#a89bff]/25 bg-[radial-gradient(ellipse_at_82%_16%,rgba(119,119,204,0.18),transparent_24rem)] bg-[#11192b] p-6 sm:flex-row sm:items-end sm:p-10">
                        <div>
                            <p className="mb-4 text-[10px] font-semibold tracking-[0.15em] text-[#a1a8bc]">
                                <span className="text-[#a89bff]">05</span> / MULAI CERITA
                            </p>
                            <h2 className="text-3xl font-medium leading-tight tracking-[-0.06em] md:text-5xl">
                                Punya ide yang
                                <br />
                                ingin dihidupkan?
                            </h2>
                            <p className="mt-4 text-sm text-[#a1a8bc]">
                                Mari ngobrol tentang animasi Minecraft berikutnya.
                            </p>
                        </div>
                        <div className="flex min-w-36 flex-col gap-3">
                            <a
                                className="flex justify-between border-b border-white/20 pb-2 text-xs text-white no-underline"
                                href="https://toyhou.se/LensKase23/characters"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Karakter <span className="text-[#a89bff]">↗</span>
                            </a>
                            <a
                                className="flex justify-between border-b border-white/20 pb-2 text-xs text-white no-underline"
                                href="https://www.youtube.com/LensKase23"
                                target="_blank"
                                rel="noreferrer"
                            >
                                YouTube <span className="text-[#a89bff]">↗</span>
                            </a>
                            <a
                                className="flex justify-between border-b border-white/20 pb-2 text-xs text-white no-underline"
                                href="https://www.instagram.com/LensKase23"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Instagram <span className="text-[#a89bff]">↗</span>
                            </a>
                        </div>
                    </div>
                </section>

                <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-6 text-xs md:px-8">
                    <a className="font-bold text-white no-underline" href="#top">
                        LensKase <span className="text-[#a89bff]">23</span>
                    </a>
                    <p className="m-0 text-[#a1a8bc]">
                        Animasi Minecraft 3D, dibuat dengan cerita.
                    </p>
                    <a className="text-[#a1a8bc] no-underline" href="#top">
                        Kembali ke atas ↑
                    </a>
                </footer>
            </main>
        </>
    );
}
