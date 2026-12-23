import { visitors, type Visitor } from '../shelves/config'

/** Shows the real config behind the current page, so the panel can never drift from what's on screen. */
export function ConfigPanel({ visitor }: { visitor: Visitor }) {
  const { shelves } = visitors[visitor]

  return (
    <pre className="overflow-x-auto rounded-[1.25rem] bg-ink px-6 py-5 font-mono text-[0.9375rem]/7 text-haze">
      <code>
        {'{\n  "visitor": "'}
        <span className="text-marigold">{visitor}</span>
        {'",\n  "shelves": [\n'}
        {shelves.map((shelf) => `    "${shelf}"`).join(',\n')}
        {'\n  ]\n}'}
      </code>
    </pre>
  )
}
