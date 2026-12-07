import type { Diagram } from '@/content/cases'

function splitLabel(label: string) {
  const lines: string[] = []
  for (const word of label.split(' ')) {
    const current = lines.at(-1)
    if (!current || current.length + word.length >= 17) lines.push(word)
    else lines[lines.length - 1] = current + ' ' + word
  }
  return lines
}

export function Architecture({ diagram, id }: { diagram: Diagram; id: string }) {
  const columns = Math.max(...diagram.rows.map(row => row.length))
  const width = columns * 164 + 24
  const height = diagram.rows.length * 76 + 4
  const nodes = diagram.rows.flatMap((row, layer) => row.map((label, column) => ({
    x: width / 2 + (column - (row.length - 1) / 2) * 164,
    y: 40 + layer * 76,
    label,
  })))

  return <figure className="case-diagram">
    <h3>{diagram.title}</h3>
    <div className="case-drawing" data-columns={columns}>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: width }} role="img" aria-labelledby={`${id}-title ${id}-desc`}>
        <title id={id + '-title'}>{diagram.title}</title>
        <desc id={id + '-desc'}>{diagram.edges.map(([a,b]) => nodes[a].label + ' to ' + nodes[b].label).join('. ')}</desc>
        <defs><marker id={id + '-arrow'} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="var(--accent)"/></marker></defs>
        {diagram.edges.map(([source, target]) => {
          const from = nodes[source], to = nodes[target]
          const middle = (from.y + to.y) / 2
          const d = from.y === to.y
            ? `M ${from.x+74} ${from.y} H ${to.x-76}`
            : `M ${from.x} ${from.y+21} V ${middle} H ${to.x} V ${to.y-24}`
          return <path key={source + '-' + target} d={d} fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd={`url(#${id}-arrow)`}/>
        })}
        {nodes.map(({ x, y, label }) => {
          const lines = splitLabel(label)
          return <g key={label}>
            <rect x={x-74} y={y-21} width="148" height="42" rx="6" fill="var(--panel)" stroke="var(--muted)"/>
            <text x={x} y={y + 5 - (lines.length-1)*7.5} textAnchor="middle" fill="var(--ink)" fontSize="14" fontFamily="ui-monospace, monospace">{lines.map((line, i) => <tspan x={x} dy={i ? 15 : 0} key={i}>{line}</tspan>)}</text>
          </g>
        })}
      </svg>
    </div>
    <figcaption>
      {diagram.caption}
      <details className="case-connections">
        <summary>Read diagram connections</summary>
        <ul>{diagram.edges.map(([source,target]) => <li key={source+'-'+target}>{nodes[source].label} to {nodes[target].label}</li>)}</ul>
      </details>
    </figcaption>
  </figure>
}
