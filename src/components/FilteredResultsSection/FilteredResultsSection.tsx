import { CatalogSection, CatalogUser } from '@/components/CatalogSection'

type TFilteredResultsProps = {
  filteredUsers: CatalogUser[]
  onCardClick: (skillId: string, authorId: string) => void
  onLike: (userId: string, isLiked: boolean) => Promise<void>
  sort: 'new' | 'old'
  onSortToggle: () => void
}

export function FilteredResultsSection({
  filteredUsers,
  onCardClick,
  onLike,
  sort,
  onSortToggle,
}: TFilteredResultsProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2>{`Подходящие предложения: ${filteredUsers.length}`}</h2>
        <button type="button" className="flex bg-[var(--card)] gap-1 py-2 px-4 rounded-lg" onClick={onSortToggle}>
          {sort === 'new' ? 'Сначала новые' : 'Сначала старые'}{' '}
          <img src={`${import.meta.env.BASE_URL}assets/sorting/sorting.svg`}/>
        </button>
      </div>
      <CatalogSection
        title=""
        users={filteredUsers}
        visibleCount={filteredUsers.length}
        onCardClick={onCardClick}
        onLike={onLike}
      />
    </div>
  )
}
