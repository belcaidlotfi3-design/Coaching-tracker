*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #F7F6F2;
  --surface: #FFFFFF;
  --surface2: #F0EEE8;
  --border: #E2DDD6;
  --border2: #CCC8BF;
  --text: #1A1916;
  --text2: #6B6760;
  --text3: #9E9B96;
  --accent: #1A1916;
  --accent-fg: #F7F6F2;
  --green-bg: #EAF3DE; --green-text: #3B6D11;
  --amber-bg: #FAEEDA; --amber-text: #854F0B;
  --blue-bg: #E6F1FB; --blue-text: #185FA5;
  --red-bg: #FCEBEB; --red-text: #A32D2D;
  --radius: 10px;
  --radius-lg: 14px;
}

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
  font-size: 14px;
  line-height: 1.5;
  min-height: 100vh;
}

button { font-family: inherit; cursor: pointer; }
input, select, textarea { font-family: inherit; }

/* Scrollbar */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }
