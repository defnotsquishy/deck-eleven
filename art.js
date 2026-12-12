// Photo credits and licence links are available from the footer.
const heroArt = () => `<svg class="collage" viewBox="0 0 660 470" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs>
 <pattern id="dot" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.3" fill="#142945"/></pattern>
 <pattern id="squares" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="white" stroke-width="1" opacity=".55" fill="none"/></pattern>
 <path id="king" d="M15 374L18 327 11 321 18 298 5 273 11 211Q14 201 27 195 Q46 165 112 181L122 176 136 176 223 147 223 101 191 101 Q193 136 154 124 Q140 106 166 78 L185 61 Q275 -5 355 35 Q373 44 372 63L330 79 325 87 Q338 85 329 111L328 152 370 174 386 181Q427 181 446 192Q490 212 487 267L475 310 Q499 312 469 350L493 380 500 449 20 449Z"/>
 <path id="marchers" d="M121 755L147 749 158 737 119 729 143 650Q147 631 170 623Q166 588 184 577L204 565 195 554 187 543 182 526 177 521 181 511 175 511 175 505Q156 489 174 464L171 467Q180 443 206 447Q220 443 226 450Q251 450 258 480 Q265 468 284 465L282 462 297 465 Q299 450 312 468Q362 471 367 524Q371 553 347 565L351 579Q364 584 367 592Q430 610 438 642L479 759 120 759Z"/>
 <clipPath id="kp"><use href="#king"/></clipPath><clipPath id="mp"><use href="#marchers"/></clipPath>
 <path id="rip" d="M21 185L87 168 103 167 126 159 154 159 173 152 198 151 218 144 274 133 282 137 323 126 333 128 376 117 403 119 446 105 459 107 512 98 520 99 565 91 573 83 604 82 594 97 599 109 596 125 601 152 593 165 593 178 599 190 597 203 606 216 597 240 600 251 587 270 589 290 582 301 590 315 587 331 604 340 611 354 603 370 573 371 554 381 519 377 474 387 465 383 423 392 379 390 356 399 324 395 309 400 280 398 259 406 252 403 214 411 205 408 173 414 155 410 142 414 112 409 91 414 84 408 59 413 56 398 66 384 59 368 64 353 58 344 60 334 54 314 60 305 49 299 54 282 37 271 44 256 36 246 41 230 30 218 35 210Z"/>
 <clipPath id="base"><path d="M0 0H660V361L603 370 573 371 554 381 519 377 474 387 465 383 423 392 379 390 356 399 324 395 309 400 280 398 259 406 252 403 214 411 205 408 173 414 155 410 142 414 112 409 91 414 84 408 59 413 0 415Z"/></clipPath>
</defs>
<g class="backdrop">
 <circle fill="#ffcf46" r="163" cx="369" cy="197"/>
 <circle cx="543" cy="225" r="96" fill="url(#dot)" opacity=".75"/>
 <path fill="#a3c4ff" d="M78 208 66 146 81 143 96 146 114 140 151 141 162 134 286 114 310 234Z"/>
 <use href="#rip" fill="#315ef2"/><use href="#rip" fill="url(#squares)" opacity=".55"/>
</g>
<g clip-path="url(#base)">
 <g class="henry"><g transform="translate(189 25) scale(.866)">
  <use href="#king" fill="white" stroke="white" stroke-width="13" stroke-linejoin="round"/>
  <image clip-path="url(#kp)" href="assets/holbein.webp" width="500" height="595" preserveAspectRatio="none"/>
 </g></g>
 <g class="women"><g transform="translate(-32 -278) scale(.925)">
  <use href="#marchers" stroke="white" fill="white" stroke-width="12" stroke-linejoin="round"/>
  <image href="assets/march.webp" width="540" height="768" preserveAspectRatio="none" clip-path="url(#mp)" style="filter:contrast(1.14) brightness(1.14)"/>
 </g></g>
</g>
<g class="doodles">
 <path d="M50 114C72 51 143 32 159 60C176 90 103 108 115 68C121 43 181 28 245 66M226 39Q239 55 250 69L217 80" fill="none" stroke="#2858eb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="m520 43 8-27m13 42 25-22m-13 42 33-4" fill="none" stroke="#15243b" stroke-width="6" stroke-linecap="round"/>
 <path d="m39 238 12 41 41 10-42 10-10 41-9-40-31-10 31-11z" fill="#ffcd3c" stroke="#172642" stroke-width="3" stroke-linejoin="round"/>
 <g transform="translate(556 359) rotate(13)"><path d="M-54 0H54M0-54V54M-38-38 38 38M-38 38 38-38" stroke="white" stroke-width="23"/><path d="M-54 0H54M0-54V54M-38-38 38 38M-38 38 38-38" stroke="#fc654c" stroke-width="15"/></g>
 <path d="m115 397 13 30 106-25-6-31z" fill="#ffdc6b" opacity=".85"/>
 <g stroke="#10213a" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="4"><path d="m359 418 90-10-72 23 119-23"/></g>
</g></svg>`;
const subjectArt = (subject, id) => {
 if(subject==='geography'||subject==='english')return extraArt(subject,id);
 const soc=subject==='sociology';
 const outline=soc?'M0 274L15 274 18 246 4 215 24 184 34 181 31 104 81 89 93 103 99 148 128 172 166 168 160 141 201 126 214 111 248 114 258 124 257 210 273 214 290 116 372 129 369 163 380 162 381 143 407 149 402 175 422 181 430 161 446 166 456 126 480 142 500 144V332H0Z':'M37 215L61 211 62 205 76 203 76 182 67 172 219 164 216 157 227 157 227 150 262 149 256 141 249 146 247 139 249 129 247 115 243 111 246 96 255 95 268 118 278 119 276 99 278 92 285 96 300 117 311 111 315 84 303 72 302 64 308 53 303 35 316 40 326 32 323 45 318 50 325 56 324 63 319 69 318 84 324 84 325 77 331 77 335 88 341 83 344 98 350 113 355 93 363 84 360 111 362 123 358 143 370 143 381 155 570 145 584 184 577 187 600 243V450H0V317H55L60 231Z';
 return `<svg class="subject-art" viewBox="0 0 310 225" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
 <defs><clipPath id="cut${id}"><path d="${outline}"/></clipPath>
 <pattern id="dots${id}" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".9" fill="currentColor"/></pattern></defs>
 <circle cx="${soc?199:204}" cy="151" r="119" fill="${soc?'#f98a72':'#5accb6'}"/>
 <circle cx="254" cy="109" r="72" fill="url(#dots${id})" opacity=".52"/>
 <g transform="${soc?'translate(22 5) scale(.72) rotate(-6 260 210)':'translate(30 42) scale(.5) rotate(-6 300 250)'}">
 <image href="assets/${soc?'selena':'gate-2019'}.webp" width="${soc?500:600}" height="${soc?332:450}" clip-path="url(#cut${id})" style="filter:grayscale(1) contrast(1.12) brightness(${soc?1.45:1.04})"/>
 </g>
 ${soc ? '<path d="M97 91 69 77M110 75 94 48M129 68 124 41" stroke="#e3533f" fill="none" stroke-width="5" stroke-linecap="round"/>' : '<path d="M100 66Q98 93 72 94Q97 96 100 118Q104 96 128 94Q105 93 100 66ZM245 33Q242 48 230 48Q243 50 245 63Q247 50 260 48Q246 48 245 33Z" fill="#007662"/>'}
 </svg>`
};

function extraArt(subject,id){
 const mountain=subject==='geography';
 const path=mountain?'M0 130L14 135 48 129 54 132 80 131 96 120 108 96 115 91 125 77 134 71 139 56 145 51 153 60 154 66 161 70 171 87 175 103 181 105 196 120 215 135 231 151 258 155 258 220H0Z':'M25 510Q50 350 141 301L165 268L158 240Q101 251 113 167Q117 122 155 111Q180 54 245 63Q304 61 339 143Q399 178 366 258L340 268L397 301L451 352V574H16Z';
 return `<svg class="subject-art" viewBox="0 0 310 225" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
 <defs><clipPath id="cut${id}"><path d="${path}"/></clipPath>
 <pattern id="dots${id}" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".9" fill="currentColor"/></pattern></defs>
 <circle cx="${mountain?208:190}" cy="151" r="119" fill="${mountain?'#80acfc':'#ffca44'}"/>
 <circle cx="${mountain?245:150}" cy="106" r="70" fill="url(#dots${id})" opacity=".47"/>
 <g transform="${mountain?'translate(24 8) scale(1.22)':'translate(66 -13) scale(.59)'}">
 <image href="assets/${mountain?'mountain':'will'}.webp" width="450" height="${mountain?299:574}" clip-path="url(#cut${id})" style="filter:grayscale(1) contrast(1.06) brightness(${mountain?1.11:1.37})"/>
 </g>
 ${mountain?'<g fill="none" stroke="#275fc1" stroke-width="4" stroke-linecap="round"><path d="M79 84Q92 82 97 97Q101 82 119 80M49 56Q63 54 70 69Q73 51 89 47M245 81Q255 79 260 89Q264 76 275 75"/></g>':'<path d="m272 25 2 23 22-1-19 12 11 19-20-12-12 18 3-24-19-3 21-6zM103 87l5 21 20 2-20 6-5 21-4-21-19-2 18-6z" fill="#e59113"/>'}
 </svg>`
}

function portrait(person){
 const henry=person==="henry";
 const shape=henry?"M15 374L18 327 11 321 18 298 5 273 11 211Q14 201 27 195 Q46 165 112 181L122 176 136 176 223 147 223 101 191 101 Q193 136 154 124 Q140 106 166 78 L185 61 Q275 -5 355 35 Q373 44 372 63L330 79 325 87 Q338 85 329 111L328 152 370 174 386 181Q427 181 446 192Q490 212 487 267L475 310 Q499 312 469 350L493 380 500 449 20 449Z":"M0 1231Q82 1103 217 951Q268 727 319 563Q325 444 359 336L335 276Q461 196 566 99Q662 144 750 149Q842 244 944 241Q1098 590 1318 1352V1686H0Z";
 return `<svg class="portrait" viewBox="0 0 600 430" aria-hidden="true">
 <defs><clipPath id="mask-${person}"><path d="${shape}"/></clipPath>
 <clipPath id="crop-${person}"><path d="M0 0H600V393L490 382 451 387 424 384 386 399 335 397 310 405 266 410 204 403 156 412 101 408 50 401 0 408Z"/></clipPath>
 <pattern id="grain-${person}" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.4" fill="#1742b2"/></pattern></defs>
 <g clip-path="url(#crop-${person})"><circle cx="310" cy="218" r="189" fill="${henry?'#ffcf40':'#98e5ce'}"/>
 <circle cx="428" cy="240" r="128" fill="url(#grain-${person})" opacity=".77"/>
 <g transform="${henry?'translate(44 6) scale(1.04)':'translate(77 -2) scale(.338)'}">
 <path d="${shape}" fill="white" stroke="white" stroke-width="${henry?16:46}" stroke-linejoin="round"/>
 <image href="assets/${henry?'holbein':'catherine'}.webp" clip-path="url(#mask-${person})" width="${henry?500:1318}" height="${henry?595:1686}" preserveAspectRatio="none"/></g></g>
 <path d="M66 145 23 121M102 108 71 58M139 84 136 41" stroke="#355eff" stroke-width="11" stroke-linecap="round"/>
 <path d="M480 47Q480 100 428 101Q479 103 481 159Q486 105 533 101Q482 100 480 47" fill="#fff" stroke="#152340" stroke-width="6" stroke-linejoin="round"/>
 <path d="M120 371 229 389 218 421 106 399Z" fill="#ffd757" opacity=".9"/></svg>`
}
