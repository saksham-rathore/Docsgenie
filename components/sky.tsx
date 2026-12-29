export function Sky() {
  return (
    <aside className="sky" aria-hidden="true">
      <div>
        <p>AI customer support</p>
        <h2>
          Give your knowledge
          <br />a voice.
        </h2>
      </div>
      <svg viewBox="0 0 680 840" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="air" x2="0" y2="1">
            <stop stopColor="#4631ac" />
            <stop offset=".36" stopColor="#8973ed" />
            <stop offset=".68" stopColor="#ffb99e" />
            <stop offset="1" stopColor="#ffdbac" />
          </linearGradient>
          <linearGradient id="sun" x2="0" y2="1">
            <stop stopColor="#fff7c8" />
            <stop offset="1" stopColor="#ffae84" />
          </linearGradient>
          <filter id="paper">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".57"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
        </defs>
        <path fill="url(#air)" d="M0 0h680v840H0z" />
        <circle cx="448" cy="564" r="134" fill="url(#sun)" />
        <path fill="#ef948e" d="M0 535Q120 505 245 578T540 559T700 514V850H0Z" />
        <path fill="#b675bc" d="M0 496Q65 483 173 554T414 638T690 561V850H0Z" />
        <path fill="#7753bb" d="M0 640Q137 682 330 628T680 499V850H0Z" />
        <path fill="#51399f" d="M0 574C242 563 281 788 680 651V850H0Z" />
        <path fill="#322479" d="M0 772Q141 656 353 728T680 637V850H0Z" />
        <path fill="#211857" d="M0 674Q95 672 238 768T680 734V850H0Z" />
        <path fill="#fff" opacity=".16" filter="url(#paper)" d="M0 0h680v840H0z" />
        <path
          d="M-10 461C160 579 317 472 227 419S174 565 387 380"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeDasharray="9 10"
          strokeLinecap="round"
        />
        <g transform="translate(310 274) rotate(-8 100 70)">
          <path fill="#fff" d="M0 54 225 0 101 154 70 96Z" />
          <path fill="#a99bef" d="M70 96 225 0 88 115 62 138Z" />
          <path fill="#5945ad" d="M62 138 88 115 99 125Z" />
          <path fill="#eeeaff" d="M88 115 225 0 140 168Z" />
        </g>
        <path
          fill="white"
          d="M254 300q0 16 15 16-15 0-15 16 0-16-15-16 15 0 15-16M546 211q0 11 10 11-10 0-10 11 0-11-10-11 10 0 10-11M578 391q0 10 9 10-9 0-9 10 0-10-9-10 9 0 9-10"
        />
      </svg>
    </aside>
  );
}
