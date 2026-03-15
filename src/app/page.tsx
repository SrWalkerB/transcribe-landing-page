import { getLatestRelease, getAllReleases, classifyAsset, formatBytes } from "@/lib/github";
import DownloadButton from "@/components/DownloadButton";

const FEATURES = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
    ),
    title: "100% local",
    desc: "Seus dados nunca saem da sua máquina. Sem nuvem, sem cadastro, sem limites.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" /></svg>
    ),
    title: "Qualquer vídeo",
    desc: "MP4, MKV, AVI, MOV, WEBM. Arraste e solte ou selecione pelo explorador.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
    ),
    title: "Multi-idioma",
    desc: "Detecta o idioma automaticamente. Interface em Português, Inglês e Espanhol.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" /></svg>
    ),
    title: "6 modelos Whisper",
    desc: "De tiny (rápido) a large (preciso). Escolha o melhor para seu caso.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
    ),
    title: "Progresso em tempo real",
    desc: "Acompanhe a transcrição com barra de progresso e texto aparecendo ao vivo.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
    ),
    title: "Multiplataforma",
    desc: "Disponível para Linux, Windows e macOS. Instaladores nativos.",
  },
];

export default async function Home() {
  const latest = await getLatestRelease();
  const allReleases = await getAllReleases();

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-indigo-600/15 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]" />
        </div>

        <div className="flex flex-col items-center gap-8 max-w-3xl text-center">
          {/* Logo */}
          <div className="w-20 h-20 rounded-2xl bg-[#0d0d1c] border border-indigo-500/20 flex items-center justify-center shadow-lg shadow-indigo-500/10">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight">
            Transcribe
          </h1>

          <p className="text-lg sm:text-xl text-zinc-400 max-w-xl leading-relaxed">
            Transcreva seus vídeos usando inteligência artificial.
            Tudo roda <span className="text-white font-medium">localmente na sua máquina</span>, sem enviar nada para a nuvem.
          </p>

          {latest ? (
            <DownloadButton assets={latest.assets} version={latest.tag_name} />
          ) : (
            <a
              href="https://github.com/srwalkerb/transcribe-app/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-lg transition-all hover:scale-[1.02]"
            >
              Ver releases no GitHub
            </a>
          )}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 animate-bounce text-zinc-600">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* App screenshot */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden border border-zinc-700/60 shadow-2xl shadow-indigo-950/40">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900 border-b border-zinc-800">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-3 text-xs text-zinc-500 font-medium">Transcribe</span>
            </div>
            {/* Screenshot */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo_desktop.png"
              alt="Screenshot do app Transcribe mostrando a interface de upload de video"
              className="w-full h-auto block"
            />
          </div>
          <p className="text-center text-sm text-zinc-500 mt-4">Interface limpa e direta ao ponto.</p>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            Tudo que você precisa
          </h2>
          <p className="text-zinc-400 text-center mb-16 max-w-lg mx-auto">
            Simples, privado e poderoso. Sem complicação.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-all hover:bg-zinc-900/80"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 border-t border-zinc-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
            Como funciona
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Selecione o vídeo", desc: "Arraste ou clique para selecionar seu arquivo de vídeo" },
              { step: "2", title: "Escolha o modelo", desc: "De tiny (rápido) a large (maior precisão)" },
              { step: "3", title: "Copie o texto", desc: "A transcrição aparece em tempo real e você pode copiar" },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-lg mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-zinc-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-24 px-6 border-t border-zinc-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Requisitos</h2>
          <p className="text-zinc-400 mb-12">O app verifica e ajuda a instalar tudo na primeira execução.</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            {[
              { name: "FFmpeg", desc: "Para extrair áudio do vídeo", install: "sudo apt install ffmpeg" },
              { name: "Python 3", desc: "Para rodar o modelo de IA", install: "sudo apt install python3" },
              { name: "faster-whisper", desc: "Modelo de transcrição", install: "pip install faster-whisper" },
            ].map((r) => (
              <div key={r.name} className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800">
                <h3 className="font-semibold mb-1">{r.name}</h3>
                <p className="text-zinc-400 text-sm mb-3">{r.desc}</p>
                <code className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">{r.install}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloads / Releases */}
      <section id="downloads" className="py-24 px-6 border-t border-zinc-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Downloads</h2>
          <p className="text-zinc-400 text-center mb-12">Escolha o instalador para sua plataforma.</p>

          {allReleases.length === 0 ? (
            <p className="text-center text-zinc-500">
              Nenhuma release disponível ainda.{" "}
              <a href="https://github.com/srwalkerb/transcribe-app/releases" className="text-indigo-400 hover:underline" target="_blank" rel="noopener noreferrer">
                Ver no GitHub
              </a>
            </p>
          ) : (
            <div className="space-y-8">
              {allReleases.slice(0, 5).map((release, index) => {
                const isLatest = index === 0;
                const grouped = release.assets.reduce<Record<string, { name: string; url: string; size: number; format: string }[]>>(
                  (acc, asset) => {
                    const { platform, format } = classifyAsset(asset.name);
                    if (platform === "unknown") return acc;
                    if (!acc[platform]) acc[platform] = [];
                    acc[platform].push({
                      name: asset.name,
                      url: asset.browser_download_url,
                      size: asset.size,
                      format,
                    });
                    return acc;
                  },
                  {}
                );

                return (
                  <div key={release.tag_name} className={`rounded-2xl border overflow-hidden ${isLatest ? "border-indigo-500/30" : "border-zinc-800"}`}>
                    <div className="px-6 py-4 bg-zinc-900/50 border-b border-zinc-800 flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-lg flex items-center gap-3">
                          {release.name || release.tag_name}
                          {isLatest && (
                            <span className="px-2 py-0.5 rounded-full bg-green-500/15 text-green-400 text-xs font-medium border border-green-500/25">
                              Latest
                            </span>
                          )}
                        </h3>
                        <span className="text-sm text-zinc-500">
                          {new Date(release.published_at).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-indigo-600/20 text-indigo-400 text-sm font-medium border border-indigo-500/20">
                        {release.tag_name}
                      </span>
                    </div>

                    <div className="p-6">
                      {release.assets.length === 0 ? (
                        <p className="text-zinc-500 text-sm">Nenhum instalador disponível nesta release.</p>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {(["linux", "windows", "macos"] as const).map((plat) => {
                            const assets = grouped[plat];
                            const label = plat === "macos" ? "macOS" : plat.charAt(0).toUpperCase() + plat.slice(1);

                            if (!assets || assets.length === 0) return (
                              <div key={plat} className="p-4 rounded-xl bg-zinc-800/30 border border-zinc-800">
                                <div className="flex items-center gap-2 mb-3">
                                  <PlatformIcon platform={plat} />
                                  <span className="font-medium">{label}</span>
                                </div>
                                <p className="text-zinc-600 text-sm">Em breve</p>
                              </div>
                            );

                            return (
                              <div key={plat} className="p-4 rounded-xl bg-zinc-800/30 border border-zinc-800">
                                <div className="flex items-center gap-2 mb-3">
                                  <PlatformIcon platform={plat} />
                                  <span className="font-medium">{label}</span>
                                </div>
                                <div className="space-y-2">
                                  {assets.map((a) => (
                                    <a
                                      key={a.name}
                                      href={a.url}
                                      className="flex items-center justify-between p-2 rounded-lg hover:bg-zinc-700/30 transition-colors group text-sm"
                                    >
                                      <span className="text-zinc-300 group-hover:text-white transition-colors">{a.format}</span>
                                      <span className="text-zinc-500 text-xs">{formatBytes(a.size)}</span>
                                    </a>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-800/50">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
            <span>Transcribe</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://github.com/srwalkerb/transcribe-app" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors flex items-center gap-1">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              GitHub
            </a>
            <span>MIT License</span>
          </div>
        </div>
      </footer>
    </>
  );
}

function PlatformIcon({ platform }: { platform: string }) {
  if (platform === "windows") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-zinc-400">
        <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/>
      </svg>
    );
  }
  if (platform === "macos") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-zinc-400">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
      </svg>
    );
  }
  // Linux (default)
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-zinc-400">
      <path d="M12.503.587a4.028 4.028 0 0 0-1.962.517 3.96 3.96 0 0 0-1.454 1.38 5.264 5.264 0 0 0-.761 2.254c-.073.555-.094 1.14-.066 1.728a12.07 12.07 0 0 0 .17 1.396c.105.577.26 1.14.44 1.618-.468.357-.9.764-1.274 1.213a6.622 6.622 0 0 0-.95 1.516 7.436 7.436 0 0 0-.545 1.77 8.003 8.003 0 0 0-.115 1.807c.015.295.048.59.097.883l.016.093-.063.065c-.531.553-.935 1.18-1.188 1.848a5.037 5.037 0 0 0-.326 2.016c.018.538.122 1.09.33 1.6.207.51.52.975.934 1.345.414.37.923.64 1.492.787.57.147 1.195.166 1.832.053.47-.083.914-.237 1.33-.434a7.667 7.667 0 0 0 1.196-.717 8.124 8.124 0 0 0 1.072-.897c.175-.175.34-.357.495-.545.155.188.32.37.495.545.33.33.688.63 1.072.897.384.267.78.5 1.196.717.416.197.86.35 1.33.434.637.113 1.262.094 1.832-.053a3.587 3.587 0 0 0 1.492-.787c.414-.37.727-.835.935-1.345.207-.51.311-1.062.329-1.6a5.037 5.037 0 0 0-.326-2.016 5.123 5.123 0 0 0-1.188-1.848l-.063-.065.016-.093c.05-.293.082-.588.098-.883a8.003 8.003 0 0 0-.116-1.808 7.436 7.436 0 0 0-.545-1.77 6.622 6.622 0 0 0-.95-1.515 7.552 7.552 0 0 0-1.274-1.213c.18-.479.335-1.041.44-1.618.088-.464.146-.929.17-1.396.028-.588.007-1.173-.066-1.728a5.264 5.264 0 0 0-.76-2.254 3.96 3.96 0 0 0-1.455-1.38 4.028 4.028 0 0 0-1.962-.517z"/>
    </svg>
  );
}
