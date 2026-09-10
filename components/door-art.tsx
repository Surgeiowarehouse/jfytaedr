export function DoorArt({
  kind,
}: {
  kind: "submission" | "beyond" | "silence";
}) {
  return (
    <svg
      className="door-art"
      viewBox="0 0 380 430"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`${kind}-fade`}
          x1="190"
          y1="40"
          x2="190"
          y2="430"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#292030" />
          <stop offset=".75" stopColor="#100d15" />
          <stop offset="1" stopColor="#0a090d" />
        </linearGradient>
        <radialGradient id={`${kind}-light`}>
          <stop stopColor="#5b1d8a" stopOpacity=".18" />
          <stop offset="1" stopColor="#5b1d8a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${kind}-orb`} cx=".33" cy=".2">
          <stop stopColor="#53425a" />
          <stop offset=".35" stopColor="#271c31" />
          <stop offset=".8" stopColor="#0e0a14" />
          <stop offset="1" stopColor="#08070a" />
        </radialGradient>
      </defs>
      <ellipse
        cx="190"
        cy="206"
        rx="160"
        ry="180"
        fill={`url(#${kind}-light)`}
      />
      {kind === "submission" && (
        <>
          <path
            d="M89 360V151C89 19 291 19 291 151V360"
            stroke="#564951"
            strokeOpacity=".4"
          />
          <path
            d="M104 354V151C104 38 276 38 276 151V354"
            stroke="#826c46"
            strokeOpacity=".3"
          />
          <path
            d="M113 353V151C113 50 267 50 267 151V353Z"
            fill={`url(#${kind}-fade)`}
          />
          <path
            d="M134 350V153C134 79 246 79 246 153V350"
            stroke="#6f517f"
            strokeOpacity=".45"
          />
          <path d="M146 346V154C146 94 234 94 234 154V346Z" fill="#08070a" />
          <path d="M191 126V316" stroke="#9175a2" strokeOpacity=".25" />
          <path
            d="M111 333h158l17 16H94l-17 17h226l23 21H54"
            stroke="#493b4e"
            strokeOpacity=".6"
          />
          <path
            d="M105 153H88m16 10H88m188-10h16m-16 10h16M93 347h-9m204 0h9"
            stroke="#76664c"
            strokeOpacity=".5"
          />
          <circle
            cx="190"
            cy="217"
            r="31"
            stroke="#b89b3e"
            strokeOpacity=".34"
          />
          <circle
            cx="190"
            cy="217"
            r="23"
            stroke="#b89b3e"
            strokeOpacity=".16"
          />
          <path
            d="M190 198v38m-12-19h24m-20-8 16 16m0-16-16 16"
            stroke="#998250"
            strokeOpacity=".6"
          />
        </>
      )}
      {kind === "beyond" && (
        <>
          <path d="M99 350V71h182v279" stroke="#67556d" strokeOpacity=".3" />
          <path d="M111 350V83h158v267" stroke="#62513e" strokeOpacity=".4" />
          <path d="M114 84h152v266H114Z" fill={`url(#${kind}-fade)`} />
          <path
            d="M114 88C205 116 101 166 183 199C265 231 131 273 213 350H114ZM266 87C187 127 286 175 222 222C160 267 277 312 248 350H267Z"
            fill="#08070a"
          />
          <path
            d="M157 84C221 140 127 168 197 211C256 248 157 286 216 350"
            stroke="#7b568e"
            strokeOpacity=".55"
          />
          <path
            d="M174 84C238 146 145 166 215 213C262 254 182 284 236 350"
            stroke="#5b1d8a"
            strokeOpacity=".35"
          />
          <path
            d="M146 86C203 140 116 170 182 214C236 250 149 283 202 349"
            stroke="#97849f"
            strokeOpacity=".16"
          />
          <path
            d="M167 92C223 144 136 172 204 214C249 249 169 288 224 344"
            stroke="#5b1d8a"
            strokeOpacity=".08"
            strokeWidth="14"
          />
          <g fill="#9b8252" opacity=".65">
            <circle cx="229" cy="153" r="1" />
            <circle cx="149" cy="241" r="1.3" />
            <circle cx="240" cy="286" r=".8" />
            <circle cx="137" cy="144" r=".8" />
          </g>
          <path d="M99 352h182l32 32H67l32-32Zm15 13h152" stroke="#3b2e43" />
        </>
      )}
      {kind === "silence" && (
        <>
          <path d="M105 349V79h170v270" stroke="#4d4055" strokeOpacity=".5" />
          <path d="M119 351V91h142v260" stroke="#78633d" strokeOpacity=".32" />
          <path d="M121 94h138v256H121Z" fill={`url(#${kind}-fade)`} />
          <path d="M128 350V102h123v248Z" fill="#0b090f" />
          <circle
            cx="190"
            cy="211"
            r="72"
            stroke="#6a4f77"
            strokeOpacity=".18"
          />
          <circle
            cx="190"
            cy="211"
            r="61"
            stroke="#b89b3e"
            strokeOpacity=".25"
            strokeDasharray="1 7"
          />
          <circle
            cx="190"
            cy="211"
            r="48"
            fill={`url(#${kind}-orb)`}
            stroke="#675071"
            strokeOpacity=".5"
          />
          <path
            d="M154 193C166 169 204 171 220 193M158 232C178 251 208 251 227 224"
            stroke="#8a6b9c"
            strokeOpacity=".25"
          />
          <ellipse
            cx="190"
            cy="212"
            rx="89"
            ry="20"
            transform="rotate(-31 190 212)"
            stroke="#8c7450"
            strokeOpacity=".5"
          />
          <path d="M190 99v29m0 166v56" stroke="#7a5b8b" strokeOpacity=".35" />
          <path
            d="M147 353h87l11 12H136l-14 14h138l21 20H99"
            stroke="#49394f"
            strokeOpacity=".7"
          />
          <circle cx="190" cy="135" r="2" fill="#b89b3e" fillOpacity=".5" />
        </>
      )}
    </svg>
  );
}
