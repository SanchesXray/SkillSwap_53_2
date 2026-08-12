import type { Skill, User } from '@/shared/types'

interface AuthorCardProps {
  author: User
  skills: Skill[]
}

const TAG_CLASS =
  'inline-block max-w-full truncate rounded-full px-3 py-1.5 text-caption font-normal text-[#253017]'

const getSkillColor = (skill: Skill): string => skill.color || '#6B7280'

const SkillTags = ({ title, skills }: { title: string; skills: Skill[] }) => (
  <div className="flex flex-col gap-3.5">
    <h4 className="leading-[150%] tracking-[0.02em]">{title}</h4>

    {skills.length === 0 ? (
      <span className="text-sm text-gray-400">Не указано</span>
    ) : (
      <div className="flex flex-wrap items-center gap-2">
        {skills.map((skill) => (
          <span
            key={skill.id}
            className={TAG_CLASS}
            style={{ backgroundColor: getSkillColor(skill) }}
            title={skill.name}
          >
            {skill.name}
          </span>
        ))}
      </div>
    )}
  </div>
)

export const AuthorCard = ({ author, skills }: AuthorCardProps) => {
  const teachSkills = skills.filter((skill) => skill.type === 'teach')
  const learnSkills = skills.filter((skill) => skill.type === 'learn')

  return (
    <div className="flex h-full w-full flex-col gap-6 rounded-radius-lg bg-[var(--card)] p-6">
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-4">
          {author.avatarUrl ? (
            <img
              src={author.avatarUrl}
              alt={`Аватар пользователя ${author.name}`}
              className="h-18 w-18 shrink-0 rounded-full object-cover"
            />
          ) : null}

          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="truncate leading-[117%] tracking-[-0.01em]">{author.name}</h2>
            <p className="text-caption text-[var(--color-caption)] tracking-[0.02em]">
              {author.location}, {author.age}
            </p>
          </div>
        </div>

        {author.aboutMe && (
          <p className="leading-[150%] tracking-[0.02em]">{author.aboutMe}</p>
        )}
      </div>

      <SkillTags title="Может научить" skills={teachSkills} />
      <SkillTags title="Хочет научиться" skills={learnSkills} />
    </div>
  )
}
