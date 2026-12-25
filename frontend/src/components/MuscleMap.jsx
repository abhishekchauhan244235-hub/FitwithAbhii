import { useId, useState } from "react";

const MUSCLE_REGIONS = [
  {
    id: "Shoulders",
    label: "Shoulders",
    front: [
      "M191 139 Q215 122 242 138 L254 159 Q229 153 204 176 L177 180 Q175 157 191 139Z",
      "M329 139 Q305 122 278 138 L266 159 Q291 153 316 176 L343 180 Q345 157 329 139Z",
    ],
    back: [
      "M191 139 Q215 122 242 138 L254 159 Q229 153 204 176 L177 180 Q175 157 191 139Z",
      "M329 139 Q305 122 278 138 L266 159 Q291 153 316 176 L343 180 Q345 157 329 139Z",
    ],
  },
  {
    id: "Chest",
    label: "Chest",
    front: [
      "M257 151 Q231 137 204 151 Q185 164 190 190 Q207 216 256 211Z",
      "M263 151 Q289 137 316 151 Q335 164 330 190 Q313 216 264 211Z",
    ],
    back: [],
  },
  {
    id: "Biceps",
    label: "Biceps",
    front: [
      "M180 179 Q193 175 200 191 L186 243 Q179 258 165 250 Q157 241 164 221Z",
      "M340 179 Q327 175 320 191 L334 243 Q341 258 355 250 Q363 241 356 221Z",
    ],
    back: [],
  },
  {
    id: "Triceps",
    label: "Triceps",
    front: [],
    back: [
      "M180 179 Q193 175 200 191 L186 243 Q179 258 165 250 Q157 241 164 221Z",
      "M340 179 Q327 175 320 191 L334 243 Q341 258 355 250 Q363 241 356 221Z",
    ],
  },
  {
    id: "Forearms",
    label: "Forearms",
    front: [
      "M161 258 Q174 264 186 251 L164 310 L136 351 Q125 363 114 353 Q109 344 119 325 L145 277Z",
      "M359 258 Q346 264 334 251 L356 310 L384 351 Q395 363 406 353 Q411 344 401 325 L375 277Z",
    ],
    back: [
      "M161 258 Q174 264 186 251 L164 310 L136 351 Q125 363 114 353 Q109 344 119 325 L145 277Z",
      "M359 258 Q346 264 334 251 L356 310 L384 351 Q395 363 406 353 Q411 344 401 325 L375 277Z",
    ],
  },
  {
    id: "Abs",
    label: "Abs",
    front: [
      "M254 214 L266 214 L273 247 L270 280 L274 326 Q260 336 246 326 L250 280 L247 247Z",
      "M211 215 L245 218 L241 317 Q222 308 216 280Z",
      "M309 215 L275 218 L279 317 Q298 308 304 280Z",
    ],
    back: [],
  },
  {
    id: "Back",
    label: "Back",
    front: [],
    back: [
      "M222 168 Q240 160 254 174 L251 239 L240 302 L213 326 L204 279 L211 213Z",
      "M298 168 Q280 160 266 174 L269 239 L280 302 L307 326 L316 279 L309 213Z",
      "M254 163 L266 163 L282 191 L276 238 L271 280 L260 297 L249 280 L244 238 L238 191Z",
      "M245 290 L259 299 L260 340 L242 355 L228 337 L235 313Z",
      "M275 290 L261 299 L260 340 L278 355 L292 337 L285 313Z",
    ],
  },
  {
    id: "Traps",
    label: "Traps",
    front: [],
    back: [
      "M239 130 Q260 138 281 130 L301 148 L278 221 Q270 238 260 243 Q250 238 242 221 L219 148Z",
    ],
  },
  {
    id: "Glutes",
    label: "Glutes",
    front: [],
    back: [
      "M211 355 Q234 343 258 356 L257 401 Q236 411 211 393Z",
      "M309 355 Q286 343 262 356 L263 401 Q284 411 309 393Z",
    ],
  },
  {
    id: "Quadriceps",
    label: "Quadriceps",
    front: [
      "M207 372 Q230 362 256 374 L254 433 L246 494 Q232 510 210 493 Q199 469 200 423Z",
      "M313 372 Q290 362 264 374 L266 433 L274 494 Q288 510 310 493 Q321 469 320 423Z",
    ],
    back: [],
  },
  {
    id: "Hamstrings",
    label: "Hamstrings",
    front: [],
    back: [
      "M207 374 Q230 366 256 378 L252 440 L244 494 Q228 507 210 491 L202 424Z",
      "M313 374 Q290 366 264 378 L268 440 L276 494 Q292 507 310 491 L318 424Z",
    ],
  },
  {
    id: "Calves",
    label: "Calves",
    front: [
      "M209 505 Q228 515 247 505 L244 558 L231 604 L216 616 L205 597 L207 555Z",
      "M311 505 Q292 515 273 505 L276 558 L289 604 L304 616 L315 597 L313 555Z",
    ],
    back: [
      "M207 505 Q228 517 248 504 L245 555 L231 609 L214 622 L203 601 L205 558Z",
      "M313 505 Q292 517 272 504 L275 555 L289 609 L306 622 L317 601 L315 558Z",
    ],
  },
];

function handleRegionKeyDown(event, muscleId, onSelect) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    onSelect(muscleId);
  }
}

function BackLineArt({ gender, gradientId }) {
  const torsoPath =
    gender === "female"
      ? "M239 112 L239 122 Q216 124 198 137 L183 149 L192 168 L211 184 L218 244 Q220 296 207 337 L205 354 Q229 371 260 374 Q291 371 315 354 L313 337 Q300 296 302 244 L309 184 L328 168 L337 149 L322 137 Q304 124 281 122 L281 112Z"
      : "M237 112 L237 122 Q211 123 192 137 L178 150 L190 170 L210 185 L214 244 Q216 297 207 337 L208 355 Q232 370 260 373 Q288 370 312 355 L313 337 Q304 297 306 244 L310 185 L330 170 L342 150 L328 137 Q309 123 283 122 L283 112Z";

  return (
    <g fill={`url(#${gradientId}-skin)`} stroke="#58647d" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <path d="M207 389 Q195 404 191 436 L187 491 Q187 522 202 542 Q211 550 220 536 Q230 553 239 541 Q251 524 252 496 L258 411 Q236 405 207 389Z" />
      <path d="M313 389 Q325 404 329 436 L333 491 Q333 522 318 542 Q309 550 300 536 Q290 553 281 541 Q269 524 268 496 L262 411 Q284 405 313 389Z" />
      <path d="M198 530 Q216 545 238 536 L242 569 Q243 599 235 626 L230 650 Q226 661 211 660 L184 671 Q178 669 187 660 L200 646 Q203 626 197 604 L190 580Z" />
      <path d="M322 530 Q304 545 282 536 L278 569 Q277 599 285 626 L290 650 Q294 661 309 660 L336 671 Q342 669 333 660 L320 646 Q317 626 323 604 L330 580Z" />
      <path d="M202 650 Q216 657 230 650 L238 667 Q239 675 230 679 L193 676 Q182 674 184 669Z" />
      <path d="M318 650 Q304 657 290 650 L282 667 Q281 675 290 679 L327 676 Q338 674 336 669Z" />
      <path d="M183 137 Q165 130 150 146 Q138 160 134 181 L122 222 Q117 241 129 250 Q141 257 151 241 L172 199 L200 165Z" />
      <path d="M337 137 Q355 130 370 146 Q382 160 386 181 L398 222 Q403 241 391 250 Q379 257 369 241 L348 199 L320 165Z" />
      <path d="M130 245 Q115 246 106 265 L83 307 Q74 323 85 334 Q97 342 108 326 L140 282 L153 250Z" />
      <path d="M390 245 Q405 246 414 265 L437 307 Q446 323 435 334 Q423 342 412 326 L380 282 L367 250Z" />
      <path d="M85 329 Q79 337 77 350 L75 363 Q75 369 80 368 Q84 367 85 356 L88 345 L88 367 Q88 373 93 371 Q97 370 96 360 L97 351 L101 365 Q103 370 107 367 Q110 364 106 352 L102 339 L109 329Z M435 329 Q441 337 443 350 L445 363 Q445 369 440 368 Q436 367 435 356 L432 345 L432 367 Q432 373 427 371 Q423 370 424 360 L423 351 L419 365 Q417 370 413 367 Q410 364 414 352 L418 339 L411 329Z" />
      <path d={torsoPath} />
      <path d="M207 347 Q232 335 258 348 Q260 350 260 354 Q260 350 262 348 Q288 335 313 347 L312 390 Q300 410 260 413 Q220 410 208 390Z" />
      {gender === "female" ? (
        <>
          <path d="M260 9 Q286 8 299 31 Q308 49 300 75 L292 88 L282 98 L238 98 L228 88 L220 75 Q212 49 221 31 Q234 8 260 9Z" />
          <path d="M230 67 Q220 48 226 27 Q236 6 260 5 Q286 5 296 25 Q303 44 292 69 L286 83 Q284 69 287 50 Q286 32 274 25 Q259 35 238 28 Q231 41 235 60 L237 83Z" fill="#e1e5eb" />
          <path d="M231 74 Q240 80 244 92 L244 111 L234 104 L229 91Z" fill="#e0e4ea" />
          <path d="M289 74 Q280 80 276 92 L276 111 L286 104 L291 91Z" fill="#e0e4ea" />
        </>
      ) : (
        <>
          <path d="M260 8 Q284 8 294 29 Q302 48 296 68 L289 84 L278 94 L242 94 L231 84 L224 68 Q218 48 226 29 Q236 8 260 8Z" />
          <path d="M230 38 Q235 14 259 13 Q283 12 291 36 L286 42 Q275 31 260 33 Q244 30 234 42Z" fill="#66718a" />
          <path d="M225 48 Q220 55 228 66 M295 48 Q300 55 292 66" fill="none" stroke="#58647d" strokeWidth="2.2" />
          <path d="M237 82 Q260 72 283 82 L281 116 L239 116Z" />
        </>
      )}
      <path d="M238 112 Q260 126 282 112 M237 127 Q260 136 283 127 L302 148 L278 221 Q270 237 260 242 Q250 237 242 221 L218 148Z" fill="none" stroke="#66718a" />
      <path d="M218 153 Q233 165 243 181 L250 229 Q255 258 252 306 Q245 331 222 348 M302 153 Q287 165 277 181 L270 229 Q265 258 268 306 Q275 331 298 348" fill="none" stroke="#66718a" />
      <path d="M260 178 Q257 230 260 322 M251 244 Q260 249 269 244 M249 278 Q260 283 271 278 M247 315 Q260 320 273 315" fill="none" stroke="#66718a" strokeWidth="1.6" />
      <path d="M207 347 Q231 335 258 348 Q260 350 260 354 Q260 350 262 348 Q289 335 313 347 M207 389 Q226 407 258 411 M313 389 Q294 407 262 411 M260 351 L260 412" fill="none" stroke="#66718a" />
      <path d="M213 414 Q226 451 218 509 M307 414 Q294 451 302 509 M223 545 Q237 570 227 606 M297 545 Q283 570 293 606" fill="none" stroke="#66718a" strokeWidth="1.6" />
      {gender === "female" && (
        <path d="M231 23 Q260 3 289 23 M235 32 Q260 15 285 32 M232 78 Q237 83 240 88 M288 78 Q283 83 280 88" fill="none" stroke="#58647d" />
      )}
    </g>
  );
}

function MuscleMap({ gender = "male", side = "front", selectedMuscle = "Chest", onSelect, lineArt = false, showStatus = true }) {
  const [hoveredMuscle, setHoveredMuscle] = useState(null);
  const gradientId = `muscle-map-skin-${useId().replace(/:/g, "")}`;

  const torsoPath = lineArt
    ? gender === "female"
    ? "M240 88 L240 120 Q217 124 200 138 Q184 151 180 171 L193 199 Q204 211 220 231 L220 277 Q218 300 208 321 Q205 342 231 359 Q246 369 260 371 Q274 369 289 359 Q315 342 312 321 Q302 300 300 277 L300 231 Q316 211 327 199 L340 171 Q336 151 320 138 Q303 124 280 120 L280 88Z"
      : "M238 88 L238 120 Q211 122 190 137 Q174 150 170 172 L187 202 Q199 213 207 232 L210 324 Q211 347 231 359 Q245 369 260 371 Q275 369 289 359 Q309 347 310 324 L313 232 Q321 213 333 202 L350 172 Q346 150 330 137 Q309 122 282 120 L282 88Z"
    : gender === "female"
    ? "M240 88 L240 123 Q215 127 196 143 L169 166 L187 203 L209 231 L215 338 L194 378 L189 408 L197 480 Q200 504 216 517 L209 594 L195 638 L181 650 Q178 664 191 667 L230 666 Q242 663 244 650 L257 522 L260 456 L263 522 L276 650 Q278 663 290 666 L329 667 Q342 664 339 650 L325 638 L311 594 L304 517 Q320 504 323 480 L331 408 L326 378 L305 338 L311 231 L333 203 L351 166 L324 143 Q305 127 280 123 L280 88Z"
    : "M238 88 L238 123 Q209 125 187 142 L158 165 L184 205 L207 231 L210 344 L196 377 L196 480 Q200 504 216 517 L209 594 L195 638 L181 650 Q178 664 191 667 L230 666 Q242 663 244 650 L257 522 L260 456 L263 522 L276 650 Q278 663 290 666 L329 667 Q342 664 339 650 L325 638 L311 594 L304 517 Q320 504 324 480 L324 377 L310 344 L313 231 L336 205 L362 165 L333 142 Q311 125 282 123 L282 88Z";

  const activeLabel = hoveredMuscle || selectedMuscle;

  return (
    <div className={`relative flex flex-col items-center${lineArt ? " muscle-map-lineart" : ""}`}>
      {showStatus && (
        <div className="mb-3 h-7 flex items-center justify-center">
          <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded bg-canvas border border-border text-ink-secondary">
            {hoveredMuscle ? (
              <>
                Hover: <span className="text-lime">{hoveredMuscle}</span>
              </>
            ) : (
              <>
                Selected: <span className="text-lime">{activeLabel}</span>
              </>
            )}
          </span>
        </div>
      )}

      <svg
        viewBox={lineArt ? "55 0 410 690" : "0 0 520 690"}
        role="group"
        aria-label={`${gender} ${side} interactive muscle anatomy map`}
        className={`w-full ${lineArt ? "max-w-[210px]" : "max-w-[340px]"} h-auto select-none`}
      >
        <defs>
          <linearGradient id={`${gradientId}-skin`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor={lineArt ? "#e5e8ed" : "#10171e"} />
            <stop offset="24%" stopColor={lineArt ? "#f5f6f8" : "#293744"} />
            <stop offset="52%" stopColor={lineArt ? "#ffffff" : "#465562"} />
            <stop offset="78%" stopColor={lineArt ? "#f2f4f6" : "#26333e"} />
            <stop offset="100%" stopColor={lineArt ? "#e5e8ed" : "#10171e"} />
          </linearGradient>
          <linearGradient id={`${gradientId}-limb`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor={lineArt ? "#e5e8ed" : "#111820"} />
            <stop offset="45%" stopColor={lineArt ? "#f8f9fa" : "#354451"} />
            <stop offset="72%" stopColor={lineArt ? "#f0f2f5" : "#26333f"} />
            <stop offset="100%" stopColor={lineArt ? "#e5e8ed" : "#111820"} />
          </linearGradient>
          <linearGradient id={`${gradientId}-face`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor={lineArt ? "#e5e8ed" : "#151d25"} />
            <stop offset="48%" stopColor={lineArt ? "#fafbfc" : "#384754"} />
            <stop offset="100%" stopColor={lineArt ? "#e5e8ed" : "#141b23"} />
          </linearGradient>
          <linearGradient id={`${gradientId}-highlight`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor={lineArt ? "#718096" : "#9fb4c5"} stopOpacity=".02" />
            <stop offset="48%" stopColor={lineArt ? "#718096" : "#b9c9d5"} stopOpacity=".18" />
            <stop offset="100%" stopColor={lineArt ? "#718096" : "#9fb4c5"} stopOpacity=".02" />
          </linearGradient>
          <filter id={`${gradientId}-glow`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {lineArt && side === "back" ? (
          <BackLineArt gender={gender} gradientId={gradientId} />
        ) : (
          <>
        <g fill={`url(#${gradientId}-skin)`} stroke={lineArt ? "#58647d" : "#080d12"} strokeWidth="2" strokeLinejoin="round">
          <path
            d="M260 8 Q283 8 291 29 L289 58 Q286 77 272 87 L260 91 L248 87 Q234 77 231 58 L229 29 Q237 8 260 8Z"
            fill={`url(#${gradientId}-face)`}
          />
          <path d={torsoPath} />
          <path d={lineArt ? "M183 137 Q164 131 149 148 Q137 162 133 183 L122 222 Q117 241 129 250 Q141 257 151 241 L171 199 Q181 180 200 164Z" : "M183 145 Q159 145 150 169 L134 225 Q129 247 143 260 Q157 264 166 246 L195 195 L208 168Z"} fill={`url(#${gradientId}-limb)`} />
          <path d={lineArt ? "M337 137 Q356 131 371 148 Q383 162 387 183 L398 222 Q403 241 391 250 Q379 257 369 241 L349 199 Q339 180 320 164Z" : "M337 145 Q361 145 370 169 L386 225 Q391 247 377 260 Q363 264 354 246 L325 195 L312 168Z"} fill={`url(#${gradientId}-limb)`} />
          <path d={lineArt ? "M130 245 Q115 246 106 265 L83 307 Q74 323 85 334 Q97 342 108 326 L140 282 L153 250Z" : "M143 257 Q129 259 123 280 L103 333 Q97 351 110 361 Q123 366 132 347 L160 294 L168 259Z"} fill={`url(#${gradientId}-limb)`} />
          <path d={lineArt ? "M390 245 Q405 246 414 265 L437 307 Q446 323 435 334 Q423 342 412 326 L380 282 L367 250Z" : "M377 257 Q391 259 397 280 L417 333 Q423 351 410 361 Q397 366 388 347 L360 294 L352 259Z"} fill={`url(#${gradientId}-limb)`} />
          {lineArt && <path d="M85 329 Q79 337 77 350 L75 363 Q75 369 80 368 Q84 367 85 356 L88 345 L88 367 Q88 373 93 371 Q97 370 96 360 L97 351 L101 365 Q103 370 107 367 Q110 364 106 352 L102 339 L109 329Z M435 329 Q441 337 443 350 L445 363 Q445 369 440 368 Q436 367 435 356 L432 345 L432 367 Q432 373 427 371 Q423 370 424 360 L423 351 L419 365 Q417 370 413 367 Q410 364 414 352 L418 339 L411 329Z" fill={`url(#${gradientId}-limb)`} />}
          <path d={lineArt ? "M208 349 Q232 359 257 357 L254 464 Q253 491 242 509 Q232 521 218 516 Q202 510 198 488 Q193 458 195 418 Q196 378 208 349Z" : "M207 350 Q232 360 257 352 L254 477 Q250 503 233 517 Q213 514 203 491 L198 396Z"} fill={`url(#${gradientId}-limb)`} />
          <path d={lineArt ? "M312 349 Q288 359 263 357 L266 464 Q267 491 278 509 Q288 521 302 516 Q318 510 322 488 Q327 458 325 418 Q324 378 312 349Z" : "M313 350 Q288 360 263 352 L266 477 Q270 503 287 517 Q307 514 317 491 L322 396Z"} fill={`url(#${gradientId}-limb)`} />
          <path d={lineArt ? "M204 499 Q220 518 241 508 L241 553 Q237 581 229 611 L221 632 Q216 641 204 637 Q192 632 193 615 L197 568 Q198 531 204 499Z" : "M207 507 Q228 520 250 507 L246 564 L232 611 L215 631 L201 621 L204 581Z"} fill={`url(#${gradientId}-limb)`} />
          <path d={lineArt ? "M316 499 Q300 518 279 508 L279 553 Q283 581 291 611 L299 632 Q304 641 316 637 Q328 632 327 615 L323 568 Q322 531 316 499Z" : "M313 507 Q292 520 270 507 L274 564 L288 611 L305 631 L319 621 L316 581Z"} fill={`url(#${gradientId}-limb)`} />
          <path d="M202 619 L230 621 L232 648 L216 658 L181 658 Q177 647 188 640Z" fill={`url(#${gradientId}-limb)`} />
          <path d="M318 619 L290 621 L288 648 L304 658 L339 658 Q343 647 332 640Z" fill={`url(#${gradientId}-limb)`} />
        </g>

        <g fill="none" stroke={lineArt ? "#66718a" : "#0b1219"} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {side === "front" ? (
            <>
              <path d="M239 122 Q260 137 281 122 M208 150 Q229 139 255 151 Q258 164 257 211 Q228 215 198 193 Q189 171 208 150Z M312 150 Q291 139 265 151 Q262 164 263 211 Q292 215 322 193 Q331 171 312 150Z" strokeWidth="2" opacity=".54" />
              <path d="M238 156 Q230 177 238 204 M282 156 Q290 177 282 204 M260 153 L260 209 M215 217 Q235 224 250 217 M305 217 Q285 224 270 217" strokeWidth="1.3" opacity=".47" />
              <path d={lineArt ? "M238 218 Q260 211 282 218 C278 242 276 270 278 298 L280 322 Q260 337 240 322 L242 298 C244 270 242 242 238 218Z" : "M252 218 Q260 222 268 218 L270 244 Q260 250 250 244Z M250 250 Q260 255 270 250 L270 276 Q260 281 250 276Z M250 282 Q260 287 270 282 L271 308 Q260 313 249 308Z M249 314 Q260 319 271 314 L272 327 Q260 333 248 327Z"} strokeWidth={lineArt ? "1.8" : "1.2"} opacity=".52" />
              <path d={lineArt ? "M260 219 C257 246 263 277 260 326 M242 244 Q260 250 278 244 M242 270 Q260 276 278 270 M241 297 Q260 303 279 297 M241 318 Q260 324 279 318 M239 224 Q234 257 239 294 M281 224 Q286 257 281 294" : "M250 218 Q243 248 246 276 L242 309 M270 218 Q277 248 274 276 L278 309 M211 226 Q220 249 231 270 M309 226 Q300 249 289 270"} strokeWidth={lineArt ? "1.4" : "1.2"} opacity=".4" />
              <path d="M209 146 Q190 150 182 172 M311 146 Q330 150 338 172 M158 190 Q151 218 151 242 M362 190 Q369 218 369 242 M213 376 Q229 383 250 378 M307 376 Q291 383 270 378 M215 397 Q226 414 228 447 M305 397 Q294 414 292 447 M222 524 Q235 531 247 523 M298 524 Q285 531 273 523" strokeWidth="2.1" opacity=".39" />
              <path d="M257 291 Q260 294 263 291 M255 294 Q260 297 265 294" strokeWidth="1.5" opacity=".65" />
              <path d="M235 28 Q260 7 285 28 L286 42 Q272 33 259 36 Q245 33 234 43Z" fill={lineArt ? "#66718a" : "#0b1117"} stroke={lineArt ? "#66718a" : "#0b1117"} strokeWidth="1.5" />
              {gender === "female" && <path d="M235 31 Q226 39 230 74 L239 88 L242 49 M285 31 Q294 39 290 74 L281 88 L278 49" fill={lineArt ? "#d9dee6" : "#17212a"} stroke={lineArt ? "#66718a" : "#17212a"} strokeWidth="1.5" />}
              {!lineArt && <path d="M233 50 Q244 46 252 50 M268 50 Q276 46 287 50 M237 56 Q244 53 250 56 M270 56 Q276 53 283 56 M260 54 L257 69 L262 71 M251 77 Q260 81 269 77" stroke="#111a22" strokeWidth="1.8" />}
              {!lineArt && gender === "male" && <path d="M239 69 Q260 83 281 69 Q279 88 260 91 Q241 88 239 69Z" fill="#1d2933" stroke="#1d2933" strokeWidth="1.2" />}
            </>
          ) : (
            <>
              <path d="M239 122 Q260 137 281 122 M241 132 Q260 169 279 132 M210 151 Q232 163 252 181 M310 151 Q288 163 268 181 M218 168 Q232 196 240 231 M302 168 Q288 196 280 231 M240 174 Q260 194 280 174 M260 183 L260 318 M222 221 Q236 236 242 267 M298 221 Q284 236 278 267 M218 356 Q237 347 257 358 M302 356 Q283 347 263 358 M218 376 Q232 387 252 379 M302 376 Q288 387 268 379 M207 355 Q231 343 258 356 Q260 358 260 361 M313 355 Q289 343 262 356 Q260 358 260 361 M210 393 Q233 407 257 399 M310 393 Q287 407 263 399 M260 358 L260 402" strokeWidth="2" opacity=".58" />
              <path d="M210 186 Q205 225 214 269 M310 186 Q315 225 306 269 M229 390 Q245 430 234 481 M291 390 Q275 430 286 481 M218 532 Q234 551 240 580 M302 532 Q286 551 280 580 M225 405 Q235 437 229 480 M295 405 Q285 437 291 480 M254 184 Q250 223 255 269 M266 184 Q270 223 265 269" strokeWidth="2" opacity=".42" />
              <path d="M235 28 Q260 7 285 28 L286 42 Q272 33 259 36 Q245 33 234 43Z" fill={lineArt ? "#66718a" : "#0b1117"} stroke={lineArt ? "#66718a" : "#0b1117"} strokeWidth="1.5" />
              {!lineArt && <path d="M233 50 Q244 46 252 50 M268 50 Q276 46 287 50 M237 56 Q244 53 250 56 M270 56 Q276 53 283 56 M260 54 L257 69 L262 71 M251 78 Q260 82 269 78" stroke="#111a22" strokeWidth="1.8" />}
            </>
          )}
        </g>

        {!lineArt && <g fill={`url(#${gradientId}-highlight)`} aria-hidden="true">
          <path d="M216 139 Q238 126 255 143 L248 204 Q223 207 204 190 Q198 164 216 139Z" />
          <path d="M304 139 Q282 126 265 143 L272 204 Q297 207 316 190 Q322 164 304 139Z" />
          <path d="M222 383 Q235 375 246 381 L241 478 Q233 491 220 482 Q210 449 215 412Z" />
          <path d="M298 383 Q285 375 274 381 L279 478 Q287 491 300 482 Q310 449 305 412Z" />
        </g>}
          </>
        )}

        {/* Interactive Muscle Regions */}
        <g>
          {MUSCLE_REGIONS.map((region) => {
            const paths = region[side] || [];
            if (!paths.length) return null;
            const isSelected = selectedMuscle === region.id;
            const isHovered = hoveredMuscle === region.id;

            return (
              <g
                key={region.id}
                role="button"
                tabIndex={0}
                aria-label={`Select ${region.label} muscle group`}
                aria-pressed={isSelected}
                onClick={() => onSelect(region.id)}
                onMouseEnter={() => setHoveredMuscle(region.id)}
                onMouseLeave={() => setHoveredMuscle(null)}
                onFocus={() => setHoveredMuscle(region.id)}
                onBlur={() => setHoveredMuscle(null)}
                onKeyDown={(e) => handleRegionKeyDown(e, region.id, onSelect)}
                className="cursor-pointer outline-none transition-all duration-150"
                filter={isSelected ? `url(#${gradientId}-glow)` : undefined}
              >
                {paths.map((d, idx) => (
                  <path
                    key={`${region.id}-${idx}`}
                    d={d}
                    fill={
                      isSelected
                        ? lineArt
                          ? "rgba(244, 114, 182, 0.42)"
                          : "rgba(16, 185, 129, 0.28)"
                        : isHovered
                        ? lineArt
                          ? "rgba(244, 114, 182, 0.22)"
                          : "rgba(16, 185, 129, 0.14)"
                        : lineArt
                        ? "rgba(103, 113, 138, 0.04)"
                        : "rgba(148, 163, 184, 0.025)"
                    }
                    stroke={isSelected || isHovered ? (lineArt ? "#f472b6" : "#34D399") : lineArt ? "transparent" : "rgba(148, 163, 184, 0.18)"}
                    strokeWidth={isSelected ? "1.5" : "0.8"}
                    strokeLinejoin="round"
                  />
                ))}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

export default MuscleMap;
