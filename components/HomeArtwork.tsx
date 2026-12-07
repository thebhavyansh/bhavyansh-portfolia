/** Orthographic projection keeps the layers, board traces, and vias in one coordinate system. */
type Point = [number, number]
function project(x: number, y: number, height = 0): Point {
  return [263 + (x - y) * 0.95, 267 + (x + y) * 0.48 - height]
}
function path(points: Point[], height = 0) {
  return points.map(([x, y], index) => `${index ? "L" : "M"}${project(x, y, height).join(" ")}`).join(" ")
}
function plate(size: number, height: number, thickness: number, color: string, stroke: string) {
  const corners: Point[] = [[-size, -size], [size, -size], [size, size], [-size, size]]
  const lower = (points: Point[]) => points.map(([x, y]) => project(x, y, height - thickness).join(","))
  const upper = (points: Point[]) => points.map(([x, y]) => project(x, y, height).join(","))
  return <g stroke={stroke} strokeLinejoin="round" strokeWidth="1">
    <polygon points={[...upper(corners.slice(1, 3)), ...lower(corners.slice(1, 3).reverse())].join(" ")} fill="#123044"/>
    <polygon points={[...upper(corners.slice(2)), ...lower(corners.slice(2).reverse())].join(" ")} fill="#0b2330"/>
    <polygon points={upper(corners).join(" ")} fill={color}/>
  </g>
}
const offsets = [-47, -35, -23, -11, 1, 13, 25, 37, 49]
const turns = [12, 24, 13, 32, 17, 28, 14, 26, 14]
export function SystemArtwork() {
  return <figure className="system-art">
    <figcaption><span><i aria-hidden="true"/> System topology</span><span>AI calling platform</span></figcaption>
    <svg className="system-drawing" viewBox="0 0 540 385" role="img" aria-labelledby="topology-title topology-desc">
      <title id="topology-title">AI calling platform, conceptual topology</title>
      <desc id="topology-desc">Three connected processing layers represent call dispatch, webhook ingestion and event workers. Circuit traces represent the flow between them.</desc>
      <defs>
        <radialGradient id="surface"><stop stopColor="#24475a"/><stop offset="1" stopColor="#112634"/></radialGradient>
        <linearGradient id="upper" x2="1" y2="1"><stop stopColor="#4c8ba0"/><stop offset=".48" stopColor="#235369"/><stop offset="1" stopColor="#123447"/></linearGradient>
        <pattern id="mesh" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#6094a7" opacity=".34"/></pattern>
        <filter id="signal-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.4"/></filter>
      </defs>
      <rect width="540" height="385" fill="url(#mesh)"/>
      <g stroke="#204050" opacity=".44" strokeWidth=".7">{Array.from({length: 27}, (_,i) => {
        const n = i * 16 - 212
        return <g key={n}><path d={path([[n,-215],[n,215]])}/><path d={path([[-215,n],[215,n]])}/></g>
      })}</g>
      {Array.from({length: 4}, (_, rotation) => <g key={rotation}>{offsets.map((offset, i) => {
        const rotate = ([x,y]: Point): Point => rotation===0 ? [x,y] : rotation===1 ? [-y,x] : rotation===2 ? [-x,-y] : [y,-x]
        const bend=turns[i]
        const line: Point[] = [[offset,42],[offset,58+bend],[offset+bend,58+bend],[offset+bend,97+bend+(i%3)*12]]
        const points=line.map(rotate)
        const [cx,cy]=project(...points[points.length-1])
        const active = (i+rotation)%4===0
        return <g key={offset}><path d={path(points)} fill="none" stroke={active ? "#75e8f2" : "#346072"} strokeWidth={active ? 1.5 : .9}/><circle cx={cx} cy={cy} r={active ? 2.5 : 1.55} fill={active ? "#adf6f6" : "#4e8494"}/>{active && <circle cx={cx} cy={cy} r="4" fill="#60f7f8" filter="url(#signal-glow)"/>}</g>
      })}</g>)}
      {plate(65,9,8,"url(#surface)","#498091")}
      {plate(61,35,11,"#183647","#54889b")}
      {plate(58,61,11,"#214151","#72a9ba")}
      {plate(55,88,12,"url(#upper)","#a0dae1")}
      {[47,40].map(size=><path key={size} d={path([[-size,-size],[size,-size],[size,size],[-size,size],[-size,-size]],89)} fill="none" stroke="#7cb7c4" opacity=".65"/>)}
      <g transform="matrix(.95 .48 -.95 .48 263 178)" fill="none" stroke="#b5fbfa" strokeWidth="3.8" strokeLinejoin="round">
        <path d="M-20 -19h35v31h-35z M-12 -11h19v15h-19z"/>
        {[-13,-4,5].map(n=><g key={n}><path d={`M${n} -26v7 M${n} 13v7 M-27 ${n}h7 M15 ${n}h7`}/></g>)}
      </g>
      {[-42,-32,-22,-12,-2,8,18,28,38].map(n=><g key={n} strokeWidth="2"><path d={path([[n,55],[n+4,55]],82)} stroke="#86e8f0"/><path d={path([[55,n],[55,n+4]],82)} stroke="#70acb8"/></g>)}
      <g fill="none" stroke="#6d99a7" strokeWidth=".8"><path d="M263 132V85l27-22h42"/><path d="M355 222h35l20-20h59"/><path d="M174 263h-26l-23-23H52"/></g>
      <g fill="#8de7ec"><circle cx="263" cy="132" r="2.5"/><circle cx="355" cy="222" r="2.5"/><circle cx="174" cy="263" r="2.5"/></g>
      <g className="system-labels" fill="#c1d2d9"><text x="297" y="55">DISPATCH</text><text x="400" y="194">WEBHOOKS</text><text x="51" y="231">WORKERS</text></g>
    </svg>
    <div className="system-legend"><span className="legend-path"/>Event flow<span className="legend-layer"/>Processing layer</div>
  </figure>
}

export function WorkArtwork({slug}: {slug: string}) {
  return <svg viewBox="0 0 330 110" className="work-art" aria-hidden="true">
    {slug === "ai-calling-platform" ? <g>
      {Array.from({length: 88}, (_,i) => {
        const wave = Math.sin(i*.28)**2 * (Math.sin(i*.09-1)**2)
        const h = 3 + wave*32
        return <path key={i} d={`M${8+i*3.6} ${55-h}v${h*2}`} stroke="currentColor" strokeWidth="1.6" opacity={.35+wave*.65}/>
      })}
    </g> : slug === "rm-workbench" ? <g stroke="currentColor" fill="none">
      {[24,55,86].map((y,index)=><g key={y}><path d={`M15 ${y}h56q8 0 16 ${(55-y)*.45}t24 ${(55-y)*.55}h26 M187 55h22q10 0 18 ${(y-55)*.45}t24 ${(y-55)*.55}h58`} opacity=".6"/><circle cx="17" cy={y} r="2.8"/><circle cx="308" cy={y} r="2.8"/><rect x={145+index*4} y={36-index*4} width="34" height="34" rx="5" fill="var(--panel)"/></g>)}
    </g> : <g stroke="currentColor" fill="none">
      {[0,1,2].map(i=><g key={i} transform={`translate(${80+i*48} ${32-i*6}) skewY(-8)`}><rect width="69" height="57" rx="4" fill="var(--panel)"/><path d="M11 13h25m-25 9h45m-45 8h32m-32 9h39" opacity=".6"/></g>)}
    </g>}
  </svg>
}
