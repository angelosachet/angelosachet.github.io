/* ============================================================
   Portfolio · Angelo Sachet
   Constellation 3D · cursor · i18n · theme · counters
   ============================================================ */

/* -------------------- icons (real brand SVGs, simplified to monochrome) -------------------- */
/* Use simple-icons-style paths so logos are recognizable. fill=currentColor for theme. */
const ICON = {
  node: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.998 24a3.16 3.16 0 0 1-1.578-.42L8.74 22.595c-.252-.14-.123-.19-.044-.218.337-.117.405-.144.764-.348.038-.022.087-.013.126.01l1.29.766a.165.165 0 0 0 .156 0l5.034-2.905a.158.158 0 0 0 .077-.137V14.05a.16.16 0 0 0-.078-.139l-5.032-2.903a.158.158 0 0 0-.156 0L5.844 13.91a.16.16 0 0 0-.08.139v5.811c0 .054.03.105.08.135l1.379.797c.748.374 1.206-.066 1.206-.51v-5.74c0-.08.065-.144.144-.144h.638a.144.144 0 0 1 .144.145v5.738c0 1-.544 1.572-1.49 1.572-.292 0-.521 0-1.163-.316l-1.32-.76a1.59 1.59 0 0 1-.79-1.371V14.05c0-.565.301-1.088.79-1.37l5.04-2.91a1.65 1.65 0 0 1 1.58 0l5.04 2.91a1.59 1.59 0 0 1 .79 1.37v5.812c0 .565-.302 1.087-.79 1.37l-5.04 2.909c-.252.115-.518.215-.79.215zm1.555-7.997c-2.205 0-2.667-1.012-2.667-1.86 0-.085.066-.151.144-.151h.65a.146.146 0 0 1 .144.123c.098.66.39.994 1.728.994 1.066 0 1.52-.241 1.52-.806 0-.326-.13-.567-1.785-.73-1.385-.137-2.24-.443-2.24-1.55 0-1.02.86-1.628 2.302-1.628 1.62 0 2.422.563 2.523 1.77a.144.144 0 0 1-.144.157h-.654a.146.146 0 0 1-.14-.113c-.158-.696-.539-.918-1.586-.918-1.174 0-1.31.41-1.31.715 0 .371.16.479 1.733.687 1.555.205 2.291.498 2.291 1.59 0 1.103-.92 1.736-2.526 1.736z"/></svg>`,
  express: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 18.588a1.529 1.529 0 0 1-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 0 1-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 0 1 1.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 0 1 1.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 0 0 0 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 0 0 2.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 0 1-2.589 3.957 6.272 6.272 0 0 1-7.306-.933 6.575 6.575 0 0 1-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 0 1 0 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z"/></svg>`,
  react: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.448 16.24c-.292-.302-.582-.635-.866-.99a25.59 25.59 0 0 1-2.582-.001 16.402 16.402 0 0 1-2.464-3.245c.394-.768.829-1.532 1.31-2.275a17.49 17.49 0 0 1 1.253-1.7c.288-.359.585-.692.879-.998-2.275-2.183-4.412-3.235-5.514-2.598-1.06.612-1.394 2.792-.945 5.66-2.797.81-4.519 2.15-4.519 3.405 0 1.221 1.642 2.523 4.31 3.331-.45 2.802-.137 4.972.916 5.583.297.172.633.252.978.253 1.13-.001 2.585-.78 4.082-2.218.296-.286.589-.602.88-.939a17.07 17.07 0 0 1-.879-1z"/><circle cx="12" cy="12" r="2"/><path d="M19.95 8.7c.45-2.867.116-5.047-.943-5.66-1.103-.637-3.24.415-5.515 2.598a25.21 25.21 0 0 1 .879 1c.418-.479.847-.93 1.286-1.354 1.504-1.434 2.957-2.213 4.085-2.213.347 0 .68.08.98.252 1.052.612 1.367 2.78.915 5.583-.158-.04-.317-.08-.476-.114l-.412-.092zm0 6.6c.158-.04.317-.08.476-.114.448 2.802.137 4.972-.916 5.583a1.945 1.945 0 0 1-.978.253c-1.13 0-2.585-.78-4.082-2.218a25.567 25.567 0 0 1-.88-.94c.295-.301.585-.633.866-.989a25.586 25.586 0 0 0 2.582 0c.81-1.04 1.633-2.13 2.464-3.246-.395-.768-.83-1.532-1.31-2.275-.483-.737-.883-1.305-1.253-1.699-.4.31-.74.638-1.014.973-2.247-2.187-4.4-3.187-5.488-2.595-1.06.613-1.394 2.793-.945 5.66 2.798.81 4.52 2.15 4.52 3.405 0 1.221-1.642 2.523-4.31 3.331-.45 2.802-.137 4.972.916 5.583.297.172.633.252.978.253 1.13-.001 2.585-.78 4.082-2.218a25.567 25.567 0 0 1-.88-.94 16.397 16.397 0 0 0 2.583 0c.41-.512.812-1.045 1.205-1.6.394-.555.766-1.124 1.116-1.701-.394-.768-.83-1.532-1.31-2.275-.483-.737-.883-1.305-1.253-1.699z" fill="none" stroke="currentColor" stroke-width="0.4"/><ellipse cx="12" cy="12" rx="10.5" ry="4" fill="none" stroke="currentColor" stroke-width="0.7"/><ellipse cx="12" cy="12" rx="10.5" ry="4" fill="none" stroke="currentColor" stroke-width="0.7" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10.5" ry="4" fill="none" stroke="currentColor" stroke-width="0.7" transform="rotate(120 12 12)"/></svg>`,
  vue: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 1.61h-9.94L12 5.16 9.94 1.61H0l12 20.78ZM12 14.08L5.16 2.23h4.43L12 6.41l2.41-4.18h4.43Z"/></svg>`,
  angular: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="m9.93 12.645h4.134L11.996 7.74m0-5.458L.686 6.32l1.722 14.94 9.588 5.32 9.588-5.32L23.31 6.32 11.996 2.282M11.996 4.6l8.522 19.05h-3.183l-1.71-4.27H8.39l-1.71 4.27H3.49Z"/></svg>`,
  ionic: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.922 7.027l-.103-.23-.169.188a3.247 3.247 0 0 1-1.4.93l-.155.052.057.151a8.93 8.93 0 0 1 .563 3.118c0 4.957-4.033 8.99-8.99 8.99-4.956 0-8.989-4.033-8.989-8.99 0-4.956 4.033-8.989 8.99-8.989 1.402 0 2.75.314 3.997.93l.15.075.057-.155a3.262 3.262 0 0 1 .983-1.371l.197-.165-.225-.117A11.092 11.092 0 0 0 12.725.625C6.46.625 1.36 5.725 1.36 11.99c0 6.266 5.1 11.366 11.365 11.366 6.266 0 11.366-5.1 11.366-11.366 0-1.74-.394-3.43-1.169-5.013z"/><circle cx="12.725" cy="12" r="4.61"/><circle cx="20.55" cy="3.46" r="2.46"/></svg>`,
  postgres: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.56 14.723a.527.527 0 0 0-.057-.12c-.139-.262-.477-.341-1.007-.231-1.654.34-2.294.13-2.526-.02 1.342-2.048 2.445-4.522 3.041-6.83.282-1.092.438-2.106.451-2.937.014-.914-.139-1.587-.456-2-1.275-1.658-3.146-2.547-5.413-2.575C16 .005 14.628.293 14.018.55c-1.13-.197-2.318-.305-3.428-.288-2.07.034-3.916.475-5.494 1.317A6.946 6.946 0 0 0 2.21 4.064C1.398 5.482.93 7.13.78 9.05c-.235 3.011.18 6.275 1.193 9.475C2.25 19.95 3.21 21.74 4.45 22.96c.625.616 1.27.954 1.907 1.0.53.039 1.052-.111 1.518-.422.55.487 1.247.726 2.073.71 1.124-.022 2.085-.378 2.866-1.06.114.42.276.823.483 1.205.262.481.578.847.94 1.087.553.366 1.187.444 1.83.226.63-.214 1.144-.6 1.485-1.119.214-.327.328-.717.342-1.187.55.057 1.115.022 1.668-.107.755-.176 1.483-.474 2.158-.886a4.05 4.05 0 0 0 1.65-1.834c.345-.755.421-1.578.222-2.378l-.014-.052z"/></svg>`,
  redis: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 1.36L1.4 5.5l9.1 4.13 9.1-4.13zM1.4 7.36v3.27l9.1 4.14 9.1-4.14V7.36l-9.1 4.13zM1.4 12.5v3.27l9.1 4.13 9.1-4.13V12.5l-9.1 4.13z"/></svg>`,
  sqlite: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 0c-1.04 0-2.04.32-2.85.92l.05.06c-1.95.99-3.93 4.12-5.16 8.05-.74 2.36-1.16 4.66-1.27 6.55l.16.19c.65-3.4 2.16-6.34 4-7.8.05-.03.1-.07.15-.1l.7.92c-2.13 2.58-3.62 6.74-3.86 11.36 0 .47 0 .85.04 1.18a72 72 0 0 1 4.55-9.09c1.97-3.05 3.4-4.6 4.32-4.92l.07-.04c.49-.16.95-.24 1.4-.24V0z"/><path d="M2.85 0C1.27 0 0 1.27 0 2.85v18.3C0 22.73 1.27 24 2.85 24h12.45c-.16-.55-.13-1.16.13-1.74-.36-.27-.64-.61-.78-.94l-.16-.19c-.7-3.36-1.06-7.04-1.06-11.13 0-3.85.6-7.06 1.74-9.95L13 0H2.85z" fill="none" stroke="currentColor" stroke-width="0.5"/></svg>`,
  supabase: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.95 24h-.39A1.93 1.93 0 0 1 10 22.06V13.5H2.78A1.78 1.78 0 0 1 1.4 10.6L11.4.85A1.78 1.78 0 0 1 14.42 2.1V10.5h7.21a1.78 1.78 0 0 1 1.39 2.9l-10 9.75a1.93 1.93 0 0 1-1.07.85z"/></svg>`,
  docker: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 0 0-.75.748 11.376 11.376 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137a16.097 16.097 0 0 0 2.913-.265 12.069 12.069 0 0 0 3.8-1.389c.97-.567 1.84-1.23 2.59-1.978 1.252-1.249 1.999-2.643 2.554-3.882h.222c1.371 0 2.215-.549 2.68-1.009.31-.293.55-.65.707-1.046l.098-.288z"/></svg>`,
  nginx: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .79L1.61 6.79v10.42L12 23.21l10.39-6.0V6.79zM17.41 16.84a.94.94 0 0 1-.67.27.96.96 0 0 1-.65-.25L9 9.74v6.41a.94.94 0 0 1-.94.94h-.13a.94.94 0 0 1-.94-.94V8.5a1.4 1.4 0 0 1 .41-.99 1.4 1.4 0 0 1 .98-.41h.07a1.4 1.4 0 0 1 .98.41l7.96 7.42v-6.4a.94.94 0 0 1 .94-.94h.12a.94.94 0 0 1 .94.94v7.7a1.4 1.4 0 0 1-.98 1.4z"/></svg>`,
  apache: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.04 9.6c.42-.69.85-1.39 1.32-2.05a26.66 26.66 0 0 1 4.93-5.36 12.39 12.39 0 0 1 2.91-1.81C20.66.13 21.16.01 21.66 0a1.43 1.43 0 0 1 1.04.39c-1.45.79-2.86 1.6-4.16 2.6a35.95 35.95 0 0 0-7.5 8.05c.94-.5 1.93-.85 2.89-1.27a13.8 13.8 0 0 1 2.74-.95c.78-.16 1.58-.21 2.36-.04-.93.4-1.84.86-2.79 1.21A39.6 39.6 0 0 0 8.27 14.5a35 35 0 0 0-3.41 4.59 17.46 17.46 0 0 0-2.04 4.66c-.04.13-.13.16-.25.13-.5-.13-.81-.46-1.06-.89a3.13 3.13 0 0 1-.42-2.04c.14-.93.45-1.81.84-2.66 1-2.27 2.49-4.27 4.04-6.18 1.18-1.43 2.46-2.78 3.84-4.04A20.6 20.6 0 0 0 11.04 9.6z"/></svg>`,
  php: `<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="12" rx="11.5" ry="6.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 8.5h2.7c.7 0 1.2.2 1.4.6.3.4.3.9.1 1.5l-.4 1.5c-.1.4-.2.6-.4.8-.2.2-.4.4-.6.5-.3.1-.5.2-.7.2H5.8L5.4 15h-1.4l1.5-6.5zm.9 1.2-.5 2.2h.9c.3 0 .6 0 .8-.1.2-.1.3-.3.4-.6l.1-.7c.1-.3 0-.5-.1-.6s-.4-.2-.7-.2h-.9zM10.7 8.5h1.4l-.4 1.6h1.2c.7 0 1.1.1 1.3.4.2.2.3.6.1 1.2l-.7 3.3h-1.4l.7-3.1c.1-.3.1-.5 0-.6s-.3-.2-.6-.2h-1.1l-.9 3.9h-1.4l1.8-6.5zM15.7 8.5h2.7c.7 0 1.2.2 1.4.6.3.4.3.9.1 1.5l-.4 1.5c-.1.4-.2.6-.4.8-.2.2-.4.4-.6.5-.3.1-.5.2-.7.2H16L15.6 15h-1.4l1.5-6.5zm.9 1.2-.5 2.2h.9c.3 0 .6 0 .8-.1.2-.1.3-.3.4-.6l.1-.7c.1-.3 0-.5-.1-.6s-.4-.2-.7-.2h-.9z"/></svg>`,
  kotlin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 24H0V0h24L12 12z"/></svg>`,
  js: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.405-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/></svg>`,
  lua: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="11"/><circle cx="17" cy="7" r="2.5" fill="var(--bg-2)"/></svg>`,
  c: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.5.5L1.42 6.32v11.36L11.5 23.5l10.08-5.82V6.32zm0 4.5a7 7 0 0 1 6.06 3.5l-3.03 1.75a3.5 3.5 0 1 0 0 3.5l3.03 1.75A7 7 0 1 1 11.5 5z"/></svg>`,
  cpp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.5.5L1.42 6.32v11.36L11.5 23.5l10.08-5.82V6.32zm0 4.5a7 7 0 0 1 6.06 3.5l-3.03 1.75a3.5 3.5 0 1 0 0 3.5l3.03 1.75A7 7 0 1 1 11.5 5z"/><path d="M19 10.5h1v1h1v-1h1v-1h-1v-1h-1v1h-1zM22.5 10.5h1v1h1v-1h1v-1h-1v-1h-1v1h-1z" transform="translate(-3.5)"/></svg>`,
  postman: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.94 8.41a12 12 0 1 0-6.35 15.13 12 12 0 0 0 6.35-15.13zm-9.36 6.4l1.21-1.21 1.74 1.74a.16.16 0 0 1 0 .23l-.99.99a1.05 1.05 0 0 1-1.5 0l-.46-.46a1.05 1.05 0 0 1 0-1.29zm5.42-5.42a1.05 1.05 0 0 1 0 1.49l-3.85 3.85-1.74-1.74 3.85-3.85a1.05 1.05 0 0 1 1.49 0l.25.25z"/></svg>`,
  git: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.546 10.93L13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.84 1.84 0 0 1 2.327 2.346l2.658 2.66a1.838 1.838 0 1 1-1.103 1.039l-2.479-2.479v6.523a1.838 1.838 0 1 1-1.508-.045V8.84a1.838 1.838 0 0 1-.999-2.412l-2.66-2.66L.452 10.879a1.55 1.55 0 0 0 0 2.188l10.48 10.48a1.55 1.55 0 0 0 2.188 0l10.43-10.43a1.55 1.55 0 0 0 0-2.187"/></svg>`,
  jest: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.25 9.91c0-1.39-.98-2.55-2.27-2.81L17.32.49h-10.6L4.06 7.1A2.86 2.86 0 0 0 1.76 9.9c0 1.21.74 2.25 1.79 2.69-.83 2.97-1.21 5.59-1.07 7.85.18 2.99 1.21 5.39 2.93 6.79 1.5 1.22 3.42 1.55 5.27 1.05a3.49 3.49 0 0 1 3.45.99c.69.69 1.61 1.13 2.6 1.22.99.09 1.98-.18 2.79-.78.96-.71 1.59-1.83 1.66-3.05.05-.84-.16-1.67-.59-2.39 1.42-.93 2.42-2.55 2.42-4.4 0-1.41-.55-2.7-1.45-3.66.4-1.27.85-2.74 1.21-4.31.92-.4 1.55-1.31 1.55-2.36zm-7.42-7.7l1.81 4.32H7.36l1.81-4.32h5.66z"/></svg>`,
  puppeteer: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="14" r="7"/><circle cx="9" cy="13" r="1.3" fill="var(--bg-2)"/><circle cx="15" cy="13" r="1.3" fill="var(--bg-2)"/><path d="M12 7V2M9 3l3 4M15 3l-3 4M5 14h-3M22 14h-3M19 8l-2.5 2M5 8l2.5 2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  ubuntu: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 1 0 23.5 12 11.5 11.5 0 0 0 12 .5zm0 4.5a2.5 2.5 0 1 1-2.5 2.5A2.5 2.5 0 0 1 12 5zM5 9.5A2.5 2.5 0 1 1 2.5 12 2.5 2.5 0 0 1 5 9.5zm7 9.5a2.5 2.5 0 1 1 2.5-2.5A2.5 2.5 0 0 1 12 19zm0-3.5a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm7-3.5a2.5 2.5 0 1 1 2.5-2.5A2.5 2.5 0 0 1 19 12z"/></svg>`,
  arch: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C9.96 5.5 8.74 8.78 6.5 13.61c1.37 1.45 3.05 3.14 5.78 5.04-2.94-1.21-4.94-2.43-6.44-3.7-2.86 5.99-3.65 6.18-5.84 8.55h24c-2.19-2.37-2.98-2.56-5.84-8.55-1.5 1.27-3.5 2.49-6.44 3.7 2.73-1.9 4.41-3.59 5.78-5.04C15.26 8.78 14.04 5.5 12 .5z"/></svg>`,
  windows: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/></svg>`,
  openai: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.677l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.59 3.855L13.084 8.36 15.104 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v3l-2.597 1.5-2.607-1.5z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l.36.572-1 3.648 3.736-.98zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.296-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01a1.1 1.1 0 0 0-.793.371c-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
};

/* -------------------- stack data -------------------- */
const STACK = {
  backend: [
    { id: 'node',     name: 'Node.js' },
    { id: 'express',  name: 'Express.js' },
    { id: 'docker',   name: 'Docker' },
    { id: 'postgres', name: 'PostgreSQL' },
    { id: 'redis',    name: 'Redis' },
    { id: 'supabase', name: 'Supabase' },
    { id: 'nginx',    name: 'Nginx' },
    { id: 'sqlite',   name: 'SQLite' },
  ],
  front: [
    { id: 'react',    name: 'React' },
    { id: 'vue',      name: 'Vue.js' },
    { id: 'angular',  name: 'AngularJS' },
    { id: 'ionic',    name: 'Ionic' },
  ],
  lang: [
    { id: 'js',       name: 'JavaScript' },
    { id: 'php',      name: 'PHP' },
    { id: 'kotlin',   name: 'Kotlin' },
    { id: 'c',        name: 'C' },
    { id: 'cpp',      name: 'C++' },
    { id: 'lua',      name: 'Lua' },
  ],
  tools: [
    { id: 'git',      name: 'Git' },
    { id: 'postman',  name: 'Postman' },
    { id: 'jest',     name: 'Jest' },
    { id: 'puppeteer',name: 'Puppeteer' },
    { id: 'ubuntu',   name: 'Ubuntu' },
    { id: 'arch',     name: 'Arch Linux' },
  ],
};

/* -------------------- experience -------------------- */
const ROLES = [
  {
    when: 'Ago 2025 — Atual', whenEn: 'Aug 2025 — Now',
    type: 'CLT',
    role: 'Full Stack Developer', at: 'Fastalk Web',
    desc: 'Plataforma SaaS de atendimento e automação via WhatsApp construída do zero. Arquitetura, escalabilidade, observabilidade — e integrações com OpenAI, n8n e WhatsApp Business API.',
    descEn: 'Multi-tenant WhatsApp SaaS built from scratch. Owned architecture, scaling, observability — plus OpenAI, n8n and WhatsApp Business integrations.',
    stack: ['Node.js', 'Express', 'React', 'PostgreSQL', 'Supabase', 'Docker', 'CI/CD', 'OpenAI']
  },
  {
    when: 'Ago 2025 — Atual', whenEn: 'Aug 2025 — Now',
    type: 'CLT',
    role: 'Full Stack Developer', at: 'Pro Racing Simuladores',
    desc: 'Plataforma de gestão de simuladores de corrida — concepção, arquitetura e features críticas de negócio com integrações REST.',
    descEn: 'Race-simulator management platform — from concept to architecture, with REST integrations and critical business modules.',
    stack: ['PHP', 'Express.js', 'Node.js', 'PostgreSQL', 'REST']
  },
  {
    when: 'Ago 2024 — Jul 2025', whenEn: 'Aug 2024 — Jul 2025',
    type: 'Freelance',
    role: 'Full Stack Developer', at: 'Blits.br',
    desc: 'Plataforma de mobilidade urbana (ride-hailing) com foco em alta disponibilidade. APIs em tempo real, Google Maps, push, WebSockets — e otimização para concorrência alta.',
    descEn: 'Ride-hailing mobility platform with HA in mind. Real-time APIs, Google Maps, push, WebSockets — plus tuning for high concurrency.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'WebSockets', 'Google Maps', 'Docker']
  },
  {
    when: 'Nov 2021 — Ago 2025', whenEn: 'Nov 2021 — Aug 2025',
    type: 'PJ · Autônomo',
    role: 'Full Stack Developer', at: 'Colapp Networks',
    desc: 'Carteira digital com cashback integrada a APIs bancárias (Bradesco) e Open Banking. Frontend e backend, ambiente de produção desde o dia um.',
    descEn: 'Digital wallet with cashback wired into bank APIs (Bradesco) and Open Banking. Front + back, production from day one.',
    stack: ['Node.js', 'PHP', 'React', 'AngularJS', 'PostgreSQL', 'Open Banking']
  },
];

/* -------------------- i18n -------------------- */
const I18N = {
  pt: {
    hero_label: 'Engenheiro de Software · Brasil · 2026',
    hero_l1: 'Sistemas que',
    hero_l2: 'não caem,',
    hero_l3: 'APIs que escalam.',
    hero_sub: 'Backend, fullstack e infra. Construo plataformas SaaS reais — do esquema do banco ao deploy em produção, passando por integrações com IA, WhatsApp Business e Open Banking.',
    meta_focus: '<b>● Disponível</b> · para freela e CLT',
    meta_loc: '<b>Localização</b> · Brasil · UTC−3',
    cta_work: 'Ver trabalho',
    about_h2: 'Backend é onde<br/>a <em>verdade</em> mora.',
    about_aside: 'Quatro anos em produção desde o primeiro dia. Carteira digital com Open Banking, ride-hailing, mobilidade, simuladores de corrida — e agora SaaS de WhatsApp com IA.',
    about_lead: 'Eu construo o que sustenta o produto: <em>arquitetura, dados, integrações, observabilidade</em>. Quando o front pede, fecho o ciclo. Quando o servidor pede, abro o terminal.',
    fact_focus: 'Backend & Infra · <b>Node, Express, PostgreSQL, Docker</b>',
    fact_also: 'React, Vue, AngularJS, Ionic — fullstack quando o time precisa',
    fact_domains: '<b>Fintech</b>, mobilidade, SaaS, IA aplicada, automação',
    fact_mode: 'CLT · PJ · Freelance — remoto preferido',
    stack_h2: 'Ferramentas que<br/>uso <em>de verdade</em>.',
    stack_aside: 'Lista curada — só o que está em produção em algum projeto meu. Passe o cursor pelos nós ali em cima pra ver as conexões.',
    cat_backend: 'Backend & Infra',
    cat_frontend: 'Fullstack',
    cat_lang: 'Linguagens',
    cat_tools: 'Ferramentas',
    exp_h2: 'Onde estive<br/><em>construindo coisas</em>.',
    exp_aside: 'Quatro empresas, dezenas de releases, zero "deploys na sexta" sem rollback. Um resumo por papel.',
    feat_title: 'Fastalk — WhatsApp como<br/>canal <em>profissional</em>, com IA.',
    feat_p: 'SaaS multi-tenant que transforma o WhatsApp em um canal de vendas e suporte completo: filas, distribuição automática, campanhas, relatórios e um motor de IA chamado <b style="color:var(--fg)">EVA</b> que faz triagem inteligente de leads via OpenAI.',
    fb1: '<b>Multi-tenancy</b> — isolamento, billing e operação 24/7 em produção.',
    fb2: '<b>Motor EVA</b> — GPT triando leads, classificando intenção e roteando filas.',
    fb3: '<b>Integrações</b> — WhatsApp Business API, n8n, webhooks, OpenAI.',
    fb4: '<b>CI/CD</b> — GitHub Actions + Docker + VPS, deploys idempotentes.',
    feat_role: 'Papel · Arquitetura, backend, infra, full cycle',
    gh_h2: 'Em código,<br/>medido em <em>commits</em>.',
    gh_aside: 'Snapshot do perfil público — atualizado quando dá tempo entre dois deploys.',
    gh_repos: 'Repositórios', gh_commits: 'Commits / ano', gh_years: 'Anos em produção', gh_langs: 'Linguagens',
    cta_h2: 'Vamos<br/><em>construir</em> algo?',
    cta_repos: 'Repositórios',
    cta_email: 'Mandar email',
    footer_made: 'Construído à mão em HTML, CSS, JS',
  },
  en: {
    hero_label: 'Software Engineer · Brazil · 2026',
    hero_l1: 'Systems that',
    hero_l2: "don't fall,",
    hero_l3: 'APIs that scale.',
    hero_sub: 'Backend, fullstack and infra. I build real SaaS platforms — from DB schema to production deploys, with AI, WhatsApp Business and Open Banking integrations along the way.',
    meta_focus: '<b>● Available</b> · contract & full-time',
    meta_loc: '<b>Location</b> · Brazil · UTC−3',
    cta_work: 'See work',
    about_h2: 'Backend is where<br/>the <em>truth</em> lives.',
    about_aside: 'Four years in production from day one. Digital wallets with Open Banking, ride-hailing, mobility, race simulators — and now an AI-powered WhatsApp SaaS.',
    about_lead: 'I build what holds the product up: <em>architecture, data, integrations, observability</em>. When the front asks, I close the loop. When the server asks, I open the terminal.',
    fact_focus: 'Backend & Infra · <b>Node, Express, PostgreSQL, Docker</b>',
    fact_also: 'React, Vue, AngularJS, Ionic — fullstack when the team needs',
    fact_domains: '<b>Fintech</b>, mobility, SaaS, applied AI, automation',
    fact_mode: 'Full-time · Contract · Freelance — remote preferred',
    stack_h2: 'Tools I<br/><em>actually</em> use.',
    stack_aside: 'Curated list — only what is in production on some project of mine. Hover the nodes above to see the connections.',
    cat_backend: 'Backend & Infra',
    cat_frontend: 'Fullstack',
    cat_lang: 'Languages',
    cat_tools: 'Tools',
    exp_h2: 'Where I have been<br/><em>building things</em>.',
    exp_aside: 'Four companies, dozens of releases, zero "Friday deploys" without rollback. One summary per role.',
    feat_title: 'Fastalk — WhatsApp as a<br/><em>real</em> sales channel, with AI.',
    feat_p: 'Multi-tenant SaaS that turns WhatsApp into a full sales & support channel: queues, auto distribution, campaigns, reports, and an AI engine called <b style="color:var(--fg)">EVA</b> that triages leads via OpenAI.',
    fb1: '<b>Multi-tenancy</b> — isolation, billing and 24/7 operation in production.',
    fb2: '<b>EVA engine</b> — GPT triaging leads, classifying intent and routing queues.',
    fb3: '<b>Integrations</b> — WhatsApp Business API, n8n, webhooks, OpenAI.',
    fb4: '<b>CI/CD</b> — GitHub Actions + Docker + VPS, idempotent deploys.',
    feat_role: 'Role · Architecture, backend, infra, full cycle',
    gh_h2: 'In code,<br/>measured in <em>commits</em>.',
    gh_aside: 'Public profile snapshot — refreshed between two deploys when there is time.',
    cta_h2: "Let's<br/><em>build</em> something?",
    cta_repos: 'Repositories',
    cta_email: 'Send email',
    footer_made: 'Hand-built in HTML, CSS, JS',
  },
};

/* -------------------- render stack lists -------------------- */
function renderStack() {
  for (const [key, items] of Object.entries(STACK)) {
    const id = key === 'front' ? 'stack-front' : `stack-${key}`;
    const ul = document.getElementById(id);
    if (!ul) continue;
    ul.innerHTML = items.map(it => `
      <li><span class="ico">${ICON[it.id] || ''}</span><span>${it.name}</span></li>
    `).join('');
  }
}

/* -------------------- render roles -------------------- */
function renderRoles(lang = 'pt') {
  const wrap = document.getElementById('roles');
  wrap.innerHTML = ROLES.map(r => `
    <div class="role">
      <div class="when">
        <span class="dur">${lang === 'pt' ? r.when : r.whenEn}</span>
        <span class="type">${r.type}</span>
      </div>
      <div class="body">
        <h3>${r.role} <span class="at">— ${r.at}</span></h3>
        <p>${lang === 'pt' ? r.desc : r.descEn}</p>
      </div>
      <div class="stack-pills">
        ${r.stack.map(s => `<span>${s}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

/* -------------------- constellation -------------------- */
/* Calibrated angular distribution — even spacing, two rings */
const CONSTELLATION_NODES = [
  // Inner ring (8 anchor techs, evenly spaced around 360deg)
  { id: 'node',     r: 0.30, a: -90,  size: 'lg', depth: 1.00 },
  { id: 'react',    r: 0.32, a: -45,  size: 'lg', depth: 0.85 },
  { id: 'docker',   r: 0.30, a: 0,    size: 'lg', depth: 0.95 },
  { id: 'postgres', r: 0.32, a: 45,   size: 'lg', depth: 0.80 },
  { id: 'openai',   r: 0.30, a: 90,   size: 'lg', depth: 0.90 },
  { id: 'whatsapp', r: 0.32, a: 135,  size: 'lg', depth: 0.75 },
  { id: 'supabase', r: 0.30, a: 180,  size: 'lg', depth: 0.85 },
  { id: 'git',      r: 0.32, a: -135, size: 'lg', depth: 0.70 },
  // Outer ring (offset by 22.5deg, smaller)
  { id: 'express',  r: 0.46, a: -67,  size: 'sm', depth: 0.55 },
  { id: 'js',       r: 0.46, a: -22,  size: 'sm', depth: 0.65 },
  { id: 'nginx',    r: 0.46, a: 22,   size: 'sm', depth: 0.50 },
  { id: 'redis',    r: 0.46, a: 67,   size: 'sm', depth: 0.60 },
  { id: 'vue',      r: 0.46, a: 112,  size: 'sm', depth: 0.45 },
  { id: 'php',      r: 0.46, a: 157,  size: 'sm', depth: 0.55 },
  { id: 'github',   r: 0.46, a: -157, size: 'sm', depth: 0.50 },
  { id: 'kotlin',   r: 0.46, a: -112, size: 'sm', depth: 0.40 },
];

const CONNECTIONS = [
  // backend cluster
  ['node', 'express'], ['node', 'postgres'], ['node', 'docker'],
  ['express', 'redis'], ['postgres', 'supabase'], ['docker', 'nginx'],
  // ai/integrations
  ['node', 'openai'], ['openai', 'whatsapp'], ['whatsapp', 'node'],
  // front
  ['react', 'js'], ['vue', 'js'], ['react', 'node'],
  // tools
  ['git', 'github'], ['php', 'postgres'],
  // diagonals for visual richness
  ['react', 'docker'], ['supabase', 'whatsapp'], ['openai', 'react'],
];

function buildConstellation() {
  const root = document.getElementById('constellation');
  const svg = document.getElementById('constellation-svg');
  const nodes = {};

  // create nodes
  CONSTELLATION_NODES.forEach(n => {
    const el = document.createElement('div');
    el.className = `node ${n.size === 'sm' ? 'size-sm' : ''}`;
    el.dataset.id = n.id;
    const rad = (n.a * Math.PI) / 180;
    const cx = 50 + Math.cos(rad) * n.r * 100;
    const cy = 50 + Math.sin(rad) * n.r * 100;
    el.style.left = cx + '%';
    el.style.top = cy + '%';
    el.dataset.cx = cx;
    el.dataset.cy = cy;
    el.dataset.depth = n.depth || 0.7;
    el.dataset.phase = (Math.random() * Math.PI * 2).toFixed(3);
    el.innerHTML = `
      <span class="label-tag mono">${n.id}</span>
      <span class="node-glow"></span>
      <span class="node-inner">${ICON[n.id] || ''}</span>
    `;
    root.appendChild(el);
    nodes[n.id] = el;
  });

  // draw connection lines
  CONNECTIONS.forEach(([a, b]) => {
    const A = nodes[a], B = nodes[b];
    if (!A || !B) return;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', A.dataset.cx);
    line.setAttribute('y1', A.dataset.cy);
    line.setAttribute('x2', B.dataset.cx);
    line.setAttribute('y2', B.dataset.cy);
    line.dataset.a = a;
    line.dataset.b = b;
    svg.appendChild(line);
  });

  // hover lit
  Object.entries(nodes).forEach(([id, el]) => {
    el.addEventListener('mouseenter', () => {
      svg.querySelectorAll('line').forEach(l => {
        if (l.dataset.a === id || l.dataset.b === id) l.classList.add('lit');
      });
    });
    el.addEventListener('mouseleave', () => {
      svg.querySelectorAll('line').forEach(l => l.classList.remove('lit'));
    });
  });

  // parallax + idle float
  const root3d = root;
  let mx = 0, my = 0, tx = 0, ty = 0;
  let t0 = performance.now();

  root3d.addEventListener('mousemove', e => {
    const rect = root3d.getBoundingClientRect();
    mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    my = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });
  root3d.addEventListener('mouseleave', () => { mx = 0; my = 0; });

  function animate() {
    const now = performance.now();
    const dt = (now - t0) / 1000;
    tx += (mx - tx) * 0.05;
    ty += (my - ty) * 0.05;
    const rotY = tx * 18;
    const rotX = -ty * 18;
    root3d.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;

    Object.values(nodes).forEach((el) => {
      const depth = parseFloat(el.dataset.depth);
      const phase = parseFloat(el.dataset.phase);
      const float = Math.sin(dt * 0.5 + phase) * 8 * depth;
      const driftX = Math.cos(dt * 0.3 + phase) * 4 * depth;
      const z = depth * 120 - 30;
      const scale = 0.85 + depth * 0.35;
      const blur = (1 - depth) * 1.6;
      el.style.transform = `translate(${driftX}px, ${float}px) translateZ(${z}px) scale(${scale}) rotateY(${-rotY}deg) rotateX(${-rotX}deg)`;
      el.style.filter = blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : '';
      el.style.opacity = 0.55 + depth * 0.45;
    });

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

/* -------------------- cursor -------------------- */
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  let mx = window.innerWidth/2, my = window.innerHeight/2;
  let rx = mx, ry = my;

  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });
  function loop() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  // magnetic hover
  document.querySelectorAll('a, button, [data-magnetic], .node').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-active'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-active'));
  });

  // magnetic translate effect
  document.querySelectorAll('[data-magnetic]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* -------------------- theme + lang toggles -------------------- */
function initToggles() {
  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  const root = document.documentElement;
  themeBtn.addEventListener('click', () => {
    const cur = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', cur);
    themeLabel.textContent = cur === 'light' ? 'LIGHT' : 'DARK';
    themeBtn.classList.toggle('active', cur === 'light');
  });

  const langBtn = document.getElementById('lang-toggle');
  let curLang = 'pt';
  function setLang(lang) {
    curLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      const v = I18N[lang][k];
      if (v) el.innerHTML = v;
    });
    document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');
    // role text
    renderRoles(lang);
    // toggle visual highlight
    langBtn.querySelectorAll('[data-lang]').forEach(s => {
      s.style.color = s.dataset.lang === lang ? 'var(--fg)' : 'var(--fg-3)';
    });
  }
  langBtn.addEventListener('click', () => setLang(curLang === 'pt' ? 'en' : 'pt'));
  setLang('pt');
}

/* -------------------- counters -------------------- */
function initCounters() {
  const els = document.querySelectorAll('.counter');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      const target = parseInt(el.dataset.target, 10);
      const dur = 1600;
      const t0 = performance.now();
      function step(t) {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('pt-BR');
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 });
  els.forEach(el => io.observe(el));
}

/* -------------------- reveal on scroll -------------------- */
function initReveal() {
  document.querySelectorAll('.role, .stack-cat, .gh-cell, .featured-card').forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* -------------------- boot -------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderStack();
  renderRoles('pt');
  buildConstellation();
  initCursor();
  initToggles();
  initCounters();
  initReveal();
});
