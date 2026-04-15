import { useEffect, useState } from 'react'

const navItems = [
  { label: 'INÍCIO', href: '#inicio' },
  { label: 'CATEGORIAS', href: '#categorias' },
  { label: 'PERFORMANCE', href: '#performance' },
  { label: 'CONSULTORIA', href: '#consultoria' },
  { label: 'CONTATO', href: '#contato' },
]

const categories = [
  {
    title: 'Motor',
    description:
      'Pistões, Bielas e Juntas. O coração do seu carro com potência máxima e durabilidade extrema.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDicmZyvNwdyU5LXJ5qAdAf4F3KdBGzdmVNDoFsWp3UoYPZd3lC9tdSbLjSYTufGZAP0iOpgjNRj2bWQMFKKLxxb-lT5h5CdUHhemL4-MLdOMmp9h1g5BU9eGD-vrtLhA6SHqSgg6-S14bR0s-YxcWdyd-ZWcPyV0iKN6jOR47_Lv6LxnFYUYKIelvf4aN47Zw5ASyGEfVe4Ky21cmd3NvlOtkFhCBiOMtQl2Zl1NdN3trOjCbEqt27o3tFTuxihx1oo80ALBiUJNc',
  },
  {
    title: 'Suspensão',
    description:
      'Sistemas de arrefecimento e suspensão. Estabilidade absoluta e performance térmica superior.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDglLCTxksAIXlDk5SrKcP0JBxJQG_XfMI0YbcaslIXq8TW9A8RunB03ASN-FZHTiElQ7Dm8HGJjuHeKQxvi7MUx9l4xvb1p8acG_S_mEpk1n1PHJ_JFrVk1zN79DGHnKkcB60WTZMmzgFp-5nHxj12MEimmvrnTKUdZDmVn6iAzn5KzEg1qmR-kofP11m1vQEIdjneRTrpXq5Ks7Z73Hfa2WjovzRb9QUz7HmMdy6Qxun4K_rbZ9CTe9ZRp-G2Rw7GwZdRqGeW0xA',
  },
  {
    title: 'Freios',
    description:
      'Segurança Máxima: Pastilhas de cerâmica e componentes de fricção de alta durabilidade.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCtmMJYCvtxsNLbbTTs769LmLf_iWvy5sZZL2aTb6m19QJ6Ufg1XGIHqwwwPclDPScADHOU7Nqros0DPANGUtlW85q3vqvHd_-Ph4Xi3BUtXVebewPIJd9O_1Da48K1aSKSpG4t1CIF3cUy9pNMLo5XZLNe4b7MA12mbshF79XX3m4GgdXGAL5a8MqDoXw_YxyP-JXEe_QA1iCVPzRZbUS3Fs6HEnmndHVSzUEmMBAKW44fMLRYK9IaNsIJHyxAuuvrOKZ-d-sUe_A',
  },
  {
    title: 'Ar e Elétrica',
    description:
      'Filtros de alta vazão e sistemas elétricos. Eficiência energética e fluxo de ar otimizado.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDaW2NzCvOUAvWEVGkty1-pBEivaG9imuDg39WHFf3udclMlYd0qjkvJn-THE8LK4KlAJ1BVsCaJsoS1mBmudGvcqobR_OLIBmVjV99f6s_NnYxRU8UoQJ0ymjCMxbc6anW7W0D1LcMJ5ry3V9GJ9A-9612c-_wh2sm5cE2-m4k9iYZ4BVUpECjoxT4krW7DZgON8f90PZorYoSsX-LA74hVtlYwBD4j2Rof_q5hvW9os6Tcz6cmFJDkgWFR5L0YfWFERXV-sQ2Iuo',
  },
]

const products = [
  {
    title: 'Kit de Embreagem Reforçada - LUK',
    price: 'R$ 1.290,00',
    badge: 'BEST SELLER',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCoXuujQd9JMpx63MhVPoEst6pRWtmHcPMztmEgY9dwXqY_8Eep8mRYkWqzBBivkuMCDV5VbPkGuWKGE8gthwZHUsJT38kYSzx47jAB-0kJWkhhd6zXViKEV4VssnMvgZJYxXs8t_hkinoMe2PjvKcuuDmdlq0MYIEud2ZZKANbqqMi2kIaLJIEVYss6gdYYOBSB00jof7tsf8O3M5Nz8BoIRRk3G1JzHRDEsNe3J_4p30V1we8L3Zhd9tljSbLu38FB4ZR0A8D9Ro',
  },
  {
    title: 'Jogo de Velas Iridium - NGK',
    price: 'R$ 349,90',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC5RpbneublfgGsTwkUvWTcodfvxMGk8_93xAchOKGk1MQ4rT56oHIHtP7xPwQYDJMkD9ULu41udjbVnp42ZcecDiHh3KGy1dqXgFGWZQsKOYXauE-FATG9hEdeaPD-iidxgRspUAUpeYb8XXC2KTkAcfMNAzlXlUPd33jI5LKd5zP1u0OzknrTSRH3Wqv4_eVrCUrMZkBkIk9fHyaFKfSS0ti94ahlmRw5l-jd3RGoCe_T1S5nGHNAF_qQqPrVLzc1x6yxSoA0PJI',
  },
  {
    title: 'Filtro de Óleo Alta Performance',
    price: 'R$ 480,00',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCj73fgW5-iBJA4Mm2PxScGUfYd5d6H7i8qXAmYu7cm8AtKnjv83fDTDVi-wRDNk372NJqKnYXOt1H3SAmZ2yNoHI1Izf_v6Gyz3F-bDflC_02yPkN9t5YGtJBQNduBP7ZJNQp95D385oUJIS6C4Nc-_VhU2xsih63on6MUGFSO1vbwGoD-_pIHuZhUSNehrCGc0oNCBZta80_D-_Fsu38kF_JljVF09npHwCWg3L9kzgvh_YXc4AhppGPxzxfiejWZoAopiXAda6A',
  },
]

const WHATSAPP_PHONE = '5511999999999'
const makeWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`

const WHATSAPP_URL = makeWhatsAppUrl(
  'Olá! Quero falar com um consultor técnico da Moderna Autopeças.',
)

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  return (
    <div className="bg-background text-on-background">
      <div className="fixed top-0 left-0 w-full z-50">
        <div className="bg-black text-white text-[10px] py-1 px-6 font-headline tracking-[0.3em] uppercase flex justify-between">
          <span>Industrial Grade Auto Parts</span>
          <span className="hidden sm:inline">Conferência Técnica via Chassi Disponível</span>
        </div>

        <header className="w-full bg-surface-container-low/90 backdrop-blur-md border-b border-black/10">
          <div className="px-6 h-14 flex justify-between items-center bg-white/80">
            <div className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-primary text-[34px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                precision_manufacturing
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-2xl sm:text-3xl font-black italic text-black font-headline tracking-tighter">
                  MODERNA
                </span>
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.5em] text-primary">
                  AUTOPEÇAS
                </span>
              </div>
            </div>

            <nav className="hidden md:flex gap-8 items-center">
              {navItems.map((item, idx) => (
                <a
                  key={item.href}
                  className={[
                    'font-headline font-bold uppercase tracking-tighter transition-colors duration-100',
                    idx === 0
                      ? 'text-red-700 border-b-4 border-red-700 pb-1'
                      : 'text-black hover:text-primary',
                  ].join(' ')}
                  href={item.href}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              aria-label="Abrir menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(true)}
              className="inline-flex items-center justify-center h-10 w-10 border border-black/20 bg-white hover:bg-black hover:text-white transition-colors shadow-[0px_10px_25px_rgba(0,0,0,0.10)] hover:shadow-[0px_12px_30px_rgba(0,0,0,0.14)] active:translate-y-[1px]"
            >
              <span className="material-symbols-outlined text-[26px] leading-none">menu</span>
            </button>
          </div>
        </header>
      </div>

      {/* Menu lateral */}
      <div
        className={[
          'fixed inset-0 z-[60] transition-opacity',
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        ].join(' ')}
        aria-hidden={!isMenuOpen}
      >
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={() => setIsMenuOpen(false)}
          className="absolute inset-0 bg-black/60"
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={[
            'absolute right-0 top-0 h-full w-[88%] max-w-[380px] bg-white border-l-4 border-black shadow-[0px_20px_50px_rgba(0,0,0,0.18)]',
            'transition-transform duration-200 ease-out',
            isMenuOpen ? 'translate-x-0' : 'translate-x-full',
          ].join(' ')}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b-4 border-black bg-white">
            <div className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-primary text-3xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                precision_manufacturing
              </span>
              <div className="leading-none">
                <div className="text-lg font-black italic font-headline tracking-tighter">MODERNA</div>
                <div className="text-[10px] font-bold tracking-[0.5em] text-primary">AUTOPEÇAS</div>
              </div>
            </div>

            <button
              type="button"
              aria-label="Fechar"
              onClick={() => setIsMenuOpen(false)}
              className="h-10 w-10 border-2 border-black bg-white hover:bg-black hover:text-white transition-colors inline-flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(172,0,30,1)] active:translate-x-[1px] active:translate-y-[1px]"
            >
              <span className="material-symbols-outlined text-[24px] leading-none">close</span>
            </button>
          </div>

          <nav className="px-6 py-6 space-y-3">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={[
                  'group block border-2 border-black font-headline font-black uppercase tracking-widest transition-colors',
                  'hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30',
                  idx === 0 ? 'bg-black text-white' : 'bg-white text-black',
                ].join(' ')}
              >
                <div className="flex items-center justify-between px-4 py-4">
                  <span className="flex items-center gap-3">
                    <span
                      className={[
                        'h-3 w-3 border-2 border-black',
                        idx === 0 ? 'bg-primary border-primary' : 'bg-white group-hover:bg-primary group-hover:border-primary',
                      ].join(' ')}
                    />
                    {item.label}
                  </span>
                  <span className="material-symbols-outlined text-[22px]">chevron_right</span>
                </div>
              </a>
            ))}
          </nav>

          <div className="px-6 pb-6">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="btn-machined w-full inline-flex items-center justify-center gap-3 bg-primary hover:bg-black text-white px-8 py-5 font-black uppercase tracking-widest transition-all text-sm shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(172,0,30,1)] active:translate-x-[1px] active:translate-y-[1px]"
            >
              <span className="material-symbols-outlined">chat_bubble</span>
              FALAR COM CONSULTOR
            </a>
          </div>
        </aside>
      </div>

      <section
        id="inicio"
        className="scroll-mt-24 pt-28 sm:pt-44 md:pt-32 lg:pt-36 pb-10 sm:pb-20 md:pb-14 px-6 min-h-[72vh] sm:min-h-[85vh] md:min-h-[72vh] flex flex-col md:flex-row items-center gap-7 md:gap-8 lg:gap-10 overflow-hidden bg-white"
      >
        <div className="w-full md:w-1/2 relative order-1 md:order-2 flex justify-center md:flex md:justify-end">
          <div className="absolute -right-6 -top-20 text-[12rem] sm:text-[22rem] lg:text-[22rem] font-black text-black opacity-[0.03] select-none pointer-events-none font-headline">
            SPEC
          </div>
          <img
            alt="Engenharia de Precisão"
            className="hero-float w-[92%] max-w-[340px] sm:max-w-none sm:w-full max-h-[260px] sm:max-h-none md:w-full md:max-w-[520px] lg:max-w-[600px] md:max-h-[420px] lg:max-h-[460px] object-contain grayscale hover:grayscale-0 transition-all duration-700"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuALJFSnATgzgZhwtADKIzDLuKhVbSi-KW33NquQG3JazjalfciXfwVjAVqgEbmmwf7vNnfk4TK_IC6tCZgxAAhoVhA8p5X4DL-IoeQALrIVxSBBP87uE1ORrYm7zHieZ1ONqd_WiVCALaZLq7MroblB0sxtTmauywXsoli7EBRDdPtF2EztNaJ0iZSzstBOgRPbwqGv_ZBxzaTSJ2E5yainPagpSTY-50hyfFgzfHAJURw2I_lhgA5IzpiGVAlEEbH1qj_7vlOfJ5A"
          />
        </div>

        <div className="w-full md:w-1/2 z-10 order-2 md:order-1">
          <span className="text-primary font-black tracking-[0.3em] text-[10px] sm:text-xs mb-4 block border-l-4 border-primary pl-4">
            ENGENHARIA DE ALTA PERFORMANCE
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[0.95] mb-3 sm:mb-5">
            PRECISÃO EM CADA <span className="text-primary">ENGRENAGEM.</span>
          </h1>
          <p className="text-sm sm:text-lg text-secondary max-w-xl mb-2 sm:mb-8 leading-relaxed font-medium">
            Componentes de reposição premium e performance. Acelerando a tecnologia automotiva
            brasileira com padrões globais.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
            <button className="btn-machined bg-primary hover:bg-black text-white px-10 sm:px-12 py-3.5 sm:py-6 font-black uppercase tracking-widest transition-all text-sm">
              EXPLORAR CATÁLOGO
            </button>
            <a
              className="btn-machined border-4 border-black px-10 sm:px-12 py-3.5 sm:py-6 font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all text-sm inline-flex items-center justify-center"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
            >
              FALAR COM CONSULTOR
            </a>
          </div>
        </div>
      </section>

      <section id="categorias" className="scroll-mt-24 bg-white py-24 px-6 border-y border-black/10">
        <div className="mb-16 flex justify-between items-end">
          <div>
            <h2 className="text-5xl font-black italic tracking-tighter">
              CATEGORIAS <span className="text-primary">TÉCNICAS</span>
            </h2>
            <div className="h-2 w-48 bg-black mt-2" />
          </div>
          <span className="text-black font-mono text-sm font-bold bg-surface-container-low px-4 py-2 border-2 border-black hidden md:block">
            ISO_9001_CERTIFIED
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-black/10 rounded-xl overflow-hidden">
          {categories.map((c, idx) => (
            <div
              key={c.title}
              className={[
                'bg-white p-8 group hover:bg-black transition-all duration-300',
                idx !== categories.length - 1 ? 'lg:border-r border-black/10' : '',
              ].join(' ')}
            >
              <div className="aspect-square mb-6 overflow-hidden bg-white border border-black/10 rounded-lg p-4">
                <img alt={c.title} className="w-full h-full object-contain" src={c.image} />
              </div>
              <h3 className="text-2xl font-black mb-4 group-hover:text-white">{c.title}</h3>
              <p className="text-secondary group-hover:text-surface-container-highest leading-snug font-medium mb-6">
                {c.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="performance" className="scroll-mt-24 py-24 px-6 bg-white">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-black mb-4 italic tracking-tighter">
            DESTAQUES EM <span className="text-primary">PERFORMANCE</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {products.map((p) => (
            <div
              key={p.title}
              className="group border border-black/10 rounded-2xl p-6 hover:shadow-[0px_20px_50px_rgba(0,0,0,0.14)] transition-all"
            >
              <div className="bg-white aspect-square mb-6 relative overflow-hidden border border-black/10 rounded-xl">
                <img
                  alt={p.title}
                  className="w-full h-full object-contain p-4 transition-all duration-500 group-hover:scale-105"
                  src={p.image}
                />
                {p.badge ? (
                  <div className="absolute top-0 left-0 bg-primary text-white px-4 py-1 font-black text-xs uppercase tracking-widest">
                    {p.badge}
                  </div>
                ) : null}
              </div>
              <h3 className="text-xl font-black mb-2 uppercase italic tracking-tighter">{p.title}</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-black">{p.price}</span>
              </div>
              <a
                className="btn-machined w-full bg-black text-white py-5 font-black uppercase tracking-widest hover:bg-primary transition-all inline-flex items-center justify-center"
                href={makeWhatsAppUrl(
                  `Olá! Tenho interesse no produto: ${p.title} (${p.price}). Pode me ajudar?`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                COMPRAR AGORA
              </a>
            </div>
          ))}
        </div>
      </section>

      <section
        id="consultoria"
        className="scroll-mt-24 mx-6 mb-24 bg-blueprint text-white p-12 md:p-24 flex flex-col md:flex-row justify-between items-center gap-12 relative overflow-hidden border border-white/10 rounded-2xl shadow-[0px_20px_50px_rgba(0,0,0,0.35)]"
      >
        <div className="absolute right-[-5%] bottom-[-10%] text-[20rem] font-black opacity-[0.07] pointer-events-none select-none font-headline italic">
          CHASSI
        </div>
        <div className="max-w-2xl relative z-10">
          <div className="inline-block bg-primary px-4 py-1 font-black text-xs uppercase tracking-[0.3em] mb-6">
            CONFERÊNCIA TÉCNICA (VIN)
          </div>
          <h2 className="text-6xl font-black italic mb-6 leading-none">
            DÚVIDA NA <span className="text-primary">COMPATIBILIDADE?</span>
          </h2>
          <p className="text-xl text-surface-container-highest mb-10 leading-relaxed font-medium">
            Nossos especialistas realizam a conferência técnica via chassi para garantir o encaixe
            perfeito. Forneça o VIN do veículo e receba a garantia de precisão Moderna.
          </p>
          <a
            className="btn-machined inline-flex items-center gap-4 bg-[#25D366] hover:bg-white hover:text-black text-white px-10 py-5 font-black transition-all uppercase tracking-widest text-sm"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
          >
            <span className="material-symbols-outlined">chat_bubble</span>
            CHAMAR CONSULTOR TÉCNICO
          </a>
        </div>

        <div className="hidden md:block w-1/3">
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: 'verified', label: 'Original' },
              { icon: 'engineering', label: 'Ajuste' },
              { icon: 'speed', label: 'Torque' },
              { icon: 'search', label: 'Análise' },
            ].map((item) => (
              <div
                key={item.label}
                className="aspect-square border-2 border-white/20 p-4 flex flex-col items-center justify-center gap-2 group hover:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-4xl text-primary">{item.icon}</span>
                <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="scroll-mt-24 py-24 px-6 border-t border-black/10 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl font-black mb-8 italic tracking-tighter">
              ORÇAMENTO <br />
              <span className="text-primary">PERSONALIZADO</span>
            </h2>
            <p className="text-black font-bold text-lg mb-8">
              Precisa de um lote de peças específicas? Nossa equipe atende projetos de alta
              complexidade e preparação de motores.
            </p>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 font-black text-sm uppercase tracking-widest">
                <span className="material-symbols-outlined text-primary text-3xl">terminal</span>{' '}
                ATENDIMENTO CORPORATIVO
              </li>
              <li className="flex items-center gap-4 font-black text-sm uppercase tracking-widest">
                <span className="material-symbols-outlined text-primary text-3xl">build</span>{' '}
                CONDIÇÕES PARA OFICINAS
              </li>
              <li className="flex items-center gap-4 font-black text-sm uppercase tracking-widest">
                <span className="material-symbols-outlined text-primary text-3xl">
                  local_shipping
                </span>{' '}
                LOGÍSTICA EXPRESSA
              </li>
            </ul>
          </div>

          <form className="space-y-6 border border-black/10 rounded-2xl p-8 shadow-[0px_20px_50px_rgba(0,0,0,0.08)]">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-xs font-black uppercase mb-2 tracking-widest">
                  Nome Completo
                </label>
                <input
                  className="w-full bg-surface-container-low border-b-4 border-black focus:border-primary focus:ring-0 px-4 py-3 font-bold transition-colors outline-none"
                  placeholder="RECEPTOR"
                  type="text"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black uppercase mb-2 tracking-widest">
                    E-mail
                  </label>
                  <input
                    className="w-full bg-surface-container-low border-b-4 border-black focus:border-primary focus:ring-0 px-4 py-3 font-bold transition-colors outline-none"
                    placeholder="EMAIL@SYSTEM.COM"
                    type="email"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase mb-2 tracking-widest">
                    Telefone
                  </label>
                  <input
                    className="w-full bg-surface-container-low border-b-4 border-black focus:border-primary focus:ring-0 px-4 py-3 font-bold transition-colors outline-none"
                    placeholder="+55 (00) 00000"
                    type="tel"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase mb-2 tracking-widest">
                  Chassi (VIN)
                </label>
                <input
                  className="w-full bg-surface-container-low border-b-4 border-black focus:border-primary focus:ring-0 px-4 py-3 font-bold transition-colors outline-none"
                  placeholder="IDENTIFICAÇÃO DO VEÍCULO"
                  type="text"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase mb-2 tracking-widest">
                  Especificações
                </label>
                <textarea
                  className="w-full bg-surface-container-low border-b-4 border-black focus:border-primary focus:ring-0 px-4 py-3 font-bold transition-colors outline-none h-32"
                  placeholder="LISTA DE PEÇAS E CÓDIGOS..."
                />
              </div>
            </div>

            <button
              className="btn-machined w-full bg-black text-white font-black py-6 uppercase tracking-[0.3em] hover:bg-primary transition-all text-sm"
              type="submit"
            >
              ENVIAR SOLICITAÇÃO TÉCNICA
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-black text-white w-full border-t border-primary/60">
        <div className="max-w-full flex flex-col md:flex-row justify-between items-start p-12 gap-12">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-8">
              <span
                className="material-symbols-outlined text-primary text-4xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                precision_manufacturing
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-3xl font-black italic text-white font-headline tracking-tighter">
                  MODERNA
                </span>
                <span className="text-xs font-bold tracking-[0.5em] text-primary">AUTOPEÇAS</span>
              </div>
            </div>

            <p className="text-neutral-400 text-xs font-medium leading-relaxed mb-8 uppercase tracking-widest">
              Referência nacional em componentes de alta precisão. Engenharia aplicada à performance
              e segurança automotiva.
            </p>

            <div className="flex gap-4 items-center">
              {['PIX', 'VISA', 'MCARD'].map((b) => (
                <div
                  key={b}
                  className="h-10 w-16 bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-black uppercase"
                >
                  {b}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-20">
            <div className="space-y-6">
              <h4 className="text-primary font-black text-xs uppercase tracking-[0.3em]">
                LOGÍSTICA
              </h4>
              <nav className="flex flex-col gap-3">
                {['RASTREAMENTO', 'FRETES ESPECIAIS', 'DEVOLUÇÕES'].map((l) => (
                  <a
                    key={l}
                    className="text-neutral-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest"
                    href="#"
                  >
                    {l}
                  </a>
                ))}
              </nav>
            </div>

            <div className="space-y-6">
              <h4 className="text-primary font-black text-xs uppercase tracking-[0.3em]">SUPORTE</h4>
              <nav className="flex flex-col gap-3">
                {['CENTRAL TÉCNICA', 'CHASSI CHECK', 'CONTATO'].map((l) => (
                  <a
                    key={l}
                    className="text-neutral-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest"
                    href="#"
                  >
                    {l}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <div className="px-12 py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-neutral-600 font-headline text-[9px] font-black uppercase tracking-[0.4em]">
            MODERNA AUTOPEÇAS LTDA | CNPJ: 12.345.678/0001-90 | RUA DAS TURBINAS, 1000 - SÃO PAULO,
            SP
          </p>
          <p className="text-neutral-600 font-headline text-[9px] font-black uppercase tracking-[0.4em]">
            © 2024 PRECISION MACHINIST - BRUTALIST ENGINEERING.
          </p>
        </div>
      </footer>
    </div>
  )
}

