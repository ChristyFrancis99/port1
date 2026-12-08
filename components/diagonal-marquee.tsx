"use client"

const stripItems = [
  { text: "I'm Christy Francis", className: "diagonal-strip diagonal-strip--one" },
  { text: "Welcome! To my Portfolio...", className: "diagonal-strip diagonal-strip--two" },
]

function MarqueeText({ text }: { text: string }) {
  const repeated = Array.from({ length: 8 }, (_, index) => (
    <span className="diagonal-strip__phrase" key={index} aria-hidden={index > 0}>
      {text}
    </span>
  ))

  return <div className="diagonal-strip__track">{repeated}</div>
}

export function DiagonalMarquee() {
  return (
    <div className="diagonal-marquee" aria-label="I'm Christy Francis. Welcome to my portfolio.">
      {stripItems.map((item, index) => (
        <div className={item.className} key={item.text}>
          <MarqueeText text={item.text} />
          <span className="sr-only">{index === 0 ? "I'm Christy Francis" : "Welcome to my portfolio"}</span>
        </div>
      ))}
    </div>
  )
}
