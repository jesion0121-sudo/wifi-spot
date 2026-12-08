import React from 'react'
import { NavLink } from 'react-router-dom'


const Header = () => {
    const linkBase =
        "flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium transition lg:flex-none lg:py-3";
    const linkActive = "bg-blue-50 text-blue-600";
    const linkIdle = "text-slate-400 hover:bg-slate-100 hover:text-slate-700";
    return (
        <header className='fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:border-r lg:border-t-0'>
            <div className='flex h-full items-center px-2 lg:flex-col lg:items-stretch lg:px-3 lg:py-5'>
                <NavLink to='/map' className='mg-8 hidden flex-col items-center gap-1 lg:flex'>
                    <div className='flex h-13 w-13 items-center justify-center rounded-xl p-1 text-white shadow-sm'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
                            <defs>

                                <linearGradient id="frameGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stop-color="#38D368" />
                                    <stop offset="100%" stop-color="#199B43" />
                                </linearGradient>
                                <linearGradient id="basketGreen" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stop-color="#5CE685" />
                                    <stop offset="100%" stop-color="#22B14C" />
                                </linearGradient>
                                <radialGradient id="tireGrad" cx="50%" cy="50%" r="50%">
                                    <stop offset="65%" stop-color="#333A42" />
                                    <stop offset="92%" stop-color="#1F2429" />
                                    <stop offset="100%" stop-color="#14171A" />
                                </radialGradient>
                            </defs>


                            <ellipse cx="64" cy="112" rx="46" ry="5" fill="#000000" opacity="0.12" />


                            <g id="rear-wheel">
                                <circle cx="30" cy="88" r="22" fill="none" stroke="url(#tireGrad)" stroke-width="6.5" />
                                <circle cx="30" cy="88" r="17.5" fill="none" stroke="#E2E8F0" stroke-width="2" />

                                <g stroke="#CBD5E1" stroke-width="1.5" stroke-linecap="round">
                                    <line x1="30" y1="71" x2="30" y2="105" />
                                    <line x1="13" y1="88" x2="47" y2="88" />
                                    <line x1="18" y1="76" x2="42" y2="100" />
                                    <line x1="42" y1="76" x2="18" y2="100" />
                                </g>

                                <path d="M 10 80 A 22 22 0 0 1 46 72" fill="none" stroke="#F8FAFC" stroke-width="3.5" stroke-linecap="round" />
                                <circle cx="30" cy="88" r="4" fill="#64748B" />
                            </g>


                            <g id="front-wheel">
                                <circle cx="98" cy="88" r="22" fill="none" stroke="url(#tireGrad)" stroke-width="6.5" />
                                <circle cx="98" cy="88" r="17.5" fill="none" stroke="#E2E8F0" stroke-width="2" />

                                <g stroke="#CBD5E1" stroke-width="1.5" stroke-linecap="round">
                                    <line x1="98" y1="71" x2="98" y2="105" />
                                    <line x1="81" y1="88" x2="115" y2="88" />
                                    <line x1="86" y1="76" x2="110" y2="100" />
                                    <line x1="110" y1="76" x2="86" y2="100" />
                                </g>

                                <path d="M 80 73 A 22 22 0 0 1 116 80" fill="none" stroke="#F8FAFC" stroke-width="3.5" stroke-linecap="round" />
                                <circle cx="98" cy="88" r="4" fill="#64748B" />
                            </g>


                            <g id="bicycle-frame" stroke-linecap="round" stroke-linejoin="round">

                                <polyline points="30,88 47,54 58,88" fill="none" stroke="#F1F5F9" stroke-width="5" />
                                <line x1="30" y1="88" x2="58" y2="88" stroke="#E2E8F0" stroke-width="4.5" />


                                <line x1="58" y1="88" x2="45" y2="43" stroke="#F8FAFC" stroke-width="6" />


                                <line x1="98" y1="88" x2="85" y2="44" stroke="url(#frameGreen)" stroke-width="6" />


                                <path d="M 58 88 C 68 88, 80 74, 86 52" fill="none" stroke="url(#frameGreen)" stroke-width="8" />

                                <path d="M 60 85 C 69 85, 79 72, 84 53" fill="none" stroke="#7AEF9B" stroke-width="2" opacity="0.7" />


                                <line x1="85" y1="45" x2="81" y2="30" stroke="#CBD5E1" stroke-width="4.5" />

                                <path d="M 73 29 L 83 29 C 86 29, 88 31, 88 33" fill="none" stroke="#334155" stroke-width="4.5" />
                                <circle cx="72" cy="29" r="3" fill="#1E293B" />


                                <path d="M 35 42 C 35 39, 51 39, 53 42 C 53 45, 47 46, 41 46 C 36 46, 35 44, 35 42 Z" fill="#272E36" />
                                <path d="M 37 41.5 C 40 40.5, 48 40.5, 51 41.5" fill="none" stroke="#64748B" stroke-width="1.2" />
                            </g>


                            <g id="front-basket">

                                <line x1="86" y1="53" x2="104" y2="53" stroke="#94A3B8" stroke-width="3" stroke-linecap="round" />

                                <path d="M 91 37 L 115 37 L 112 54 C 111.5 56, 109.5 57, 107.5 57 L 95 57 C 93 57, 91.5 56, 91.3 54 Z" fill="url(#basketGreen)" stroke="#15803D" stroke-width="1.5" stroke-linejoin="round" />

                                <rect x="89.5" y="35" width="27" height="3.5" rx="1.75" fill="#4ADE80" stroke="#15803D" stroke-width="1.2" />

                                <line x1="97" y1="41" x2="98" y2="53" stroke="#14532D" stroke-width="1.5" stroke-linecap="round" opacity="0.45" />
                                <line x1="103" y1="41" x2="103" y2="53" stroke="#14532D" stroke-width="1.5" stroke-linecap="round" opacity="0.45" />
                                <line x1="109" y1="41" x2="108" y2="53" stroke="#14532D" stroke-width="1.5" stroke-linecap="round" opacity="0.45" />

                                <circle cx="114" cy="54" r="2.8" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.2" />
                            </g>


                            <g id="crank-pedal">
                                <circle cx="58" cy="88" r="6.5" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2" />
                                <circle cx="58" cy="88" r="2.5" fill="#334155" />
                                <line x1="58" y1="88" x2="64" y2="97" stroke="#64748B" stroke-width="3" stroke-linecap="round" />
                                <rect x="60" y="96" width="8" height="3" rx="1.5" fill="#1E293B" />
                            </g>
                        </svg>
                    </div>
                    <div className='text-xs font-bold tracking-tight'>따릉이대여소</div>
                </NavLink>
                <nav className='flex w-full pag-1 lg:flex-col lg:gap-2'>
                    <NavLink to="/map"
                        className={({ isActive }) =>
                            `${linkBase} ${isActive ? linkActive : linkIdle}`
                        }>
                        <span className='text-xl leading-none'>🗺️</span>
                        Map
                    </NavLink>
                    <NavLink to="/favorites"
                        className={({ isActive }) =>
                            `${linkBase} ${isActive ? linkActive : linkIdle}`
                        }>
                        <span className='text-xl leading-none'>❤️</span>
                        Favorites
                    </NavLink>
                    <NavLink to="/about"
                        className={({ isActive }) =>
                            `${linkBase} ${isActive ? linkActive : linkIdle}`
                        }>
                        <span className='text-xl leading-none'>ℹ️</span>
                        About
                    </NavLink>
                </nav>
            </div>
        </header>
    )
}

export default Header