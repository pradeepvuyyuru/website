/** A small exploded system drawing: network, infrastructure, software. */
export default function HeroArtwork() {
  const plate =
    "M249 48 416 141Q426 147 416 153L249 246Q240 251 231 246L64 153Q54 147 64 141L231 48Q240 43 249 48Z";
  const frontLeft =
    "M60 148 231 243Q240 248 240 248V262Q235 262 230 259L64 166Q60 164 60 160Z";
  const frontRight =
    "M240 248Q245 248 249 246L420 151V163Q420 167 415 170L250 262Q245 265 240 264Z";
  const surface = "matrix(.74 .41 -.74 .41 240 48)";

  return (
    <svg
      viewBox="0 0 480 430"
      width="480"
      height="430"
      style={{ display: "block", width: "100%", height: "auto" }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="hero-plate-white"
          x1="159"
          y1="54"
          x2="296"
          y2="243"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F3F6F9" />
        </linearGradient>
        <linearGradient
          id="hero-plate-blue"
          x1="98"
          y1="94"
          x2="354"
          y2="210"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F4F8FC" />
          <stop offset="1" stopColor="#D9E6F0" />
        </linearGradient>
        <linearGradient
          id="hero-plate-navy"
          x1="106"
          y1="68"
          x2="342"
          y2="236"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#365974" />
          <stop offset="1" stopColor="#1E3A52" />
        </linearGradient>
        <linearGradient
          id="hero-edge-light"
          x1="60"
          y1="156"
          x2="240"
          y2="260"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DCE5ED" />
          <stop offset="1" stopColor="#B4C7D6" />
        </linearGradient>
        <linearGradient
          id="hero-edge-right"
          x1="240"
          y1="260"
          x2="417"
          y2="160"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#C3D3DF" />
          <stop offset="1" stopColor="#E7EEF4" />
        </linearGradient>
        <linearGradient
          id="hero-module"
          x1="84"
          y1="77"
          x2="172"
          y2="169"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#3D617F" />
          <stop offset="1" stopColor="#1E3A52" />
        </linearGradient>
        <radialGradient id="hero-ground">
          <stop stopColor="#315D83" stopOpacity=".13" />
          <stop offset="1" stopColor="#315D83" stopOpacity="0" />
        </radialGradient>
        <filter
          id="hero-module-shadow"
          x="-40%"
          y="-40%"
          width="180%"
          height="200%"
        >
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="4"
            floodColor="#1E3A52"
            floodOpacity=".16"
          />
        </filter>
      </defs>

      <ellipse cx="244" cy="389" rx="200" ry="32" fill="url(#hero-ground)" />

      {/* Network substrate. The exposed traces remain legible beneath the layers. */}
      <g transform="translate(0 137)">
        <path d={frontLeft} fill="#183247" />
        <path d={frontRight} fill="#112A3D" />
        <path
          d={plate}
          fill="url(#hero-plate-navy)"
          stroke="#42647F"
          strokeWidth="1"
        />
        <g transform={surface}>
          <rect
            x="16"
            y="16"
            width="208"
            height="208"
            rx="8"
            stroke="#A7C1D5"
            strokeOpacity=".25"
          />
          <g
            stroke="#92B3CE"
            strokeWidth="1"
            strokeOpacity=".5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M28 62h37l16 16h29m-82 0h28l18 18h36M28 112h32l16 16h34M28 146h21l17 17h44M28 179h43l19-19h20M28 196h56l19-19h16" />
            <path d="M212 44h-36l-21 21v24m57-28h-26l-17 17v23m43 20h-35l-21-21M212 144h-33l-21-21M212 177h-42l-20-20m62 38h-54l-21-21M120 212v-26m17 26v-26m-34 26v-26" />
          </g>
          <g fill="#9DBDD5">
            <circle cx="28" cy="62" r="2.5" />
            <circle cx="28" cy="78" r="2.5" />
            <circle cx="28" cy="112" r="2.5" />
            <circle cx="28" cy="146" r="2.5" />
            <circle cx="28" cy="179" r="2.5" />
            <circle cx="28" cy="196" r="2.5" />
            <circle cx="212" cy="44" r="2.5" />
            <circle cx="212" cy="61" r="2.5" />
            <circle cx="212" cy="121" r="2.5" />
            <circle cx="212" cy="144" r="2.5" />
            <circle cx="212" cy="177" r="2.5" />
            <circle cx="212" cy="195" r="2.5" />
          </g>
          <rect
            x="93"
            y="87"
            width="63"
            height="83"
            rx="5"
            fill="#19364D"
            stroke="#7298B6"
          />
          <rect
            x="104"
            y="98"
            width="41"
            height="61"
            rx="2"
            stroke="#7298B6"
            strokeOpacity=".55"
          />
          <path
            d="M113 112h22m-22 9h22m-22 9h15m-15 9h22"
            stroke="#A3BDD0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <g fill="#7395AF">
            <circle cx="24" cy="24" r="3" />
            <circle cx="216" cy="24" r="3" />
            <circle cx="24" cy="216" r="3" />
            <circle cx="216" cy="216" r="3" />
          </g>
        </g>
        <path
          d="m274 252 11-6m6-3 11-6m6-3 11-6m6-3 11-6"
          stroke="#7599B4"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="m88 175 21 12m5 3 21 12"
          stroke="#668BA7"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Short standoffs connect the physical layers without becoming a motif. */}
      <g fill="#BACDDB" stroke="#8EAABD" strokeWidth=".7">
        <path d="m86 225 7 4v28l-7-4Z" />
        <path d="m86 225 7-4 7 4-7 4Z" fill="#DCE6EE" />
        <path d="m93 229 7-4v28l-7 4Z" fill="#95AFC2" />
        <path d="m379 226 7 4v28l-7-4Z" />
        <path d="m379 226 7-4 7 4-7 4Z" fill="#DCE6EE" />
        <path d="m386 230 7-4v28l-7 4Z" fill="#95AFC2" />
        <path d="m233 312 7 4v29l-7-4Z" />
        <path d="m233 312 7-4 7 4-7 4Z" fill="#DCE6EE" />
        <path d="m240 316 7-4v29l-7 4Z" fill="#95AFC2" />
      </g>

      {/* Infrastructure plane, with precise channels and modular components. */}
      <g transform="translate(0 68)">
        <path d={frontLeft} fill="url(#hero-edge-light)" />
        <path d={frontRight} fill="url(#hero-edge-right)" />
        <path
          d={plate}
          fill="url(#hero-plate-blue)"
          stroke="#B4C9D9"
          strokeWidth="1"
        />
        <g transform={surface}>
          <rect
            x="15"
            y="15"
            width="210"
            height="210"
            rx="8"
            stroke="#ABC2D4"
            strokeOpacity=".65"
          />
          <path
            d="M29 55h42l21 21h34m-97 95h32l21-21h43m87-79h-35l-15 15m50 94h-40l-18-18"
            stroke="#8CAAC1"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M29 66h34l22 22h32m-88 94h37l22-22h30m94-100h-45l-18 18m63 92h-34l-18-18"
            stroke="#B3C8D8"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <rect
            x="78"
            y="79"
            width="85"
            height="85"
            rx="6"
            fill="#EAF1F7"
            stroke="#8DABC2"
          />
          <rect
            x="89"
            y="90"
            width="63"
            height="63"
            rx="3"
            stroke="#A7BFCF"
            strokeDasharray="3 4"
          />
          <g fill="#A1B9CA">
            <circle cx="29" cy="55" r="2.4" />
            <circle cx="29" cy="171" r="2.4" />
            <circle cx="212" cy="71" r="2.4" />
            <circle cx="212" cy="180" r="2.4" />
          </g>
          <g fill="#F7FAFC" stroke="#91ADC1" strokeWidth="1">
            <rect x="29" y="105" width="29" height="33" rx="3" />
            <rect x="183" y="104" width="29" height="33" rx="3" />
            <rect x="99" y="184" width="41" height="24" rx="3" />
          </g>
          <path
            d="M37 113h13m-13 7h13m-13 7h8m146-14h13m-13 7h13m-13 7h8m-92 65h24m-24 7h16"
            stroke="#8FAEC4"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <g stroke="#91ADC1" strokeWidth="1">
            <path d="m24 21 6 6m-6 0 6-6m180 0 6 6m-6 0 6-6M24 213l6 6m-6 0 6-6m180 0 6 6m-6 0 6-6" />
          </g>
        </g>
        <path
          d="m281 247 14-8m7-4 14-8m7-4 14-8"
          stroke="#7093AE"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="m81 170 29 16m7 4 11 6"
          stroke="#88A5BA"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      <g fill="#DCE6EE" stroke="#A7BDCE" strokeWidth=".7">
        <path d="m87 157 7 4v28l-7-4Z" />
        <path d="m87 157 7-4 7 4-7 4Z" fill="#F3F7FA" />
        <path d="m94 161 7-4v28l-7 4Z" fill="#B1C6D6" />
        <path d="m378 158 7 4v28l-7-4Z" />
        <path d="m378 158 7-4 7 4-7 4Z" fill="#F3F7FA" />
        <path d="m385 162 7-4v28l-7 4Z" fill="#B1C6D6" />
        <path d="m233 244 7 4v28l-7-4Z" />
        <path d="m233 244 7-4 7 4-7 4Z" fill="#F3F7FA" />
        <path d="m240 248 7-4v28l-7 4Z" fill="#B1C6D6" />
      </g>

      {/* Software plane. The central component is a drawn object, not a logo. */}
      <path d={frontLeft} fill="url(#hero-edge-light)" />
      <path d={frontRight} fill="url(#hero-edge-right)" />
      <path
        d={plate}
        fill="url(#hero-plate-white)"
        stroke="#B9CBD9"
        strokeWidth="1"
      />
      <g transform={surface}>
        <rect x="14" y="14" width="212" height="212" rx="8" stroke="#D6E1E9" />
        <path
          d="M31 53h40l18 18h17m-75 95h27l26-26h22m104-87h-35l-18 18h-15m68 95h-34l-17-17h-15"
          stroke="#B3C7D7"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M31 63h32l20 20h20m-72 94h35l23-23h14m107-91h-27l-20 20h-17m64 94h-40l-22-22h-12"
          stroke="#D1DEE8"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g fill="#EDF3F8" stroke="#B6CBDC">
          <rect x="28" y="92" width="30" height="47" rx="3" />
          <rect x="182" y="92" width="30" height="47" rx="3" />
        </g>
        <path
          d="M36 103h14m-14 8h14m-14 8h14m-14 8h8m146-24h14m-14 8h14m-14 8h14m-14 8h8"
          stroke="#9EB8CB"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M98 31h44m-44 7h27m-27 168h44m-44-7h27"
          stroke="#C2D2DF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g stroke="#99B4C9" strokeWidth="2">
          <path d="M88 77v-9m13 9v-9m13 9v-9m13 9v-9m13 9v-9m13 9v-9M88 163v9m13-9v9m13-9v9m13-9v9m13-9v9m13-9v9M77 88h-9m9 13h-9m9 13h-9m9 13h-9m9 13h-9m9 13h-9m95-65h9m-9 13h9m-9 13h9m-9 13h9m-9 13h9m-9 13h9" />
        </g>
        <g filter="url(#hero-module-shadow)">
          <rect
            x="77"
            y="77"
            width="86"
            height="86"
            rx="7"
            fill="url(#hero-module)"
            stroke="#284A65"
          />
          <rect
            x="84"
            y="84"
            width="72"
            height="72"
            rx="4"
            stroke="#6D8DA6"
            strokeOpacity=".6"
          />
          <rect x="101" y="101" width="38" height="38" rx="4" fill="#E8F0F6" />
          <path
            d="M110 112h20m-20 8h12m-12 8h20"
            stroke="#315D83"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="129" cy="120" r="1.5" fill="#315D83" />
          <circle cx="91" cy="91" r="2" fill="#A3BED3" />
        </g>
        <g fill="#CBD9E4">
          <circle cx="25" cy="25" r="2.5" />
          <circle cx="215" cy="25" r="2.5" />
          <circle cx="25" cy="215" r="2.5" />
          <circle cx="215" cy="215" r="2.5" />
        </g>
      </g>
      <path
        d="m275 251 12-7m7-4 12-7m7-4 12-7"
        stroke="#98B3C8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="m83 171 28 16"
        stroke="#B6CAD9"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
