import { Fragment } from 'react'
import { CompanyButton } from '../components/CompanyButton'
import { CompanyPanel } from '../components/CompanyPanel'
import { ShelfHeading } from '../components/ShelfHeading'
import { companies } from '../content/experience'
import { usePageState } from '../state/usePageState'

export function ExperienceShelf() {
  const { company: openId, tech, setTech } = usePageState()

  return (
    <section id="experience" className="flex scroll-mt-6 flex-col gap-4">
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <ShelfHeading>How I got here</ShelfHeading>
        <div role="status" className="flex flex-wrap items-center gap-3">
          {tech ? (
            <>
              <span>
                Showing where I used <strong>{tech}</strong>
              </span>
              <button
                type="button"
                onClick={() => setTech(null)}
                className="min-h-11 cursor-pointer rounded-full border-2 border-ink px-4 font-semibold hover:bg-haze"
              >
                Show everything
              </button>
            </>
          ) : (
            <span>Pick a company to see what I did there.</span>
          )}
        </div>
      </div>

      {/*
        In the markup each panel follows its own button, so on a phone it opens right below it.
        On wider screens the grid puts the three buttons in the first row and the panel in the second.
      */}
      <div className="grid gap-3 md:grid-cols-3 md:gap-y-4">
        {companies.map((company) => {
          const panelId = `company-${company.id}`
          return (
            <Fragment key={company.id}>
              <h3 className="flex md:row-start-1">
                <CompanyButton company={company} panelId={panelId} />
              </h3>
              {company.id === openId && (
                <div className="md:col-span-3 md:row-start-2">
                  <CompanyPanel company={company} id={panelId} />
                </div>
              )}
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}
