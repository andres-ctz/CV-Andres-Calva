// Fondo: pistas de circuito ortogonales con codos a 45°, como las de las placas,
// por las que viaja de vez en cuando un pulso de luz.
const pistas = [
  'M-20 140 H260 L300 180 H520',
  'M1460 90 H1180 L1140 130 V260 L1100 300 H940',
  'M-20 520 H140 L180 480 H400 L440 520 H600',
  'M1460 610 H1300 L1260 650 V760 L1220 800 H1040',
  'M380 920 V820 L420 780 H640 L680 740 V660',
  'M820 -20 V80 L860 120 H1010',
  'M1460 380 H1360 L1320 420 H1200',
  'M60 -20 V40 L100 80 H180',
]

export function Circuito() {
  return (
    <svg className="circuito" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="circuito-pistas">
        {pistas.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g className="circuito-pulsos">
        {pistas.map((d, i) => (
          <path key={d} d={d} pathLength={100} style={{ animationDelay: `${i * -2.7}s` }} />
        ))}
      </g>
    </svg>
  )
}
