"use client"

import * as React from "react"
import { Link } from 'react-router-dom';
import businessIcon from "@/shared/assets/icons/nav-icons/business-icon.svg"
import languagesIcon from "@/shared/assets/icons/nav-icons/languages-icon.svg"
import homeIcon from "@/shared/assets/icons/nav-icons/home-icon.svg"
import creativityIcon from "@/shared/assets/icons/nav-icons/creativity-icon.svg"
import educationIcon from "@/shared/assets/icons/nav-icons/education-icon.svg"
import healthIcon from "@/shared/assets/icons/nav-icons/health-icon.svg"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/shared/ui/navigation-menu"
import clsx from "clsx";


const categories: { title: string; icon: string; href: string; subcategories?: { title: string; href: string }[]; }[] = [
  {
    title: "Бизнес и карьера",
    icon: businessIcon,
    href: "/",
    subcategories: [
      {
        title: "Управление командой",
        href: "/",
      },
      {
        title: "Маркетинг и реклама",
        href: "/",
      },
      {
        title: "Продажи и переговоры",
        href: "/",
      },
      {
        title: "Личный бренд",
        href: "/",
      },
      {
        title: "Резюме и собеседование",
        href: "/",
      },
      {
        title: "Тайм-менеджмент",
        href: "/",
      },
      {
        title: "Проектное управление",
        href: "/",
      },
      {
        title: "Предпринимательство",
        href: "/",
      },
    ]
  },
  {
    title: "Иностранные языки",
    icon: languagesIcon,
    href: "/docs/primitives/hover-card",
    subcategories: [
      {
        title: "Английский",
        href: "/",
      },
      {
        title: "Французский",
        href: "/",
      },
      {
        title: "Испанский",
        href: "/",
      },
      {
        title: "Немецкий",
        href: "/",
      },
      {
        title: "Китайский",
        href: "/",
      },
      {
        title: "Японский",
        href: "/",
      },
      {
        title: "Подготовка к экзаменам (IELTS, TOEFL)",
        href: "/",
      },
    ]
  },
  {
    title: "Дом и уют",
    icon: homeIcon,
    href: "/",
    subcategories: [
      {
        title: "Уборка и организация",
        href: "/",
      },
      {
        title: "Домашние финансы",
        href: "/",
      },
      {
        title: "Приготовление еды",
        href: "/",
      },
      {
        title: "Домашние растения",
        href: "/",
      },
      {
        title: "Ремонт",
        href: "/",
      },
      {
        title: "Хранение вещей",
        href: "/",
      },
    ]
  },
  {
    title: "Творчество и искусство",
    icon: creativityIcon,
    href: "/",
    subcategories: [
      {
        title: "Рисование и иллюстрация",
        href: "/",
      },
      {
        title: "Фотография",
        href: "/",
      },
      {
        title: "Видеомонтаж",
        href: "/",
      },
      {
        title: "Музыка и звук",
        href: "/",
      },
      {
        title: "Актёрское мастерство",
        href: "/",
      },
      {
        title: "Креативное письмо",
        href: "/",
      },
      {
        title: "Арт-терапия",
        href: "/",
      },
      {
        title: "Декор и DIY",
        href: "/",
      },
    ]
  },
  {
    title: "Образование и развитие",
    icon: educationIcon,
    href: "/",
    subcategories: [
      {
        title: "Личностное развитие",
        href: "/",
      },
      {
        title: "Навыки обучения",
        href: "/",
      },
      {
        title: "Когнитивные техники",
        href: "/",
      },
      {
        title: "Скорочтение",
        href: "/",
      },
      {
        title: "Навыки преподавания",
        href: "/",
      },
      {
        title: "Коучинг",
        href: "/",
      },
    ]
  },
  {
    title: "Здоровье и лайфстайл",
    icon: healthIcon,
    href: "/",
    subcategories: [
      {
        title: "Йога и медитация",
        href: "/",
      },
      {
        title: "Питание и ЗОЖ",
        href: "/",
      },
      {
        title: "Ментальное здоровье",
        href: "/",
      },
      {
        title: "Осознанность",
        href: "/",
      },
      {
        title: "Физические тренировки",
        href: "/",
      },
      {
        title: "Сон и восстановление",
        href: "/",
      },
      {
        title: "Баланс жизни и работы",
        href: "/",
      },
    ]
  },
]

export function HeaderNav({ className }: { className?: string }) {
  return (
    <NavigationMenu className={clsx("text-body font-normal", className)}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink className={clsx(navigationMenuTriggerStyle(), "hidden md:flex")} render={<Link to="/">О проекте</Link>} />
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Все навыки</NavigationMenuTrigger>
          <NavigationMenuContent >
            <ul className="grid w-[800px] gap-2 md:w-[900px] md:grid-cols-2 lg:w-[1100px]">
              {categories.map((category) => (
                <ListItem
                  key={category.title}
                  title={category.title}
                  href={category.href}
                  icon={category.icon}
                >
                  {category.subcategories && (
                    <ul className="flex flex-col gap-[12px]">
                      {category.subcategories.map((subcategory) => (
                        <li key={subcategory.title}>
                          <Link to={subcategory.href} className="text-sm text-muted-foreground hover:text-foreground" >
                            {subcategory.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

      </NavigationMenuList>
    </NavigationMenu>
  )
}

function ListItem({
  title,
  children,
  href,
  icon,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string, icon: string }) {
  // return (
  //   <li {...props}>
  //     <NavigationMenuLink render={<Link to={href} className="hover:bg-white">
  //       <div className="grid grid-cols-[2.5rem_1fr] gap-x-2 gap-y-2 text-sm">
  //         {icon && (
  //           <img src={icon} alt="" className="col-start-1 row-start-1 size-10 shrink-0" aria-hidden="true" />
  //         )}
  //         <div className="col-start-2 row-start-1 self-center leading-none font-normal">
  //           {title}
  //         </div>

  //         {children && (
  //           <div className="col-start-2 row-start-2 line-clamp-2 text-muted-foreground ">
  //             {children}
  //           </div>
  //         )}
  //       </div>
  //     </Link>} />
  //   </li>
  // )

  return (
    <li {...props} className="grid grid-cols-[2.5rem_1fr] gap-x-2 gap-y-2 text-sm">
      <NavigationMenuLink
        className="col-span-2 grid grid-cols-[2.5rem_1fr] items-center gap-x-2 hover:bg-white"
        render={
          <Link to={href}>
            {icon && (
              <img
                src={icon}
                alt=""
                className="size-10 shrink-0"
                aria-hidden="true"
              />
            )}
            <span className="leading-none font-normal">{title}</span>
          </Link>
        }
      />

      {children && (
        <div className="col-start-2 line-clamp-2 text-muted-foreground">
          {children}
        </div>
      )}
    </li>
  )
}
