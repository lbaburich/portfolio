import { useEffect, ViewTransition } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { visitors } from './shelves/config'
import { shelfRegistry } from './shelves/registry'
import { usePageState } from './state/usePageState'

// Read once, before the page starts keeping its own state in the URL.
const initialParams = new URLSearchParams(window.location.search)
const linksToExperience = initialParams.has('company') || initialParams.has('tech')

export default function App() {
  const { visitor, setVisitor } = usePageState()

  useEffect(() => {
    if (linksToExperience) document.getElementById('experience')?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div className="mx-auto flex max-w-[74rem] flex-col gap-10 px-5 pt-6 pb-16 sm:px-8">
      <Header />
      <main className="flex flex-col gap-10">
        <Hero visitor={visitor} onVisitorChange={setVisitor} />
        <div className="flex flex-col gap-6">
          {visitors[visitor].shelves.map((id) => {
            const Shelf = shelfRegistry[id]
            // The key lets React recognise a shelf that moved, so it slides instead of being rebuilt.
            return (
              <ViewTransition key={id}>
                <Shelf />
              </ViewTransition>
            )
          })}
        </div>
      </main>
    </div>
  )
}
