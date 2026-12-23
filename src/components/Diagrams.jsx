export function PeerUpdate() {
  return <figure>
    <svg viewBox="0 0 420 156" aria-hidden="true">
      {[0,1,2].map(i => <g key={i} transform={`translate(${55+i*155} 4)`}>
        <rect x="-34" width="68" height="43" rx="4"/>
        <path d="M-14 50H14M0 43V50"/>
        <rect className="accent" x="-11" y="11" width="22" height="22"/>
        <text y="27">{i+1}</text>
        <path strokeDasharray="5 4" d={`M0 58 Q0 85 ${(1-i)*125} 102`}/>
      </g>)}
      <rect x="151" y="107" width="118" height="38" rx="5"/>
      {[1,2,3].map(n => <g key={n} transform={`translate(${150+30*n} 126)`}>
        <rect className="accent" x="-12" y="-12" width="24" height="24"/>
        <text y="5">{n}</text>
      </g>)}
    </svg>
    <figcaption>Three peers, one patch. The client downloads chunks in parallel and checks them before applying the update.</figcaption>
  </figure>
}

export function PaymentEvent() {
  return <figure>
    <svg viewBox="0 0 420 156" aria-hidden="true">
      <g transform="rotate(-8 57 70)">
        <rect x="23" y="24" width="69" height="84" rx="5"/>
        <rect className="accent" x="23" y="42" width="69" height="12"/>
        <path d="M35 88H66M35 78H51"/>
      </g>
      <text x="58" y="139">Payment</text>
      <path d="M107 70H277Q292 70 292 55V40Q292 29 306 29H335m-8-7 8 7-8 7M277 70Q292 70 292 85V105Q292 116 306 116H335m-8-7 8 7-8 7"/>
      <text x="194" y="53">payment.event</text>
      {[170,190,210].map(x => <circle key={x} cx={x} cy="70" r="5"/>)}
      <rect x="356" y="7" width="34" height="41"/>
      <path d="M363 18H383M363 25H383M365 36l5 5 10-10"/>
      <text x="373" y="68">Order</text>
      <rect className="accent" x="350" y="94" width="46" height="32" rx="3"/>
      <path d="M350 95L373 113 396 95"/>
      <text x="373" y="148">Notify</text>
    </svg>
    <figcaption>One Kafka event lets the order service update the order and the notification service alert the customer independently.</figcaption>
  </figure>
}

export function JobQueue() {
  return <figure>
    <svg viewBox="0 0 420 156" aria-hidden="true">
      <circle cx="51" cy="68" r="39" style={{fill:"none",strokeWidth:2}}/>
      <path d="M51 36V44M19 68H27M51 100V92M83 68H75M51 47V68L66 79"/>
      <circle cx="51" cy="68" r="5"/>
      <text x="51" y="134">Due jobs</text>
      <path d="M98 68H130m-7-7 7 7-7 7M143 44H257M143 92H257"/>
      {[0,1,2,3].map(i => <rect key={i} className={i===3 ? "accent" : ""} x={148+27*i} y="54" width="21" height="28" rx="3"/>)}
      <text x="200" y="134">Kafka queue</text>
      {[24,68,112].map(y => <g key={y}>
        <path d={`M267 68Q300 68 310 ${y}H338m-7-7 7 7-7 7`}/>
        <rect x="349" y={y-14} width="55" height="28" rx="4"/>
        <circle cx="361" cy={y} r="4"/><path d={`M374 ${y}h22`}/>
      </g>)}
      <text x="376" y="149">Workers</text>
    </svg>
    <figcaption>As jobs come due, the scheduler puts them on a Kafka queue. Available workers pick up the work.</figcaption>
  </figure>
}
