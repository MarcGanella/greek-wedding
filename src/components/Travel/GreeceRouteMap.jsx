import { useId } from 'react'
import TransportIcon from './TransportIcon.jsx'
import './GreeceRouteMap.css'

const routeOptions = ['economy', 'recommended', 'adventure']
const transportModes = ['plane', 'bus', 'car', 'ferry']

function MapTransport({ type, x, y }) {
  return (
    <g className={`greece-map__transport greece-map__transport--${type}`} transform={`translate(${x} ${y})`}>
      <circle r="16" />
      <g transform="translate(-12 -12)"><TransportIcon type={type} /></g>
    </g>
  )
}

export default function GreeceRouteMap({ text, note, route, onRouteChange }) {
  const id = useId()
  const isAdventure = route === 'adventure'
  const groundTransport = route === 'economy' ? 'bus' : 'car'

  return (
    <section className="greece-map" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{text.title}</h2>
      <div className="greece-map__controls" role="group" aria-label={text.chooseRoute}>
        {routeOptions.map(option => (
          <button key={option} type="button" aria-pressed={route === option} aria-controls={`travel-${option}`} onClick={() => onRouteChange(option)}>
            {text[option]}
          </button>
        ))}
      </div>
      <figure className="greece-map__figure">
        <svg className="greece-map__drawing" viewBox="0 0 360 450" role="img" aria-labelledby={`${id}-title ${id}-description`}>
          <title id={`${id}-title`}>{text.title} · {text[route]}</title>
          <desc id={`${id}-description`}>{text.descriptions[route]}</desc>
          <defs>
            {transportModes.map(mode => (
              <marker key={mode} id={`${id}-${mode}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path className={`greece-map__arrow greece-map__arrow--${mode}`} d="M0 1L9 5 0 9Z" />
              </marker>
            ))}
          </defs>
          <g className="greece-map__land" aria-hidden="true">
            {/* Simplified coast: mainland, Peloponnese, Euboea and Ionian islands. */}
            <path d="M151 150L166 135 181 138 196 121 219 125 238 115 260 120 279 112 301 116 321 108 344 112 350 134 334 145 315 142 304 154 294 148 297 164 288 159 279 148 282 168 273 163 263 147 248 145 236 158 236 176 248 193 241 211 250 225 269 236 278 250 291 258 304 279 318 288 312 297 297 287 283 280 271 286 269 297 258 296 245 286 224 285 205 291 185 289 174 298 160 289 166 278 153 275 157 263 144 261 147 250 135 241 142 230 130 218 138 205 132 193 143 179 143 164Z" />
            <path d="M269 297L274 309 287 322 284 336 296 348 288 357 277 348 270 359 273 382 284 405 275 411 257 391 253 377 243 379 241 395 249 422 239 428 224 407 220 385 208 380 201 392 205 410 194 415 179 389 176 367 158 352 148 336 152 323 165 313 180 311 198 305 218 304 237 302 252 308Z" />
            <path d="M252 209L261 214 271 230 283 236 296 257 288 261 276 245 265 240 260 227Z" />
            <path d="M118 190L124 196 119 207 112 201Z M117 230L124 237 120 250 113 244Z M91 258L103 264 107 279 97 287 87 279 84 267Z M101 305L111 308 117 319 111 325 102 317Z" />
            <path d="M317 336l5 4-3 7-5-3z M337 356l6 3-1 8-7-2z M307 378l6 2-3 7-5-3z" />
          </g>
          <g className="greece-map__connections" aria-hidden="true">
            {isAdventure ? (
              <>
                <path className="greece-map__route greece-map__route--plane" d="M68 64Q29 92 60 139" markerEnd={`url(#${id}-plane-arrow)`} />
                <path className="greece-map__route greece-map__route--plane" d="M60 151Q27 207 94 268" markerEnd={`url(#${id}-plane-arrow)`} />
                <path className="greece-map__route greece-map__route--ferry" d="M96 277Q102 326 156 317" markerEnd={`url(#${id}-ferry-arrow)`} />
                <path className="greece-map__route greece-map__route--car" d="M164 315Q191 301 225 303" markerEnd={`url(#${id}-car-arrow)`} />
              </>
            ) : (
              <>
                <path className="greece-map__route greece-map__route--plane" d="M76 62C215 24 346 68 305 272" markerEnd={`url(#${id}-plane-arrow)`} />
                <path className={`greece-map__route greece-map__route--${groundTransport}`} d="M302 285Q284 314 269 306L241 303" markerEnd={`url(#${id}-${groundTransport}-arrow)`} />
              </>
            )}
          </g>
          <g aria-hidden="true">
            {isAdventure ? (
              <>
                <MapTransport type="plane" x={43} y={103} />
                <MapTransport type="plane" x={46} y={200} />
                <MapTransport type="ferry" x={111} y={302} />
                <MapTransport type="car" x={194} y={298} />
              </>
            ) : (
              <>
                <MapTransport type="plane" x={255} y={78} />
                <MapTransport type={groundTransport} x={285} y={321} />
              </>
            )}
          </g>
          <g className="greece-map__points" aria-hidden="true">
            <rect className="greece-map__origin" x="10" y="22" width="126" height="40" rx="20" />
            <circle cx="73" cy="62" r="4" />
            <circle cx="305" cy="279" r="5" />
            <circle cx="160" cy="317" r="5" />
            <circle cx="96" cy="273" r="5" />
            {isAdventure && <circle cx="60" cy="145" r="5" />}
            <circle className="greece-map__destination-ring" cx="233" cy="303" r="12" />
            <circle className="greece-map__destination" cx="233" cy="303" r="6" />
          </g>
          <g className="greece-map__labels" aria-hidden="true">
            <text x="73" y="48" textAnchor="middle">{text.barcelona}</text>
            <text x="302" y="258" textAnchor="middle">{text.athens}</text>
            <text className="greece-map__destination-label" x="233" y="342" textAnchor="middle">{text.aigio}</text>
            <text x="145" y="351" textAnchor="middle">{text.patras}</text>
            <text x="10" y="242">{text.ionianIslands}</text>
            {isAdventure && <text x="78" y="152">{text.rome}</text>}
            {route === 'recommended' && <text className="greece-map__time" x="299" y="368" textAnchor="middle">{text.twoHours}</text>}
            {isAdventure && <text className="greece-map__time" x="193" y="271" textAnchor="middle">{text.thirtyMinutes}</text>}
          </g>
        </svg>
        <ul className="greece-map__legend">
          {(isAdventure ? ['plane', 'ferry', 'car'] : ['plane', groundTransport]).map(mode => (
            <li key={mode} className={`greece-map__legend-item greece-map__legend-item--${mode}`}>
              <span className="greece-map__legend-line" aria-hidden="true" />
              <TransportIcon type={mode} />
              <span>{text.legend[mode]}</span>
            </li>
          ))}
        </ul>
        <figcaption className="greece-map__caption">
          <p>{text.schematic}</p>
          {isAdventure && <p>{note}</p>}
        </figcaption>
      </figure>
    </section>
  )
}
