import type { Person } from '@/lib/types'
import { asset } from '@/lib/site'

export function CommitteeMember({ person }: { person: Person }) {
  const { firstName, lastName, organization, country, imageUrl, link } = person
  const initials = `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()

  const photo = (
    <div className="bg-container relative mb-4 h-36 w-36 overflow-hidden rounded-full shadow-sm ring-1 ring-black/10 transition-transform group-hover:scale-105 group-hover:shadow-lg md:h-40 md:w-40">
      {imageUrl ? (
        <img src={asset(imageUrl)} alt={`${firstName} ${lastName}`} className="h-full w-full object-cover object-[50%_20%]" loading="lazy" />
      ) : (
        <span className="text-container-foreground/50 flex h-full w-full items-center justify-center text-4xl font-bold">
          {initials}
        </span>
      )}
    </div>
  )

  return (
    <div className="group flex flex-col items-center p-4 text-center">
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`${firstName} ${lastName} — profile`}>
          {photo}
        </a>
      ) : (
        photo
      )}
      <h3 className="mb-1 text-lg font-semibold">
        {firstName} {lastName}
      </h3>
      <p className="text-sm text-gray-600">{organization}</p>
      <p className="text-sm text-gray-600">{country}</p>
    </div>
  )
}
