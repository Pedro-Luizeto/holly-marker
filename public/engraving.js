export function engraving() {
  let rays = '', contours = '', lines = '', edges = '';
  for (let i = 0; i < 62; i++) {
    const a = (i * 3.1 + 180) * Math.PI / 180;
    const x = 260 + Math.cos(a) * 95, y = 169 + Math.sin(a) * 95;
    rays += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${(260+Math.cos(a)*220).toFixed(1)} ${(169+Math.sin(a)*220).toFixed(1)}"/>`;
  }
  for (let i = 0; i < 17; i++) {
    const y = 255 + i * 5;
    contours += `<path d="M-20 ${y} Q85 ${y-44} 170 ${y+4} T360 ${y+9} T520 ${y-16}"/>`;
  }
  for (let i = 1; i < 23; i++) {
    const t = i / 24;
    const lx = 82 + 14*t, ly = 153 + 105*t;
    const cx = 249, cy = 171 + 117*t;
    const rx = 414 + 10*t, ry = 110 + 107*t;
    lines += `<path d="M${lx} ${ly} Q164 ${ly-18} ${cx-5} ${cy-2} M${cx+8} ${cy-2} Q336 ${ry-7} ${rx} ${ry}"/>`;
  }
  for (let i=0;i<7;i++) {
    const d=i*2.3;
    edges += `<path d="M64 ${267+d} Q154 ${243+d} 249 ${304+d} Q335 ${233+d} 438 ${228+d}"/>`;
  }
  return `<svg class="engraving" viewBox="0 0 500 360" role="img" aria-label="Ilustração em traços de um livro aberto sob raios de luz">
    <defs><clipPath id="artclip"><rect width="500" height="360" rx="4"/></clipPath>
    <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="#69472d" stroke-width=".65" opacity=".5"/></pattern></defs>
    <g clip-path="url(#artclip)">
      <g stroke="#805a37" stroke-width=".8" opacity=".42" fill="none">${rays}</g>
      <g stroke="#805a37" stroke-width=".8" opacity=".32" fill="none">${contours}</g>
      <circle cx="260" cy="169" r="78" fill="none" stroke="#805a37" opacity=".45"/>
      <g transform="rotate(-8 250 210)" stroke="#65462f" stroke-linejoin="round">
        <path d="M54 272 Q152 242 248 313 Q343 242 445 235 L435 218 Q338 212 250 276 Q156 224 65 250Z" fill="#926947" stroke-width="2.5"/>
        <path d="M64 265 Q156 236 249 304 Q337 231 438 228 L427 211 Q340 215 250 278 Q158 227 72 248Z" fill="#d9b890" stroke-width="1.8"/>
        <g fill="none" stroke-width=".9">${edges}</g>
        <path d="M72 247 L78 143 Q157 116 250 164 L249 294 Q155 235 72 247Z" fill="#e3c39b" stroke-width="2"/>
        <path d="M250 164 Q322 99 410 99 L430 212 Q338 215 249 294Z" fill="#e5c69e" stroke-width="2"/>
        <path d="M78 143 Q157 116 250 164 L249 294 Q155 235 72 247Z M250 164 Q322 99 410 99 L430 212 Q338 215 249 294Z" fill="url(#hatch)" opacity=".32" stroke="none"/>
        <g fill="none" stroke-width=".85" opacity=".7">${lines}</g>
        <path d="M250 164 Q246 221 249 294 M74 249 Q155 231 249 296 Q335 220 430 214" fill="none" stroke-width="2"/>
        <path d="M247 294 Q238 313 229 327 L242 322 L248 330 Q255 308 254 292" fill="#795338" stroke-width="1.2"/>
      </g>
    </g></svg>`;
}
