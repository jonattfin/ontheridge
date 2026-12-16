import { ArrowIcon } from "./icons";
import { Navigation } from "./navigation";

export function Hero() {
  return (
    <section className="hero">
      <Navigation />

      <div className="hero-grid" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> The ridge guide to Romania</p>
          <h1>Follow the<br /><em>ridge.</em></h1>
          <p className="hero-lead">
            A collection of Romania&apos;s finest ridges and traverses —
            a starting point for your next mountain adventure.
          </p>
          <a className="hero-button" href="#muchii">
            Explore the routes
            <ArrowIcon />
          </a>
        </div>

        <div className="hero-art" aria-label="Mountain illustration">
          <svg viewBox="0 0 700 520" role="img">
            <rect className="sketch-surface" width="700" height="520" />
            <path
              d="M42 430 C118 418 188 424 248 402 C310 378 338 406 398 362 C458 318 482 348 536 292 C582 244 614 272 660 224"
              fill="none"
              stroke="#bdc6b5"
              strokeWidth="2"
              strokeDasharray="7 8"
            />
            <path
              className="ridge-profile"
              d="M38 438
                 C74 428 96 415 118 401
                 C132 378 143 365 154 352
                 C168 356 182 364 194 372
                 C210 348 224 322 238 300
                 C250 304 268 316 282 326
                 C298 290 314 264 330 248
                 C344 264 358 278 374 286
                 C388 246 402 202 414 178
                 C428 186 440 212 452 224
                 C468 218 482 232 494 242
                 C510 236 522 240 536 244
                 C550 242 562 246 575 248
                 C586 252 604 264 618 286
                 C634 278 650 270 668 266"
              fill="#dfe3d7"
                 stroke="none"
              strokeWidth="5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path className="ridge-segment ridge-segment-1" d="M38 438 C74 428 96 415 118 401 C132 378 143 365 154 352 C168 356 182 364 194 372 C210 348 224 322 238 300" />
            <path className="ridge-segment ridge-segment-2" d="M238 300 C250 304 268 316 282 326 C298 290 314 264 330 248" />
            <path className="ridge-segment ridge-segment-3" d="M330 248 C344 264 358 278 374 286 C388 246 402 202 414 178" />
            <path className="ridge-segment ridge-segment-4" d="M414 178 C428 186 440 212 452 224 C468 218 482 232 494 242" />
            <path className="ridge-segment ridge-segment-5" d="M494 242 C510 236 522 240 536 244 C550 242 562 246 575 248" />
            <path className="ridge-segment ridge-segment-6" d="M575 248 C586 252 604 264 618 286 C634 278 650 270 668 266" />
            <path
              d="M194 372 C214 350 226 324 238 300
                 C250 304 268 316 282 326
                 C298 290 314 264 330 248
                 C344 264 358 278 374 286"
              fill="none"
              stroke="#f1f3ec"
              strokeWidth="9"
              strokeLinecap="round"
              opacity=".72"
            />
            <path
              d="M374 286 C388 246 402 202 414 178
                 C428 186 440 212 452 224
                 C468 218 482 232 494 242
                 C510 236 522 240 536 244"
              fill="none"
              stroke="#f1f3ec"
              strokeWidth="7"
              strokeLinecap="round"
              opacity=".62"
            />
            <path
              d="M238 300 L258 358 L282 326 M330 248 L342 376 L374 286 M414 178 L398 378 L452 224 M494 242 L486 352 L536 244 M575 248 L590 334 L618 286"
              fill="none"
              stroke="#839385"
              strokeWidth="2"
              strokeDasharray="5 7"
            />
            <circle className="peak-dot peak-dot-a" cx="238" cy="300" r="7" />
            <circle className="peak-dot peak-dot-b" cx="330" cy="248" r="7" />
            <circle className="peak-dot peak-dot-c" cx="575" cy="248" r="7" />
            <circle className="peak-dot peak-dot-d" cx="494" cy="242" r="7" />
            <circle className="peak-dot peak-dot-e" cx="414" cy="178" r="7" />
            <g className="peak-label peak-label-a">
              <line x1="238" y1="300" x2="238" y2="267" />
              <text x="238" y="274" textAnchor="middle">2.213 m</text>
            </g>
            <g className="peak-label peak-label-b">
              <line x1="330" y1="248" x2="330" y2="215" />
              <text x="330" y="222" textAnchor="middle">2.507 m</text>
            </g>
            <g className="peak-label peak-label-c">
              <line x1="575" y1="248" x2="575" y2="215" />
              <text x="575" y="222" textAnchor="middle">2.522 m</text>
            </g>
            <g className="peak-label peak-label-d">
              <line x1="494" y1="242" x2="494" y2="209" />
              <text x="494" y="216" textAnchor="middle">2.527 m</text>
            </g>
            <g className="peak-label peak-label-e">
              <line x1="414" y1="178" x2="414" y2="145" />
              <text x="414" y="152" textAnchor="middle">2.544 m</text>
            </g>
            <path d="M74 450 C192 428 302 450 420 420 C520 394 600 414 662 378" fill="none" stroke="#536358" strokeWidth="2" />
            <g fill="#536358" fontFamily="Arial" fontSize="11" letterSpacing="2">
              <text x="62" y="482">START</text>
              <text x="612" y="342">RIDGE</text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
