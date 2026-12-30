// Original static pixel portraits. Compact geometry keeps both panels self-contained.
const picture=(label,bg,glow,art)=>`<svg class="portrait" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" width="66" height="66" viewBox="0 0 36 36" shape-rendering="crispEdges">
<rect width="36" height="36" fill="${bg}"/><path fill="${glow}" d="M0 4h4V0H0zm32-4v4h4V0zM0 32v4h4v-4zm32 0v4h4v-4z"/>
${art}</svg>`
export const thief=picture('Masked thief','#22213b','#4a4168',`
<path fill="#39335b" d="M7 7h22v2h3v5h2v11h-3v4H6v-3H3V14h2V9h2z"/>
<path fill="#b69af9" d="M3 12h1v1H3zm28-6h1v1h-1zM7 4h2v1H7zm24 14h3v1h-3zM5 22h2v1H5z"/>
<path fill="#100e22" d="M1 36v-5h2v-3h4v-2h4v-2H9v-2H7v-4H6v-6h2V8h3V5h3V3h9v2h3v3h2v3h2v8h-2v4h-2v3h4v2h3v3h2v5z"/>
<path fill="#675092" d="M8 18v-6h2V9h2V6h3V5h7v1h3v3h2v4h-5v-2h-8v3h-3v4z"/>
<path fill="#a994ea" d="M9 13v-2h2V8h2V6h3V5h5v1h-4v2h-3v2h-2v3zm14-6h2v2h-1V8h-1z"/>
<path fill="#382d60" d="M8 14h4v-3h3V9h3V8h5v2h2v3H14v2h-2v7h2v3h-3v-3H9v-4H8z"/>
<path fill="#7c659e" d="M11 17h2v-2h2v-2h9v1h3v2h-3v-1h-9v2h-2v3h-2z"/>
<path fill="#19152a" d="M13 17h2v-2h9v1h3v5h-2v3h-2v2h-7v-2h-2z"/>
<path fill="#c6fc69" d="M14 17h3v1h3v2h-4v-1h-2zm8 1h2v-1h3v2h-2v1h-3z"/>
<path fill="#fcffce" d="M17 18h2v1h-2zm6 0h2v1h-2z"/>
<path fill="#4e436b" d="M14 22h4v-1h5v1h3v2h-2v2h-8v-1h-2z"/>
<path fill="#2b2446" d="M16 23h6v1h-3v1h-3zm6 2h2v1h-2z"/>
<path fill="#704fa0" d="M3 36v-5h2v-2h4v-2h4v3H9v3H7v3zm24-9h2v2h3v3h2v4h-5v-4h-3z"/>
<path fill="#393052" d="M7 36v-4h3v-3h16v2h2v5z"/>
<path fill="#779a48" d="M11 25h3v1h3v1h6v-1h4v3h-2v2h-4v2h-4v-2h-3v-2h-3z"/>
<path fill="#cefa70" d="M11 25h3v1h3v1h6v-1h4v1h-2v2h-7v-1h-4v-1h-3zm6 5h3v1h-3z"/>
<path fill="#a28bce" d="M4 31h2v-2h3v1H7v2H4zm24 0h2v2h-2z"/>
<path fill="#17142e" d="M9 30h3v3h2v3h-4v-3H9zm15 3h2v-3h2v4h-1v2h-4z"/>
<path fill="#fab65d" d="M10 32h3v2h-3zm14 1h3v2h-3z"/>`)
export const house=picture('Night house','#1e203a','#4e426d',`
<path fill="#4e416d" d="M0 18h36v11H0z"/><path fill="#333453" d="M0 14h36v4H0z"/>
<path fill="#ffda8b" d="M26 4h5v1h2v2h1v4h-2v2h-5v-1h-2v-2h-1V6h2zM3 9h1v1H3zm5-4h1v1H8zm10 1h1v1h-1z"/>
<path fill="#13132c" d="M4 28v-9H2v-2h3v-2h3v-2h2V8h4v2h2V8h4v2h3v2h3v2h3v2h3v2h2v2h-3v10H4z"/>
<path fill="#a77ab1" d="M3 17h3v-2h3v-2h3v-2h3V9h6v2h3v2h3v2h3v2h3v2h-4v-2h-4v-2h-3v-2h-3v-1h-2v1h-3v2h-3v2H7v2H3z"/>
<path fill="#544572" d="M7 19h4v-2h3v-2h3v-2h2v2h3v2h3v2h3v10H7z"/>
<path fill="#17162d" d="M8 20h6v6H8zm14 0h5v6h-5zm-7 2h6v8h-6zm0-6h6v4h-6z"/>
<path fill="#ffaf60" d="M9 21h4v4H9zm14 0h3v4h-3zm-7-4h4v2h-4zm3 8h1v1h-1z"/>
<path fill="#fff1ae" d="M9 21h1v3H9zm14 0h1v3h-1zm-7-4h1v2h-1z"/>
<path fill="#14142a" d="M0 26h3v-2h4v3h3v2h18v-2h2v-4h3v3h3v10H0z"/>
<path fill="#726191" d="M6 29h24v1H6zm8 2h8v1h-8zm-2 2h12v1H12z"/>
<path fill="#adcf74" d="M0 26h2v-1h3v1H3v1H0zm29 1h2v-2h3v1h-2v2h-3z"/>`)
export const bag=picture('Sold loot','#272338','#5a4465',`
<path fill="#141326" d="M6 30v-2H4v-7h2v-4h3v-3h3v-3h-2V5h5v2h5V5h6v5h-2v4h3v3h3v4h2v7h-2v3H7v-1z"/>
<path fill="#ac5f38" d="M8 29v-2H6v-6h2v-4h3v-2h5v-3h-3V7h2v2h6V7h3v3h-2v5h3v2h3v4h2v6h-2v2z"/>
<path fill="#f2ae53" d="M9 26v-7h2v-2h2v-2h9v2h3v3h1v5h-3v2H12v-1zM13 8h2v2h7v2h-8z"/>
<path fill="#ffe495" d="M10 20h2v-2h2v-2h3v1h-2v2h-2v2h-3zM4 10h5v1H4zm2-2h1v5H6zm21 4h5v1h-5zm2-2h1v5h-1z"/>
<path fill="#6b4233" d="M14 12h9v2h-9zm4 5h2v1h2v2h-5v1h5v4h-2v1h-2v-1h-2v-1h4v-1h-5v-5h3z"/>`
)
