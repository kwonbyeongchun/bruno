module.exports = function aboutBruno({ version }) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, minimum-scale=1.0, initial-scale=1, user-scalable=yes">
        <title>About RestBee</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                text-align: center;
                margin: 0;
                padding: 10px;
                background-color: #f4f4f4;
                color: #333;
            }
            .logo {
                margin-top: 0px;
            }
            .title {
                font-size: 24px;
                margin-top: 5px;
                font-weight: bold;
                color: #222;
            }
            .description {
                font-size: 12px;
                color: #222;
                margin-top: 5px;
            }
            .buttons {
                margin-top: 5px;
            }
            .footer {
                margin-top: 5px;
                padding: 5px;
                font-size: 11px;
                color: #555;
            }
            .link {
                display: inline-block;
                margin-top: 10px;
                padding: 10px 15px;
                background-color: #F4AA41;
                color: white;
                text-decoration: none;
                border-radius: 5px;
                cursor: pointer;
                transition: background 0.3s;
            }
            .link:hover {
                background-color: #F4AA41;
            }
        </style>
    </head>
    <body>
      <div class="logo">
      </div>
        <svg width="100" viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg">
          <path d="M36 6 62 21v30L36 66 10 51V21Z" fill="#FFC22E" stroke="#FFC22E" stroke-width="8" stroke-linejoin="round"/>
          <ellipse cx="22" cy="34" rx="7" ry="13" transform="rotate(-50 22 34)" fill="#FFFFFF"/>
          <ellipse cx="50" cy="34" rx="7" ry="13" transform="rotate(50 50 34)" fill="#FFFFFF"/>
          <path d="M33 18 28 11M39 18 44 11" fill="none" stroke="#2B2118" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="36" cy="23" r="8" fill="#2B2118"/>
          <ellipse cx="36" cy="44" rx="12" ry="16" fill="#2B2118"/>
          <path d="M24 41H48M25 50H47" fill="none" stroke="#FFC22E" stroke-width="4"/>
          <circle cx="33" cy="22" r="1.6" fill="#FFFFFF"/>
          <circle cx="39" cy="22" r="1.6" fill="#FFFFFF"/>
        </svg>
      <h2 class="title">RestBee ${version}</h2>
      <footer class="footer">
          Unofficial fork of Bruno, not affiliated with Bruno Software Inc.<br>
          Based on Bruno, © 2022 Anoop M D, Anusree P S and Contributors (MIT License)
      </footer>
    </body>
    </html>
  `;
};
