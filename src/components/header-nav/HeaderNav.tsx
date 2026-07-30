'use client'

import * as React from 'react'
import { Link } from 'react-router-dom'
import clsx from 'clsx'

import { headerNavCategories } from './header-nav.data'

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/shared/ui/navigation-menu'

export function HeaderNav({ className }: { className?: string }) {
  return (
    <NavigationMenu className={clsx('text-body font-normal', className)}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink
            className={clsx(navigationMenuTriggerStyle(), 'hidden md:flex')}
            render={<Link to="/">О проекте</Link>}
          />
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Все навыки</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[800px] gap-2 md:w-[900px] md:grid-cols-2 lg:w-[1100px]">
              {headerNavCategories.map((category) => (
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
                          <Link
                            to={subcategory.href}
                            className="text-sm text-muted-foreground hover:text-foreground"
                          >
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
}: React.ComponentPropsWithoutRef<'li'> & { href: string; icon: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink
        className="bg-transparent"
        render={
          <Link
            to={href}
            className="block rounded-lg bg-transparent outline-none hover:bg-transparent focus:bg-transparent focus:outline-none focus:ring-0 focus-visible:bg-transparent focus-visible:outline-none focus-visible:ring-0"
          >
            <div className="grid grid-cols-[2.5rem_1fr] gap-x-2 gap-y-2 text-sm">
              {icon && (
                <img
                  src={icon}
                  alt=""
                  className="col-start-1 row-start-1 size-10 shrink-0"
                  aria-hidden="true"
                />
              )}

              <div className="col-start-2 row-start-1 self-center leading-none font-normal">
                {title}
              </div>

              {children && (
                <div className="col-start-2 row-start-2 line-clamp-2 text-muted-foreground">
                  {children}
                </div>
              )}
            </div>
          </Link>
        }
      />
    </li>
  )
}
