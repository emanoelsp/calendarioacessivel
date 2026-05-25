// SVG invisible com matrizes de cor para simular tipos de daltonismo
export function FiltrosDaltonismo() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
    >
      <defs>
        {/* Protanopia: ausência de cones vermelhos */}
        <filter id="filtro-protanopia">
          <feColorMatrix
            type="matrix"
            values="
              0.567 0.433 0     0 0
              0.558 0.442 0     0 0
              0     0.242 0.758 0 0
              0     0     0     1 0"
          />
        </filter>

        {/* Deuteranopia: ausência de cones verdes */}
        <filter id="filtro-deuteranopia">
          <feColorMatrix
            type="matrix"
            values="
              0.625 0.375 0   0 0
              0.7   0.3   0   0 0
              0     0.3   0.7 0 0
              0     0     0   1 0"
          />
        </filter>

        {/* Tritanopia: ausência de cones azuis */}
        <filter id="filtro-tritanopia">
          <feColorMatrix
            type="matrix"
            values="
              0.95  0.05  0     0 0
              0     0.433 0.567 0 0
              0     0.475 0.525 0 0
              0     0     0     1 0"
          />
        </filter>
      </defs>
    </svg>
  )
}
