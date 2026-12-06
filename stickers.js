window.APP_STICKERS = (function () {
  const BASE_DAY_CATEGORIES = [
    {
      id: 'nature',
      label: 'Природа',
      stickers: [
        { id: 'd_sprout', svg: '<svg viewBox="0 0 40 40"><path d="M20 31 V17" stroke="#6aa374" stroke-width="2.2" stroke-linecap="round"/><path d="M20 20 C13 19, 11 13, 17 11 C20 10, 20 16, 20 20 Z" fill="#8fd19e"/><path d="M20 17 C27 16, 29 10, 23 8 C20 7, 20 13, 20 17 Z" fill="#a8e3b5"/><ellipse cx="20" cy="31" rx="6" ry="2.5" fill="#d4c3ae"/></svg>' },
        { id: 'd_leaf', svg: '<svg viewBox="0 0 40 40"><path d="M28 11 C17 11, 11 18, 12 28 C22 29, 29 23, 28 11 Z" fill="#95d5a2" stroke="#63a372" stroke-width="1.3"/><path d="M12 28 L25 14" stroke="#63a372" stroke-width="1.5" stroke-linecap="round"/></svg>' },
        { id: 'd_cloud', svg: '<svg viewBox="0 0 40 40"><path d="M11 26 A5.5 5.5 0 0 1 13 15.5 A7 7 0 0 1 26.5 16.5 A5 5 0 0 1 28 26 Z" fill="#dce8f8" stroke="#9bb7de" stroke-width="1.4"/></svg>' },
        { id: 'd_blossom', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="13" r="4.5" fill="#f7bdd0"/><circle cx="26.5" cy="18" r="4.5" fill="#f7bdd0"/><circle cx="24" cy="25.5" r="4.5" fill="#f7bdd0"/><circle cx="16" cy="25.5" r="4.5" fill="#f7bdd0"/><circle cx="13.5" cy="18" r="4.5" fill="#f7bdd0"/><circle cx="20" cy="20" r="3.6" fill="#ffe394"/></svg>' },
        { id: 'd_wave', svg: '<svg viewBox="0 0 40 40"><path d="M8 24 Q14 15 20 22 Q26 29 32 18" fill="none" stroke="#7fb8e6" stroke-width="2.6" stroke-linecap="round"/><path d="M10 17 Q15 11 21 16" fill="none" stroke="#add6f7" stroke-width="1.8" stroke-linecap="round"/></svg>' },
        { id: 'd_mush', svg: '<svg viewBox="0 0 40 40"><path d="M16 22 L15 30 Q20 32 25 30 L24 22 Z" fill="#efe4d3"/><path d="M9 22 C9 12, 31 12, 31 22 Q20 25 9 22 Z" fill="#eb9ab3"/><circle cx="16" cy="17" r="1.7" fill="#fff"/><circle cx="24" cy="16.5" r="2" fill="#fff"/></svg>' },
        { id: 'd_whale', svg: '<svg viewBox="0 0 40 40"><path d="M9 22 C9 15, 22 14, 27 20 L32 16 L31 23 L33 26 L26 24 C22 28, 9 28, 9 22 Z" fill="#9cc3eb"/><circle cx="15" cy="21" r="1.3" fill="#3a5270"/><path d="M19 14 Q18 10 16 10 M20 14 Q21 10 23 10" stroke="#9cc3eb" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>' },
        { id: 'd_acorn', svg: '<svg viewBox="0 0 40 40"><path d="M14 18 H26 V23 A6 6 0 0 1 14 23 Z" fill="#d9a875"/><path d="M12 18 C12 13, 28 13, 28 18 Z" fill="#9c6f47"/><path d="M20 13 V10" stroke="#755233" stroke-width="2" stroke-linecap="round"/></svg>' },
        { id: 'd_butterfly', svg: '<svg viewBox="0 0 40 40"><ellipse cx="14" cy="17" rx="5.5" ry="7" transform="rotate(-18 14 17)" fill="#b8d8f8"/><ellipse cx="26" cy="17" rx="5.5" ry="7" transform="rotate(18 26 17)" fill="#b8d8f8"/><ellipse cx="15" cy="25" rx="4" ry="4.5" fill="#d4b5f5"/><ellipse cx="25" cy="25" rx="4" ry="4.5" fill="#d4b5f5"/><line x1="20" y1="12" x2="20" y2="28" stroke="#5d728f" stroke-width="2" stroke-linecap="round"/></svg>' },
        { id: 'd_rainbow', svg: '<svg viewBox="0 0 40 40"><path d="M9 27 A11 11 0 0 1 31 27" fill="none" stroke="#f29bb8" stroke-width="2.6" stroke-linecap="round"/><path d="M12 27 A8 8 0 0 1 28 27" fill="none" stroke="#ffd97d" stroke-width="2.6" stroke-linecap="round"/><path d="M15 27 A5 5 0 0 1 25 27" fill="none" stroke="#8fd1a6" stroke-width="2.6" stroke-linecap="round"/></svg>' },
        { id: 'd_mountain', svg: '<svg viewBox="0 0 40 40"><polygon points="7,30 18,12 29,30" fill="#9eb8d9"/><polygon points="18,30 26,17 34,30" fill="#7d9bc2"/><polygon points="18,12 15,17 18,16 21,17" fill="#ffffff"/></svg>' },
        { id: 'd_pinecone', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="21" rx="7" ry="10" fill="#b5865c"/><path d="M14 17 Q20 21 26 17 M13 22 Q20 26 27 22 M15 27 Q20 30 25 27" fill="none" stroke="#855d3b" stroke-width="1.6" stroke-linecap="round"/></svg>' }
      ]
    },
    {
      id: 'cosmos',
      label: 'Космос',
      stickers: [
        { id: 'd_star', svg: '<svg viewBox="0 0 40 40"><polygon points="20,7 23.5,15.5 32.5,16.5 25.8,22.4 27.6,31.2 20,26.6 12.4,31.2 14.2,22.4 7.5,16.5 16.5,15.5" fill="#ffd97d" stroke="#e0ad48" stroke-width="1.2"/></svg>' },
        { id: 'd_moon', svg: '<svg viewBox="0 0 40 40"><path d="M24 9 A10.5 10.5 0 1 0 31 26 A8.5 8.5 0 1 1 24 9 Z" fill="#f7d57c" stroke="#cfa546" stroke-width="1.2"/></svg>' },
        { id: 'd_saturn', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="7.5" fill="#e6be8a"/><ellipse cx="20" cy="20" rx="15" ry="4" transform="rotate(-22 20 20)" fill="none" stroke="#8ca6d6" stroke-width="1.8"/></svg>' },
        { id: 'd_sun', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="7" fill="#ffd166"/><path d="M20 7 V10 M20 30 V33 M7 20 H10 M30 20 H33 M11 11 L13 13 M27 27 L29 29 M29 11 L27 13 M13 27 L11 29" stroke="#e8a838" stroke-width="2" stroke-linecap="round"/></svg>' },
        { id: 'd_comet', svg: '<svg viewBox="0 0 40 40"><path d="M11 29 L24 16 M15 31 L27 19 M9 25 L21 13" stroke="#9ec5f0" stroke-width="1.8" stroke-linecap="round"/><circle cx="26" cy="14" r="5" fill="#ffe08c"/></svg>' },
        { id: 'd_sparkle', svg: '<svg viewBox="0 0 40 40"><path d="M20 7 L23 17 L33 20 L23 23 L20 33 L17 23 L7 20 L17 17 Z" fill="#c7b5f5"/></svg>' },
        { id: 'd_aurora', svg: '<svg viewBox="0 0 40 40"><path d="M8 26 Q15 11 21 20 T33 13" fill="none" stroke="#84d2c5" stroke-width="3" stroke-linecap="round"/><path d="M9 30 Q16 17 22 25 T32 19" fill="none" stroke="#b8a9f2" stroke-width="2.2" stroke-linecap="round"/></svg>' },
        { id: 'd_rocket', svg: '<svg viewBox="0 0 40 40"><path d="M20 7 C25 13, 26 21, 24 27 H16 C14 21, 15 13, 20 7 Z" fill="#eef4fc" stroke="#7d96bf" stroke-width="1.3"/><polygon points="16,23 11,28 16,27" fill="#f28d9e"/><polygon points="24,23 29,28 24,27" fill="#f28d9e"/><circle cx="20" cy="17" r="2.6" fill="#89b8eb"/><path d="M18 28 L20 33 L22 28" fill="#ffcf6e"/></svg>' },
        { id: 'd_telescope', svg: '<svg viewBox="0 0 40 40"><polygon points="10,16 28,11 30,17 11,20" fill="#9bb7de"/><line x1="20" y1="18" x2="15" y2="30" stroke="#6f89b0" stroke-width="2" stroke-linecap="round"/><line x1="20" y1="18" x2="25" y2="30" stroke="#6f89b0" stroke-width="2" stroke-linecap="round"/></svg>' },
        { id: 'd_constellation', svg: '<svg viewBox="0 0 40 40"><polyline points="10,25 17,15 24,22 30,12" fill="none" stroke="#9ec5f0" stroke-width="1.5"/><circle cx="10" cy="25" r="2.2" fill="#ffd97d"/><circle cx="17" cy="15" r="2.5" fill="#ffd97d"/><circle cx="24" cy="22" r="2" fill="#ffd97d"/><circle cx="30" cy="12" r="2.5" fill="#ffd97d"/></svg>' },
        { id: 'd_ufo', svg: '<svg viewBox="0 0 40 40"><path d="M14 18 A6 6 0 0 1 26 18" fill="#b8d8f8"/><ellipse cx="20" cy="20" rx="12" ry="4.5" fill="#9bb7de" stroke="#6f89b0" stroke-width="1.2"/><circle cx="14" cy="20" r="1.2" fill="#ffd966"/><circle cx="20" cy="21" r="1.2" fill="#ffd966"/><circle cx="26" cy="20" r="1.2" fill="#ffd966"/></svg>' },
        { id: 'd_eclipse', svg: '<svg viewBox="0 0 40 40"><circle cx="21" cy="20" r="9.5" fill="#ffd97d"/><circle cx="18" cy="20" r="8.5" fill="#475b75"/></svg>' }
      ]
    },
    {
      id: 'focus',
      label: 'Фокус',
      stickers: [
        { id: 'd_key', svg: '<svg viewBox="0 0 40 40"><circle cx="14" cy="16" r="5" fill="none" stroke="#d9a648" stroke-width="2.4"/><path d="M18 19.5 L28 29 M24.5 25.5 L27.5 22.5" stroke="#d9a648" stroke-width="2.4" stroke-linecap="round"/></svg>' },
        { id: 'd_compass', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="#edf2fa" stroke="#7d96bf" stroke-width="1.6"/><polygon points="20,12 23,20 20,28 17,20" fill="#e0899b"/></svg>' },
        { id: 'd_hourglass', svg: '<svg viewBox="0 0 40 40"><path d="M13 10 H27 L20 20 L27 30 H13 L20 20 Z" fill="#f5e6cc" stroke="#b59467" stroke-width="1.5" stroke-linejoin="round"/></svg>' },
        { id: 'd_lighthouse', svg: '<svg viewBox="0 0 40 40"><polygon points="17,15 23,15 25,31 15,31" fill="#f299a8"/><rect x="16.5" y="11" width="7" height="4" rx="1" fill="#ffe08c"/><path d="M14 31 H26" stroke="#7d96bf" stroke-width="2" stroke-linecap="round"/></svg>' },
        { id: 'd_target', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="none" stroke="#8aa4cc" stroke-width="2"/><circle cx="20" cy="20" r="6.5" fill="none" stroke="#e894a8" stroke-width="2"/><circle cx="20" cy="20" r="2.5" fill="#8aa4cc"/></svg>' },
        { id: 'd_lamp', svg: '<svg viewBox="0 0 40 40"><path d="M15 22 A6.5 6.5 0 1 1 25 22 L23 26 H17 Z" fill="#ffe28a" stroke="#d6a73e" stroke-width="1.3"/><rect x="17.5" y="27" width="5" height="3" rx="1" fill="#9aa8bd"/></svg>' },
        { id: 'd_bag', svg: '<svg viewBox="0 0 40 40"><rect x="11" y="15" width="18" height="15" rx="3.5" fill="#9bc2b2"/><path d="M16 15 V12 A4 4 0 0 1 24 12 V15" fill="none" stroke="#699684" stroke-width="2"/></svg>' },
        { id: 'd_anchor', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="11" r="2.5" fill="none" stroke="#6f89b0" stroke-width="2"/><line x1="20" y1="13.5" x2="20" y2="29" stroke="#6f89b0" stroke-width="2.2" stroke-linecap="round"/><path d="M12 23 A8 8 0 0 0 28 23" fill="none" stroke="#6f89b0" stroke-width="2.2" stroke-linecap="round"/></svg>' },
        { id: 'd_gem', svg: '<svg viewBox="0 0 40 40"><polygon points="14,11 26,11 31,18 20,30 9,18" fill="#9cd3f5" stroke="#689ec2" stroke-width="1.3" stroke-linejoin="round"/><polyline points="9,18 31,18" fill="none" stroke="#ffffff" stroke-width="1.2"/></svg>' },
        { id: 'd_shield', svg: '<svg viewBox="0 0 40 40"><path d="M20 8 L30 12 V20 C30 26, 25 30, 20 32 C15 30, 10 26, 10 20 V12 Z" fill="#b4c9e6" stroke="#6f89b0" stroke-width="1.4"/></svg>' },
        { id: 'd_flag', svg: '<svg viewBox="0 0 40 40"><line x1="13" y1="9" x2="13" y2="32" stroke="#6f89b0" stroke-width="2.2" stroke-linecap="round"/><polygon points="13,10 29,14 13,20" fill="#f299a8"/></svg>' },
        { id: 'd_puzzle', svg: '<svg viewBox="0 0 40 40"><rect x="11" y="13" width="16" height="16" rx="3" fill="#95d5a2"/><circle cx="19" cy="12" r="3" fill="#95d5a2"/><circle cx="28" cy="21" r="3" fill="#95d5a2"/></svg>' }
      ]
    },
    {
      id: 'cozy',
      label: 'Уют',
      stickers: [
        { id: 'd_matcha', svg: '<svg viewBox="0 0 40 40"><path d="M11 17 H27 V24 A8 8 0 0 1 11 24 Z" fill="#9fd1a8" stroke="#6da377" stroke-width="1.4"/><path d="M27 19 H30 A2.5 2.5 0 0 1 30 24 H27" fill="none" stroke="#6da377" stroke-width="1.4"/><path d="M16 12 Q15 9 17 7 M22 12 Q21 9 23 7" stroke="#9eb0c9" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>' },
        { id: 'd_heart', svg: '<svg viewBox="0 0 40 40"><path d="M20 31 C11 25, 8 18, 12 13.5 C15 10.5, 18.5 12.5, 20 15 C21.5 12.5, 25 10.5, 28 13.5 C32 18, 29 25, 20 31 Z" fill="#f29bb8"/></svg>' },
        { id: 'd_candle', svg: '<svg viewBox="0 0 40 40"><rect x="14" y="18" width="12" height="13" rx="2.5" fill="#f2e4cf" stroke="#ccb799" stroke-width="1.2"/><path d="M20 8 C17 12, 17 15, 20 16 C23 15, 23 12, 20 8 Z" fill="#ffcf6e"/></svg>' },
        { id: 'd_home', svg: '<svg viewBox="0 0 40 40"><polygon points="20,9 9,19 31,19" fill="#e89ba8"/><rect x="12" y="19" width="16" height="12" rx="2" fill="#f7efe4"/><rect x="18" y="23" width="4" height="8" fill="#c9a581"/></svg>' },
        { id: 'd_book', svg: '<svg viewBox="0 0 40 40"><path d="M10 12 Q15 10 20 13 Q25 10 30 12 V28 Q25 26 20 29 Q15 26 10 28 Z" fill="#a7c4eb" stroke="#6f92c2" stroke-width="1.3"/><line x1="20" y1="13" x2="20" y2="29" stroke="#6f92c2" stroke-width="1.3"/></svg>' },
        { id: 'd_croissant', svg: '<svg viewBox="0 0 40 40"><path d="M10 24 C10 15, 30 15, 30 24 C26 26, 14 26, 10 24 Z" fill="#e6b273" stroke="#bd8646" stroke-width="1.2"/></svg>' },
        { id: 'd_yarn', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#d4b5ed"/><path d="M13 16 Q20 22 27 15 M12 22 Q20 17 28 23 M26 28 Q31 30 33 27" fill="none" stroke="#9a74ba" stroke-width="1.5" stroke-linecap="round"/></svg>' },
        { id: 'd_pillow', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="12" width="20" height="16" rx="5" fill="#f7d6e0" stroke="#d99eb0" stroke-width="1.4"/><circle cx="20" cy="20" r="2" fill="#d99eb0"/></svg>' },
        { id: 'd_teapot', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="8" fill="#a8d5ba"/><path d="M27 20 L32 16 M12 20 A3 3 0 0 0 12 25" fill="none" stroke="#6ea383" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="13" r="2" fill="#6ea383"/></svg>' },
        { id: 'd_slippers', svg: '<svg viewBox="0 0 40 40"><ellipse cx="15" cy="21" rx="4.2" ry="8" fill="#f5c6d6"/><ellipse cx="25" cy="21" rx="4.2" ry="8" fill="#f5c6d6"/></svg>' },
        { id: 'd_cat_sleep', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="23" rx="10" ry="7" fill="#f2d2b6"/><polygon points="12,18 14,11 18,16" fill="#f2d2b6"/><polygon points="28,18 26,11 22,16" fill="#f2d2b6"/><path d="M15 22 Q17 24 19 22 M21 22 Q23 24 25 22" fill="none" stroke="#755233" stroke-width="1.4" stroke-linecap="round"/></svg>' },
        { id: 'd_lamp_desk', svg: '<svg viewBox="0 0 40 40"><polygon points="13,12 27,12 30,20 10,20" fill="#ffd97d"/><rect x="18.5" y="20" width="3" height="10" fill="#b59467"/><rect x="14" y="29" width="12" height="3" rx="1.5" fill="#b59467"/></svg>' }
      ]
    },
    {
      id: 'craft',
      label: 'Творчество',
      stickers: [
        { id: 'd_crane', svg: '<svg viewBox="0 0 40 40"><polygon points="8,21 19,17 26,9 24,21 32,24 21,25 16,31 16,23" fill="#b7d3f2" stroke="#769cc7" stroke-width="1.2" stroke-linejoin="round"/></svg>' },
        { id: 'd_palette', svg: '<svg viewBox="0 0 40 40"><path d="M20 9 A11 11 0 1 0 30 24 C30 21, 26 21, 26 18 C26 15, 31 15, 29 12 A11 11 0 0 0 20 9 Z" fill="#f5e6d3"/><circle cx="15" cy="16" r="2" fill="#eb8da6"/><circle cx="21" cy="13" r="2" fill="#ffd166"/><circle cx="14" cy="23" r="2" fill="#82c9a5"/></svg>' },
        { id: 'd_note', svg: '<svg viewBox="0 0 40 40"><path d="M16 27 V13 L28 10 V24" fill="none" stroke="#9e82d9" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="13.5" cy="27" r="3.3" fill="#9e82d9"/><circle cx="25.5" cy="24" r="3.3" fill="#9e82d9"/></svg>' },
        { id: 'd_camera', svg: '<svg viewBox="0 0 40 40"><rect x="9" y="14" width="22" height="15" rx="3.5" fill="#9eb4cf"/><circle cx="20" cy="21.5" r="4.5" fill="#eef4fc" stroke="#5b7391" stroke-width="1.5"/><rect x="15" y="11" width="6" height="3" rx="1" fill="#7d95b3"/></svg>' },
        { id: 'd_feather', svg: '<svg viewBox="0 0 40 40"><path d="M29 9 C21 10, 14 17, 13 26 L21 24 C27 21, 30 15, 29 9 Z" fill="#a8c9f0"/><path d="M10 31 L25 14" stroke="#668cb8" stroke-width="1.6" stroke-linecap="round"/></svg>' },
        { id: 'd_plane', svg: '<svg viewBox="0 0 40 40"><polygon points="8,20 31,10 24,30 18,23" fill="#b8d8f8" stroke="#6f9ac7" stroke-width="1.2" stroke-linejoin="round"/></svg>' },
        { id: 'd_crown', svg: '<svg viewBox="0 0 40 40"><polygon points="9,26 11,14 17,20 20,12 23,20 29,14 31,26" fill="#ffd97d" stroke="#d9a73b" stroke-width="1.2" stroke-linejoin="round"/></svg>' },
        { id: 'd_pencil', svg: '<svg viewBox="0 0 40 40"><polygon points="11,29 13,22 25,10 30,15 18,27" fill="#ffd97d" stroke="#c99b42" stroke-width="1.2"/><polygon points="11,29 13,22 18,27" fill="#f29bb8"/></svg>' },
        { id: 'd_film', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="11" width="20" height="18" rx="3" fill="#8ca6d6"/><rect x="15" y="14" width="10" height="5" rx="1" fill="#eef4fc"/><rect x="15" y="21" width="10" height="5" rx="1" fill="#eef4fc"/></svg>' },
        { id: 'd_headphones', svg: '<svg viewBox="0 0 40 40"><path d="M11 22 A9 9 0 0 1 29 22" fill="none" stroke="#7d96bf" stroke-width="2.6" stroke-linecap="round"/><rect x="9" y="20" width="4.5" height="8" rx="2" fill="#f29bb8"/><rect x="26.5" y="20" width="4.5" height="8" rx="2" fill="#f29bb8"/></svg>' },
        { id: 'd_piano', svg: '<svg viewBox="0 0 40 40"><rect x="9" y="13" width="22" height="15" rx="2.5" fill="#ffffff" stroke="#6f89b0" stroke-width="1.4"/><rect x="13" y="13" width="3" height="8" fill="#3b4859"/><rect x="18.5" y="13" width="3" height="8" fill="#3b4859"/><rect x="24" y="13" width="3" height="8" fill="#3b4859"/></svg>' },
        { id: 'd_scissors', svg: '<svg viewBox="0 0 40 40"><circle cx="14" cy="26" r="3.5" fill="none" stroke="#e894a8" stroke-width="2"/><circle cx="26" cy="26" r="3.5" fill="none" stroke="#e894a8" stroke-width="2"/><line x1="16" y1="23" x2="26" y2="11" stroke="#7d96bf" stroke-width="2" stroke-linecap="round"/><line x1="24" y1="23" x2="14" y2="11" stroke="#7d96bf" stroke-width="2" stroke-linecap="round"/></svg>' }
      ]
    },
    {
      id: 'mystic',
      label: 'Мистика',
      stickers: [
        { id: 'd_crystal', svg: '<svg viewBox="0 0 40 40"><polygon points="20,6 29,15 26,32 14,32 11,15" fill="#a8ccf5" stroke="#6e99cc" stroke-width="1.3" stroke-linejoin="round"/><line x1="20" y1="6" x2="20" y2="32" stroke="#ffffff" stroke-width="1.2"/></svg>' },
        { id: 'd_dream', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="17" r="7.5" fill="none" stroke="#c79cd9" stroke-width="1.8"/><path d="M15 24 L13 31 M20 25 L20 33 M25 24 L27 31" stroke="#c79cd9" stroke-width="1.5" stroke-linecap="round"/></svg>' },
        { id: 'd_lantern', svg: '<svg viewBox="0 0 40 40"><rect x="14" y="13" width="12" height="16" rx="3" fill="#ffe699" stroke="#c99b42" stroke-width="1.4"/><path d="M16 13 Q20 8 24 13" fill="none" stroke="#c99b42" stroke-width="1.6"/></svg>' },
        { id: 'd_potion', svg: '<svg viewBox="0 0 40 40"><rect x="17" y="8" width="6" height="4" rx="1" fill="#cfa77e"/><circle cx="20" cy="23" r="9" fill="#e6a8d0"/></svg>' },
        { id: 'd_eye', svg: '<svg viewBox="0 0 40 40"><path d="M7 20 Q20 10 33 20 Q20 30 7 20 Z" fill="#eef3fc" stroke="#7c93b8" stroke-width="1.5"/><circle cx="20" cy="20" r="4.5" fill="#89a8d6"/><circle cx="20" cy="20" r="1.8" fill="#2d3748"/></svg>' },
        { id: 'd_clover', svg: '<svg viewBox="0 0 40 40"><circle cx="16" cy="15" r="4.3" fill="#8fd1a6"/><circle cx="24" cy="15" r="4.3" fill="#8fd1a6"/><circle cx="16" cy="23" r="4.3" fill="#8fd1a6"/><circle cx="24" cy="23" r="4.3" fill="#8fd1a6"/><path d="M20 24 Q20 30 16 33" fill="none" stroke="#6aa37d" stroke-width="1.6" stroke-linecap="round"/></svg>' },
        { id: 'd_bubble', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="rgba(166, 207, 250, 0.35)" stroke="#84b3e6" stroke-width="1.5"/><ellipse cx="16" cy="15.5" rx="3" ry="1.6" transform="rotate(-25 16 15.5)" fill="#ffffff"/></svg>' },
        { id: 'd_orb', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="18" r="9.5" fill="#c7b5f5"/><rect x="13" y="27" width="14" height="4" rx="2" fill="#d9a73b"/><circle cx="17" cy="15" r="2" fill="#ffffff" opacity="0.75"/></svg>' },
        { id: 'd_tarot', svg: '<svg viewBox="0 0 40 40"><rect x="12" y="8" width="16" height="24" rx="3" fill="#f7eedc" stroke="#c99b42" stroke-width="1.4"/><polygon points="20,14 22,19 27,20 22,21 20,26 18,21 13,20 18,19" fill="#d99eb0"/></svg>' },
        { id: 'd_rune', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="#e6ecf8" stroke="#8ca6d6" stroke-width="1.4"/><path d="M20 12 V28 M20 15 L25 19 L20 23" fill="none" stroke="#5b7391" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
        { id: 'd_witch_hat', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="28" rx="13" ry="3.5" fill="#9a74ba"/><polygon points="12,28 21,9 28,28" fill="#b898d9"/><rect x="14" y="24" width="12" height="2.5" fill="#ffd97d"/></svg>' },
        { id: 'd_cauldron', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="23" r="9" fill="#5b677d"/><rect x="13" y="14" width="14" height="3" rx="1.5" fill="#434d5e"/><circle cx="18" cy="10" r="2" fill="#95d5a2"/><circle cx="23" cy="8" r="1.5" fill="#d4b5f5"/></svg>' }
      ]
    }
  ];

  // Пак 1: Новый год (14 стикеров)
  const NEW_YEAR_DAY_CATEGORY = {
    id: 'newyear',
    label: '🎄 Новый год',
    stickers: [
      { id: 'ny_tree', svg: '<svg viewBox="0 0 40 40"><polygon points="20,6 10,19 15,19 8,29 32,29 25,19 30,19" fill="#70c48e" stroke="#478f62" stroke-width="1.3" stroke-linejoin="round"/><rect x="18" y="29" width="4" height="5" rx="1" fill="#b88c63"/><circle cx="20" cy="6" r="2.2" fill="#ffd966"/><circle cx="16" cy="23" r="1.6" fill="#f2798f"/><circle cx="24" cy="25" r="1.6" fill="#ffd966"/></svg>' },
      { id: 'ny_snowflake', svg: '<svg viewBox="0 0 40 40"><path d="M20 7 V33 M7 20 H33 M11 11 L29 29 M29 11 L11 29" stroke="#7fb8eb" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="#dceeff" stroke="#7fb8eb" stroke-width="1.4"/></svg>' },
      { id: 'ny_candycane', svg: '<svg viewBox="0 0 40 40"><path d="M23 31 V15 A5 5 0 0 0 13 15 V17" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/><path d="M23 31 V15 A5 5 0 0 0 13 15 V17" fill="none" stroke="#eb6b82" stroke-width="5" stroke-dasharray="4 4" stroke-linecap="round"/></svg>' },
      { id: 'ny_ginger', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="13" r="5.5" fill="#d99b66"/><path d="M11 21 H29 M16 20 L14 31 M24 20 L26 31 M16 20 H24 V26 H16 Z" stroke="#d99b66" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18.2" cy="12" r="1" fill="#fff"/><circle cx="21.8" cy="12" r="1" fill="#fff"/><circle cx="20" cy="22" r="1.1" fill="#eb6b82"/><circle cx="20" cy="25.5" r="1.1" fill="#70c48e"/></svg>' },
      { id: 'ny_snowman', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="26" r="7.5" fill="#ffffff" stroke="#b3cce6" stroke-width="1.3"/><circle cx="20" cy="15" r="5.2" fill="#ffffff" stroke="#b3cce6" stroke-width="1.3"/><polygon points="20,15 26,16.5 20,17.5" fill="#f59b42"/><circle cx="18.2" cy="13.8" r="1" fill="#3a5270"/><circle cx="21.5" cy="13.8" r="1" fill="#3a5270"/></svg>' },
      { id: 'ny_gift', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="16" width="20" height="16" rx="2.5" fill="#f2859b"/><rect x="9" y="13" width="22" height="4.5" rx="1.5" fill="#fa9eb1"/><rect x="18.5" y="13" width="3" height="19" fill="#ffe07d"/><path d="M20 13 C16 8, 12 10, 15 13 C17 14, 20 13, 20 13 C20 13, 23 14, 25 13 C28 10, 24 8, 20 13 Z" fill="#ffe07d"/></svg>' },
      { id: 'ny_mitten', svg: '<svg viewBox="0 0 40 40"><path d="M15 12 A6 6 0 0 1 27 12 V24 H15 Z" fill="#eb758c"/><path d="M15 18 H11 A2.5 2.5 0 0 0 11 23 H15" fill="#eb758c"/><rect x="14" y="24" width="14" height="4.5" rx="2" fill="#ffffff" stroke="#d5e1f0" stroke-width="1"/></svg>' },
      { id: 'ny_sparkler', svg: '<svg viewBox="0 0 40 40"><line x1="11" y1="30" x2="23" y2="18" stroke="#9aa8bd" stroke-width="2" stroke-linecap="round"/><path d="M23 9 V27 M14 18 H32 M17 12 L29 24 M29 12 L17 24" stroke="#ffcf56" stroke-width="1.8" stroke-linecap="round"/><circle cx="23" cy="18" r="3" fill="#fff3b0"/></svg>' },
      { id: 'ny_bell', svg: '<svg viewBox="0 0 40 40"><path d="M12 24 C12 14, 28 14, 28 24 L30 27 H10 Z" fill="#ffd666" stroke="#cfa136" stroke-width="1.3"/><circle cx="20" cy="28.5" r="2.4" fill="#cfa136"/></svg>' },
      { id: 'ny_mandarin', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="9.5" fill="#ff9f43"/><path d="M20 11 C22 8, 26 9, 25 12 Z" fill="#6ab04c"/></svg>' },
      { id: 'ny_sock', svg: '<svg viewBox="0 0 40 40"><path d="M17 10 H25 V23 C25 28, 13 30, 12 25 C11 21, 17 21, 17 18 Z" fill="#eb6b82"/><rect x="16" y="9" width="10" height="4" rx="1.5" fill="#ffffff"/></svg>' },
      { id: 'ny_bauble', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="9.5" fill="#7fb8eb"/><rect x="18" y="10" width="4" height="3" fill="#ffd666"/><path d="M12 22 H28" stroke="#ffd666" stroke-width="2"/></svg>' },
      { id: 'ny_champagne', svg: '<svg viewBox="0 0 40 40"><path d="M15 10 H25 L23 20 A3 3 0 0 1 17 20 Z" fill="#ffe699"/><line x1="20" y1="23" x2="20" y2="30" stroke="#cfa136" stroke-width="2"/><line x1="16" y1="30" x2="24" y2="30" stroke="#cfa136" stroke-width="2" stroke-linecap="round"/></svg>' },
      { id: 'ny_reindeer_head', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="23" r="8" fill="#c9956b"/><path d="M15 16 L11 9 M25 16 L29 9" stroke="#8c6244" stroke-width="2.2" stroke-linecap="round"/><circle cx="20" cy="24" r="2.2" fill="#eb5a71"/></svg>' }
    ]
  };

  // Пак 2: Tiny Brutal Pack for Man (16 бизнес/рок стикеров)
  const BRUTAL_DAY_CATEGORY = {
    id: 'brutal',
    label: '💼 Брутал',
    stickers: [
      { id: 'br_chart_up', svg: '<svg viewBox="0 0 40 40"><rect x="9" y="9" width="22" height="22" rx="3" fill="#e6edf5" stroke="#475b75" stroke-width="1.5"/><polyline points="12,25 17,20 21,22 28,13" fill="none" stroke="#2f9e66" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="24,13 28,13 28,17" fill="none" stroke="#2f9e66" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
      { id: 'br_candles', svg: '<svg viewBox="0 0 40 40"><line x1="14" y1="10" x2="14" y2="30" stroke="#e05666" stroke-width="1.6"/><rect x="12" y="15" width="4" height="10" fill="#e05666"/><line x1="20" y1="9" x2="20" y2="29" stroke="#2f9e66" stroke-width="1.6"/><rect x="18" y="12" width="4" height="11" fill="#2f9e66"/><line x1="26" y1="8" x2="26" y2="27" stroke="#2f9e66" stroke-width="1.6"/><rect x="24" y="10" width="4" height="9" fill="#2f9e66"/></svg>' },
      { id: 'br_report', svg: '<svg viewBox="0 0 40 40"><rect x="11" y="8" width="18" height="24" rx="2.5" fill="#ffffff" stroke="#475b75" stroke-width="1.5"/><line x1="15" y1="14" x2="25" y2="14" stroke="#475b75" stroke-width="2"/><line x1="15" y1="19" x2="25" y2="19" stroke="#7d91ab" stroke-width="2"/><line x1="15" y1="24" x2="21" y2="24" stroke="#2f9e66" stroke-width="2"/></svg>' },
      { id: 'br_briefcase', svg: '<svg viewBox="0 0 40 40"><rect x="9" y="14" width="22" height="15" rx="3" fill="#475b75"/><path d="M16 14 V11 H24 V14" fill="none" stroke="#2b3747" stroke-width="2"/><rect x="18" y="19" width="4" height="3" rx="0.8" fill="#ffd166"/></svg>' },
      { id: 'br_pie', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10.5" fill="#5c7699"/><path d="M20 20 L20 9.5 A10.5 10.5 0 0 1 30.5 20 Z" fill="#e06d53"/></svg>' },
      { id: 'br_espresso', svg: '<svg viewBox="0 0 40 40"><polygon points="13,14 27,14 25,31 15,31" fill="#d9c3ad" stroke="#594330" stroke-width="1.4"/><rect x="12" y="11" width="16" height="3" rx="1" fill="#3b2d22"/><rect x="14" y="19" width="12" height="6" fill="#6e4e37"/></svg>' },
      { id: 'br_steering', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="none" stroke="#2d3748" stroke-width="3"/><circle cx="20" cy="20" r="3.2" fill="#e06d53"/><line x1="9" y1="20" x2="31" y2="20" stroke="#2d3748" stroke-width="2.4"/><line x1="20" y1="20" x2="20" y2="31" stroke="#2d3748" stroke-width="2.4"/></svg>' },
      { id: 'br_guitar', svg: '<svg viewBox="0 0 40 40"><line x1="22" y1="18" x2="31" y2="9" stroke="#594330" stroke-width="2.8" stroke-linecap="round"/><polygon points="10,24 17,15 24,22 15,31" fill="#e05666" stroke="#2b3747" stroke-width="1.3"/></svg>' },
      { id: 'br_rockhand', svg: '<svg viewBox="0 0 40 40"><rect x="14" y="19" width="12" height="11" rx="3" fill="#f2c6a0" stroke="#594330" stroke-width="1.3"/><rect x="14" y="10" width="3" height="10" rx="1.5" fill="#f2c6a0" stroke="#594330" stroke-width="1.2"/><rect x="23" y="10" width="3" height="10" rx="1.5" fill="#f2c6a0" stroke="#594330" stroke-width="1.2"/><rect x="17" y="17" width="6" height="4" rx="1.5" fill="#e0a97b" stroke="#594330" stroke-width="1.1"/></svg>' },
      { id: 'br_boss_crown', svg: '<svg viewBox="0 0 40 40"><polygon points="8,27 10,13 16,19 20,10 24,19 30,13 32,27" fill="#ffd166" stroke="#475b75" stroke-width="1.5" stroke-linejoin="round"/></svg>' },
      { id: 'br_tie_icon', svg: '<svg viewBox="0 0 40 40"><polygon points="17,9 23,9 22,13 18,13" fill="#e05666"/><polygon points="18,13 22,13 24,27 20,32 16,27" fill="#c93b4b"/></svg>' },
      { id: 'br_dumbbell', svg: '<svg viewBox="0 0 40 40"><rect x="8" y="13" width="4.5" height="14" rx="1.5" fill="#475b75"/><rect x="27.5" y="13" width="4.5" height="14" rx="1.5" fill="#475b75"/><line x1="12.5" y1="20" x2="27.5" y2="20" stroke="#2b3747" stroke-width="3.2"/></svg>' },
      { id: 'br_shades', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="15" width="11" height="8" rx="2" fill="#1e242b"/><rect x="22" y="15" width="11" height="8" rx="2" fill="#1e242b"/><line x1="18" y1="17" x2="22" y2="17" stroke="#1e242b" stroke-width="2.4"/><line x1="9" y1="17" x2="12" y2="20" stroke="#ffffff" stroke-width="1.2"/></svg>' },
      { id: 'br_stopwatch', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="10" fill="#eef2f7" stroke="#3d526b" stroke-width="2"/><rect x="18" y="8" width="4" height="3" fill="#3d526b"/><line x1="20" y1="21" x2="20" y2="15" stroke="#e05666" stroke-width="2" stroke-linecap="round"/><line x1="20" y1="21" x2="25" y2="21" stroke="#3d526b" stroke-width="2" stroke-linecap="round"/></svg>' },
      { id: 'br_handshake', svg: '<svg viewBox="0 0 40 40"><rect x="8" y="17" width="12" height="7" rx="3" transform="rotate(-15 14 20)" fill="#f2c6a0"/><rect x="20" y="17" width="12" height="7" rx="3" transform="rotate(15 26 20)" fill="#e0a97b"/></svg>' },
      { id: 'br_gold_bar', svg: '<svg viewBox="0 0 40 40"><polygon points="12,15 28,15 32,27 8,27" fill="#ffd166" stroke="#c99b42" stroke-width="1.4"/></svg>' }
    ]
  };

  // Пак 3: Локация Газон (12 стикеров: дневной и ночной газон)
  const LAWN_DAY_CATEGORY = {
    id: 'lawn',
    label: '🌿 Газон',
    stickers: [
      { id: 'lw_daisy', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="12" r="4" fill="#fff" stroke="#dce6d9" stroke-width="1"/><circle cx="27" cy="17" r="4" fill="#fff" stroke="#dce6d9" stroke-width="1"/><circle cx="25" cy="25" r="4" fill="#fff" stroke="#dce6d9" stroke-width="1"/><circle cx="15" cy="25" r="4" fill="#fff" stroke="#dce6d9" stroke-width="1"/><circle cx="13" cy="17" r="4" fill="#fff" stroke="#dce6d9" stroke-width="1"/><circle cx="20" cy="19" r="3.8" fill="#ffd966"/></svg>' },
      { id: 'lw_chanterelle', svg: '<svg viewBox="0 0 40 40"><path d="M11 16 Q20 21 29 16 L23 23 L22 31 H18 L17 23 Z" fill="#ffbe55" stroke="#d99326" stroke-width="1.2" stroke-linejoin="round"/></svg>' },
      { id: 'lw_ladybug', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="9" fill="#f26b7a"/><circle cx="20" cy="12" r="4" fill="#2d3748"/><line x1="20" y1="13" x2="20" y2="30" stroke="#2d3748" stroke-width="1.8"/><circle cx="16.5" cy="19" r="1.5" fill="#2d3748"/><circle cx="23.5" cy="19" r="1.5" fill="#2d3748"/><circle cx="17" cy="24.5" r="1.4" fill="#2d3748"/><circle cx="23" cy="24.5" r="1.4" fill="#2d3748"/></svg>' },
      { id: 'lw_bunny', svg: '<svg viewBox="0 0 40 40"><ellipse cx="16" cy="12" rx="2.6" ry="7" fill="#ffffff" stroke="#b8c9b4" stroke-width="1.2"/><ellipse cx="24" cy="12" rx="2.6" ry="7" fill="#ffffff" stroke="#b8c9b4" stroke-width="1.2"/><circle cx="20" cy="23" r="8" fill="#ffffff" stroke="#b8c9b4" stroke-width="1.2"/><circle cx="17.5" cy="22" r="1.2" fill="#475569"/><circle cx="22.5" cy="22" r="1.2" fill="#475569"/><circle cx="20" cy="24.5" r="1.3" fill="#f59bb5"/></svg>' },
      { id: 'lw_bird', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="21" rx="9" ry="7.5" fill="#8fd3f5"/><polygon points="28,20 33,21.5 28,23" fill="#ffbe55"/><circle cx="23.5" cy="19" r="1.3" fill="#2d3748"/></svg>' },
      { id: 'lw_strawberry', svg: '<svg viewBox="0 0 40 40"><path d="M13 16 C13 12, 27 12, 27 16 C27 24, 20 31, 20 31 C20 31, 13 24, 13 16 Z" fill="#f26b84"/><path d="M15 14 L20 11 L25 14" fill="#6ab04c"/><circle cx="18" cy="19" r="0.9" fill="#ffe07d"/><circle cx="22" cy="20" r="0.9" fill="#ffe07d"/><circle cx="20" cy="24" r="0.9" fill="#ffe07d"/></svg>' },
      { id: 'lw_snail', svg: '<svg viewBox="0 0 40 40"><path d="M10 27 H29 C31 27, 31 23, 28 23 H13 Z" fill="#f5d6ba"/><circle cx="19" cy="20" r="7.5" fill="#d49a6a" stroke="#9e6b40" stroke-width="1.3"/></svg>' },
      { id: 'lw_dandelion', svg: '<svg viewBox="0 0 40 40"><line x1="20" y1="22" x2="20" y2="32" stroke="#6aa374" stroke-width="2"/><circle cx="20" cy="16" r="7.5" fill="#fff8eb" stroke="#d9ceb8" stroke-width="1.3" stroke-dasharray="2 2"/></svg>' },
      { id: 'lw_hedgehog', svg: '<svg viewBox="0 0 40 40"><path d="M10 24 A10 10 0 0 1 30 24 Z" fill="#8c6244"/><path d="M23 24 L31 22 L28 26 Z" fill="#f2d2b6"/></svg>' },
      { id: 'lw_firefly', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="23" rx="6" ry="7" fill="#ffe66d"/><circle cx="20" cy="14" r="4" fill="#3b4859"/></svg>' },
      { id: 'lw_owl', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="22" rx="8.5" ry="9.5" fill="#9a74ba"/><circle cx="17" cy="18" r="3" fill="#ffffff"/><circle cx="23" cy="18" r="3" fill="#ffffff"/><circle cx="17" cy="18" r="1.4" fill="#1e293b"/><circle cx="23" cy="18" r="1.4" fill="#1e293b"/><polygon points="18.5,21 21.5,21 20,24" fill="#ffd966"/></svg>' },
      { id: 'lw_night_fern', svg: '<svg viewBox="0 0 40 40"><path d="M20 31 C16 22, 16 14, 22 9" fill="none" stroke="#7ee0a8" stroke-width="2.4" stroke-linecap="round"/><path d="M18 24 L13 21 M18 19 L13 16 M20 22 L25 19 M20 17 L25 14" stroke="#7ee0a8" stroke-width="2" stroke-linecap="round"/></svg>' }
    ]
  };

  // Пак 4: For Girls Only (18 эксклюзивных женственных стикеров)
  const GIRLS_DAY_CATEGORY = {
    id: 'girls',
    label: '🌸 For Girls',
    stickers: [
      { id: 'gr_sakura', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="12" r="4.8" fill="#ffb7d5"/><circle cx="27.5" cy="17.5" r="4.8" fill="#ffb7d5"/><circle cx="24.5" cy="26" r="4.8" fill="#ffb7d5"/><circle cx="15.5" cy="26" r="4.8" fill="#ffb7d5"/><circle cx="12.5" cy="17.5" r="4.8" fill="#ffb7d5"/><circle cx="20" cy="19.5" r="3.4" fill="#ff699f"/></svg>' },
      { id: 'gr_bow', svg: '<svg viewBox="0 0 40 40"><polygon points="20,20 9,12 9,28" fill="#ff8ec4" stroke="#d95b96" stroke-width="1.2" stroke-linejoin="round"/><polygon points="20,20 31,12 31,28" fill="#ff8ec4" stroke="#d95b96" stroke-width="1.2" stroke-linejoin="round"/><circle cx="20" cy="20" r="3.5" fill="#ff66b0"/></svg>' },
      { id: 'gr_lipstick', svg: '<svg viewBox="0 0 40 40"><rect x="15" y="21" width="10" height="11" rx="1.5" fill="#ffd666"/><rect x="16" y="17" width="8" height="4" fill="#e2e8f0"/><path d="M17 17 V11 L23 9 V17 Z" fill="#f25c84"/></svg>' },
      { id: 'gr_perfume', svg: '<svg viewBox="0 0 40 40"><rect x="12" y="15" width="16" height="16" rx="4" fill="#ffd6e8" stroke="#d96298" stroke-width="1.4"/><rect x="17" y="10" width="6" height="5" fill="#ffd666"/><circle cx="26" cy="11" r="2.5" fill="#ff8ec4"/></svg>' },
      { id: 'gr_tiara', svg: '<svg viewBox="0 0 40 40"><path d="M9 26 Q20 10 31 26 Z" fill="#ffe699" stroke="#d9a73b" stroke-width="1.3"/><circle cx="20" cy="17" r="2.2" fill="#ff7eb8"/><circle cx="15" cy="21" r="1.6" fill="#9cd3f5"/><circle cx="25" cy="21" r="1.6" fill="#9cd3f5"/></svg>' },
      { id: 'gr_mirror', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="16" rx="7" ry="8.5" fill="#dff2ff" stroke="#ff8ec4" stroke-width="2.2"/><rect x="18.2" y="24.5" width="3.6" height="8" rx="1.5" fill="#ff8ec4"/></svg>' },
      { id: 'gr_cupcake', svg: '<svg viewBox="0 0 40 40"><polygon points="13,21 27,21 25,31 15,31" fill="#f5c6d6"/><path d="M11 21 C11 14, 29 14, 29 21 Z" fill="#fff0f6"/><circle cx="20" cy="12" r="2.4" fill="#f25c84"/></svg>' },
      { id: 'gr_macaron', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="14" width="20" height="5" rx="2.5" fill="#ffb7d5"/><rect x="11" y="19" width="18" height="2.5" fill="#ffffff"/><rect x="10" y="21.5" width="20" height="5" rx="2.5" fill="#ffb7d5"/></svg>' },
      { id: 'gr_swan', svg: '<svg viewBox="0 0 40 40"><path d="M11 24 C11 19, 23 19, 26 24 C23 28, 12 28, 11 24 Z" fill="#ffffff" stroke="#e0b8cb" stroke-width="1.2"/><path d="M24 22 C26 15, 22 10, 26 10 C28 10, 28 13, 26 14" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/></svg>' },
      { id: 'gr_pearl', svg: '<svg viewBox="0 0 40 40"><path d="M10 21 C12 13, 28 13, 30 21 C26 27, 14 27, 10 21 Z" fill="#ffd6e8"/><circle cx="20" cy="20" r="3.8" fill="#ffffff" stroke="#e0b8cb" stroke-width="1"/></svg>' },
      { id: 'gr_love_letter', svg: '<svg viewBox="0 0 40 40"><rect x="9" y="13" width="22" height="15" rx="2.5" fill="#fff5f9" stroke="#e68ab5" stroke-width="1.4"/><polyline points="9,14 20,22 31,14" fill="none" stroke="#e68ab5" stroke-width="1.4"/><circle cx="20" cy="21" r="2.6" fill="#f25c84"/></svg>' },
      { id: 'gr_wand', svg: '<svg viewBox="0 0 40 40"><line x1="11" y1="30" x2="24" y2="17" stroke="#ff8ec4" stroke-width="2.4" stroke-linecap="round"/><polygon points="25,9 26.8,13.5 31.5,14 28,17 29,21.5 25,19 21,21.5 22,17 18.5,14 23.2,13.5" fill="#ffd966"/></svg>' },
      { id: 'gr_heels', svg: '<svg viewBox="0 0 40 40"><path d="M10 26 H14 L19 18 L29 26 H22 L17 21 L14 26" fill="#f26b98" stroke="#c94673" stroke-width="1.2" stroke-linejoin="round"/></svg>' },
      { id: 'gr_handbag', svg: '<svg viewBox="0 0 40 40"><path d="M15 16 V13 A5 5 0 0 1 25 13 V16" fill="none" stroke="#d96298" stroke-width="2"/><polygon points="11,16 29,16 31,29 9,29" fill="#ff9ec9"/></svg>' },
      { id: 'gr_cherry', svg: '<svg viewBox="0 0 40 40"><path d="M15 24 Q20 13 22 10 Q24 14 26 24" fill="none" stroke="#6ab04c" stroke-width="1.8"/><circle cx="15" cy="25" r="4.5" fill="#f25c84"/><circle cx="26" cy="25" r="4.5" fill="#f25c84"/></svg>' },
      { id: 'gr_swan_crown', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#ffe6f2" stroke="#ff8ec4" stroke-width="1.5"/><path d="M20 25 C14 21, 13 16, 16 14.5 C18 13.5, 19.5 15, 20 16.5 C20.5 15, 22 13.5, 24 14.5 C27 16, 26 21, 20 25 Z" fill="#ff5c9c"/></svg>' },
      { id: 'gr_pink_heart_wings', svg: '<svg viewBox="0 0 40 40"><ellipse cx="10" cy="19" rx="5" ry="3" transform="rotate(-25 10 19)" fill="#ffffff"/><ellipse cx="30" cy="19" rx="5" ry="3" transform="rotate(25 30 19)" fill="#ffffff"/><path d="M20 27 C14 23, 13 18, 16 16.5 C18 15.5, 19.5 17, 20 18.5 C20.5 17, 22 15.5, 24 16.5 C27 18, 26 23, 20 27 Z" fill="#ff66b0"/></svg>' },
      { id: 'gr_rose_bouquet', svg: '<svg viewBox="0 0 40 40"><polygon points="13,18 27,18 20,31" fill="#ffd6e8"/><circle cx="17" cy="15" r="3.5" fill="#ff699f"/><circle cx="23" cy="15" r="3.5" fill="#ff8ec4"/><circle cx="20" cy="12" r="3.5" fill="#ff5c9c"/></svg>' }
    ]
  };

  // Ночные стикеры (28 штук: базовые + тематические)
  const NIGHT_STICKERS = [
    { id: 'n_spark', svg: '<svg viewBox="0 0 40 40"><path d="M20 8 L23 17 L32 20 L23 23 L20 32 L17 23 L8 20 L17 17 Z" fill="#ffd97d"/></svg>' },
    { id: 'n_flame', svg: '<svg viewBox="0 0 40 40"><path d="M20 8 C26 15, 29 20, 27 26 A8 8 0 0 1 13 26 C11 20, 15 15, 20 8 Z" fill="#ff9671"/><path d="M20 17 C23 21, 24 24, 23 27 A4 4 0 0 1 17 27 C16 24, 17 21, 20 17 Z" fill="#ffe184"/></svg>' },
    { id: 'n_moon', svg: '<svg viewBox="0 0 40 40"><path d="M24 9 A10 10 0 1 0 30 26 A8 8 0 1 1 24 9 Z" fill="#e6c473"/></svg>' },
    { id: 'n_bolt', svg: '<svg viewBox="0 0 40 40"><polygon points="22,7 11,22 20,22 18,33 29,18 20,18" fill="#ffe066"/></svg>' },
    { id: 'n_heart', svg: '<svg viewBox="0 0 40 40"><path d="M20 30 C11 24, 8 18, 12 13.5 C15 10.5, 18.5 12.5, 20 15 C21.5 12.5, 25 10.5, 28 13.5 C32 18, 29 24, 20 30 Z" fill="#f28db2"/></svg>' },
    { id: 'n_ghost', svg: '<svg viewBox="0 0 40 40"><path d="M12 28 V18 A8 8 0 0 1 28 18 V28 L24.5 25.5 L20 28 L15.5 25.5 Z" fill="#d9e2f5"/><circle cx="17.5" cy="18" r="1.5" fill="#232a3d"/><circle cx="22.5" cy="18" r="1.5" fill="#232a3d"/></svg>' },
    { id: 'n_spiral', svg: '<svg viewBox="0 0 40 40"><path d="M20 20 C20 18, 22 18, 22 20 C22 23, 17 23, 17 19 C17 14, 25 14, 25 20 C25 27, 14 27, 14 19 C14 11, 28 11, 28 21" fill="none" stroke="#c7a4f5" stroke-width="2.2" stroke-linecap="round"/></svg>' },
    { id: 'n_coin', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#ffd166" stroke="#d49e35" stroke-width="1.5"/><circle cx="20" cy="20" r="6" fill="none" stroke="#b8811d" stroke-width="1.2"/></svg>' },
    { id: 'n_bat', svg: '<svg viewBox="0 0 40 40"><path d="M7 19 Q12 13 16 18 Q20 14 24 18 Q28 13 33 19 Q28 24 24 22 Q20 26 16 22 Q12 24 7 19 Z" fill="#b99ae6"/></svg>' },
    { id: 'n_eye', svg: '<svg viewBox="0 0 40 40"><path d="M8 20 Q20 11 32 20 Q20 29 8 20 Z" fill="#e6ecf8"/><circle cx="20" cy="20" r="4.2" fill="#d89bc2"/><circle cx="20" cy="20" r="1.8" fill="#1b2030"/></svg>' },
    { id: 'n_cloud', svg: '<svg viewBox="0 0 40 40"><path d="M11 25 A5 5 0 0 1 13 15.5 A6.5 6.5 0 0 1 26 16.5 A4.5 4.5 0 0 1 28 25 Z" fill="#9fb2d9"/><path d="M19 25 L16 30 H20 L18 34" fill="none" stroke="#ffe066" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { id: 'n_candy', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="7" fill="#f59bb5"/><polygon points="10,15 14,20 10,25" fill="#f59bb5"/><polygon points="30,15 26,20 30,25" fill="#f59bb5"/></svg>' },
    { id: 'n_star', svg: '<svg viewBox="0 0 40 40"><polygon points="20,7 23.5,15.5 32.5,16.5 25.8,22.4 27.6,31.2 20,26.6 12.4,31.2 14.2,22.4 7.5,16.5 16.5,15.5" fill="#ffd97d"/></svg>' },
    { id: 'n_candle', svg: '<svg viewBox="0 0 40 40"><rect x="14" y="18" width="12" height="13" rx="2.5" fill="#e6d6c1"/><path d="M20 8 C17 12, 17 15, 20 16 C23 15, 23 12, 20 8 Z" fill="#ffcf6e"/></svg>' },
    { id: 'n_sweet', svg: '<svg viewBox="0 0 40 40"><path d="M23 30 V15 A5 5 0 0 0 13 15 V17" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/><path d="M23 30 V15 A5 5 0 0 0 13 15 V17" fill="none" stroke="#f5849b" stroke-width="4.5" stroke-dasharray="3.5 3.5" stroke-linecap="round"/></svg>' },
    { id: 'n_crown', svg: '<svg viewBox="0 0 40 40"><polygon points="9,26 11,14 17,20 20,12 23,20 29,14 31,26" fill="#ffd97d"/></svg>' },
    { id: 'n_chart', svg: '<svg viewBox="0 0 40 40"><polyline points="10,26 17,19 22,22 30,12" fill="none" stroke="#7ee0a8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { id: 'n_guitar', svg: '<svg viewBox="0 0 40 40"><line x1="22" y1="18" x2="31" y2="9" stroke="#e0a97b" stroke-width="2.6" stroke-linecap="round"/><polygon points="10,24 17,15 24,22 15,31" fill="#e06d53"/></svg>' },
    { id: 'n_shades', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="15" width="11" height="8" rx="2" fill="#0d1117" stroke="#e0a97b" stroke-width="1.2"/><rect x="22" y="15" width="11" height="8" rx="2" fill="#0d1117" stroke="#e0a97b" stroke-width="1.2"/><line x1="18" y1="17" x2="22" y2="17" stroke="#e0a97b" stroke-width="2"/></svg>' },
    { id: 'n_kiss', svg: '<svg viewBox="0 0 40 40"><path d="M10 20 Q15 15 20 18 Q25 15 30 20 Q25 26 20 24 Q15 26 10 20 Z" fill="#ff7eb8"/></svg>' },
    { id: 'n_rose', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="16" r="6.5" fill="#ff6b9d"/><line x1="20" y1="22.5" x2="20" y2="32" stroke="#7ee0a8" stroke-width="2" stroke-linecap="round"/></svg>' },
    { id: 'n_diamond_pink', svg: '<svg viewBox="0 0 40 40"><polygon points="14,11 26,11 31,18 20,30 9,18" fill="#ff9ec9"/></svg>' },
    { id: 'n_mushroom_glow', svg: '<svg viewBox="0 0 40 40"><path d="M16 22 L15 30 H25 L24 22 Z" fill="#d9e2f5"/><path d="M9 22 C9 12, 31 12, 31 22 Z" fill="#7ee0a8"/></svg>' },
    { id: 'n_firefly_imp', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="8" fill="#ffe66d"/></svg>' },
    { id: 'n_owl_imp', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="22" rx="8.5" ry="9.5" fill="#b99ae6"/><circle cx="17" cy="18" r="2.6" fill="#fff"/><circle cx="23" cy="18" r="2.6" fill="#fff"/></svg>' },
    { id: 'n_moth_imp', svg: '<svg viewBox="0 0 40 40"><ellipse cx="14" cy="18" rx="6" ry="7.5" fill="#8fd3f5"/><ellipse cx="26" cy="18" rx="6" ry="7.5" fill="#8fd3f5"/></svg>' },
    { id: 'n_sakura_imp', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="13" r="4.5" fill="#ffb7d5"/><circle cx="26.5" cy="18" r="4.5" fill="#ffb7d5"/><circle cx="24" cy="25.5" r="4.5" fill="#ffb7d5"/><circle cx="16" cy="25.5" r="4.5" fill="#ffb7d5"/><circle cx="13.5" cy="18" r="4.5" fill="#ffb7d5"/></svg>' },
    { id: 'n_tie_imp', svg: '<svg viewBox="0 0 40 40"><polygon points="17,10 23,10 24,27 20,31 16,27" fill="#ffd166"/></svg>' }
  ];

  const ALL_DAY_STICKERS = [
    ...BASE_DAY_CATEGORIES.flatMap((c) => c.stickers),
    ...NEW_YEAR_DAY_CATEGORY.stickers,
    ...BRUTAL_DAY_CATEGORY.stickers,
    ...LAWN_DAY_CATEGORY.stickers,
    ...GIRLS_DAY_CATEGORY.stickers
  ];
  const DAY_STICKER_MAP = new Map(ALL_DAY_STICKERS.map((s) => [s.id, s.svg]));
  const NIGHT_STICKER_MAP = new Map(NIGHT_STICKERS.map((s) => [s.id, s.svg]));

  return {
    BASE_DAY_CATEGORIES,
    NEW_YEAR_DAY_CATEGORY,
    BRUTAL_DAY_CATEGORY,
    LAWN_DAY_CATEGORY,
    GIRLS_DAY_CATEGORY,
    ALL_DAY_STICKERS,
    NIGHT_STICKERS,
    DAY_STICKER_MAP,
    NIGHT_STICKER_MAP
  };
})();