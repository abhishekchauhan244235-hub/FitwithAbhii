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

function MuscleMap({ gender = "male", side = "front", selectedMuscle = "Chest", onSelect, lineArt = false, showStatus = true }) {
  const [hoveredMuscle, setHoveredMuscle] = useState(null);
  const filterId = `muscle-map-glow-${useId().replace(/:/g, "")}`;
  const activeLabel = hoveredMuscle || selectedMuscle;
  const imageSource = `/images/muscle-map-${gender}-${side}.png`;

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
          <filter id={filterId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <image
          href={imageSource}
          x="0"
          y="0"
          width="520"
          height="690"
          preserveAspectRatio="none"
          aria-hidden="true"
        />

        <g transform={gender === "female" ? "translate(260 0) scale(0.92 1) translate(-260 0)" : undefined}>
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
                onKeyDown={(event) => handleRegionKeyDown(event, region.id, onSelect)}
                className="cursor-pointer outline-none transition-all duration-150"
                filter={isSelected ? `url(#${filterId})` : undefined}
              >
                {paths.map((path, index) => (
                  <path
                    key={`${region.id}-${index}`}
                    d={path}
                    fill={
                      isSelected
                        ? "rgba(16, 185, 129, 0.32)"
                        : isHovered
                        ? "rgba(16, 185, 129, 0.2)"
                        : "rgba(148, 163, 184, 0.015)"
                    }
                    stroke={isSelected || isHovered ? "#34D399" : "rgba(148, 163, 184, 0.12)"}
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
