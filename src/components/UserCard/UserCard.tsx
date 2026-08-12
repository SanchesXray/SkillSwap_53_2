import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import type { UserCardProps, Skill } from '@/shared/types';
import { cn } from '@/shared/lib/utils';
import { getAuthUser } from "@/features/auth/model/authUtils";
import { RegisterRedirectionModal } from '@/components/RegisterRedirectionModal';

type ExtendedUserCardProps = UserCardProps & {
  'data-testid'?: string;
};

export const UserCard: React.FC<ExtendedUserCardProps> = ({
  user,
  onLearnMore,
  className = '',
  onLike,
  'data-testid': dataTestId,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isLiked, setIsLiked] = useState(user.isLiked || false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [likeCount, setLikeCount] = useState(user.likeCount || 0);

  const canTeachSkill = user.skillCanTeach ?? null;
  const wantToLearnSkills = user.subcategoriesWantToLearn ?? [];
  const displaySkills = wantToLearnSkills.slice(0, 2);
  const remainingCount = wantToLearnSkills.length - 2;

  const handleLearnMore = (e: React.MouseEvent) => {
    e.stopPropagation()

    if (onLearnMore && canTeachSkill) {
      onLearnMore(canTeachSkill.id, user.id)
    }
  }

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLoading) return;

    if (!getAuthUser()) {
      setIsAuthModalOpen(true);
      return;
    }

    setIsLoading(true);
    try {
      const newState = !isLiked;
      const newCount = newState ? likeCount + 1 : likeCount - 1;
      setIsLiked(newState);
      setLikeCount(newCount);

      if (onLike) {
        await onLike(user.id, newState);
      }
    } catch (error) {
      setIsLiked(!isLiked);
      console.error('Ошибка лайка:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getSkillColor = (skill: Skill | null): string => {
    if (!skill) return '#6B7280';
    return skill.color || '#6B7280';
  };

  const tagClassName = `
    inline-block truncate rounded-full
    px-3 py-1.5 text-xs font-normal leading-4
    text-[#253017]
  `;

  return (
    <div
      data-testid={dataTestId}
      className={cn(
        `w-[324px] rounded-2xl border border-gray-200 bg-white p-5
         shadow-sm hover:shadow-md transition-all duration-200
         flex flex-col`,
        className,
      )}
    >
      <div className="flex items-start gap-4">
        <img
          src={user.avatarUrl || '/default-avatar.png'}
          alt={user.name}
          className="h-14 w-14 self-center rounded-full object-cover flex-shrink-0"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <button
            onClick={handleLike}
            disabled={isLoading}
            className={`
              flex w-full justify-end items-center gap-1.5 px-2 rounded-lg
              transition-all duration-200
              active:scale-95
              ${isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}
              ${isLoading ? 'opacity-50 pointer-events-none' : ''}
            `}
            aria-label={isLiked ? 'Убрать лайк' : 'Поставить лайк'}
          >
            <Heart
              className={`
                size-5 transition-all duration-200
                ${isLiked ? 'fill-red-500' : ''}
              `}
            />
            <span className="text-sm font-medium tabular-nums text-gray-700">
              {likeCount}
            </span>
          </button>

          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {user.name}
          </h3>
          <p className="text-sm text-gray-500 truncate">
            {user.location}, {user.age}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <p className="py-2 text-sm font-medium text-[#253017]">
          Может научить:
        </p>
        <span
          className={`${tagClassName} max-w-full`}
          style={{
            backgroundColor: getSkillColor(canTeachSkill),
          }}
        >
          {canTeachSkill?.name || 'Не указано'}
        </span>
      </div>

      <div className="mt-3 flex-1">
        <p className="pb-2 text-sm font-medium text-[#253017]">
          Хочет научиться:
        </p>
        <div className="mt-1 flex items-center gap-2">
          {displaySkills.map((skill: Skill) => (
            <span
              key={skill.id}
              className={`${tagClassName} min-w-0`}
              style={{
                backgroundColor: getSkillColor(skill),
              }}
              title={skill.name}
            >
              {skill.name}
            </span>
          ))}
          {remainingCount > 0 && (
            <span className={`${tagClassName} shrink-0 bg-blue-100`}>
              +{remainingCount}
            </span>
          )}
          {wantToLearnSkills.length === 0 && (
            <span className="text-sm text-gray-400">
              Не указано
            </span>
          )}
        </div>
      </div>

      {onLearnMore && (
        <button
          onClick={handleLearnMore}
          disabled={!canTeachSkill}
          title={canTeachSkill ? undefined : 'Пользователь не указал навык'}
          className="
            mt-4 w-full rounded-lg text-gray-900
            bg-[#ABD27A] hover:bg-[#DEEBC5]
            px-4 py-2.5 text-sm font-medium
            transition-colors
            disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#ABD27A]
          "
        >
          Подробнее
        </button>
      )}

      <RegisterRedirectionModal
        open={isAuthModalOpen}
        onOpenChange={setIsAuthModalOpen}
      />
    </div>
  );
};
