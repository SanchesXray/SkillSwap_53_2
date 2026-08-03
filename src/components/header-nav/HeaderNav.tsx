'use client'

import * as React from "react"
import { Link } from 'react-router-dom';
const businessIcon = "/assets/nav-icons/business-icon.svg";
const languagesIcon = "/assets/nav-icons/languages-icon.svg";
const homeIcon = "/assets/nav-icons/home-icon.svg";
const creativityIcon = "/assets/nav-icons/creativity-icon.svg";
const educationIcon = "/assets/nav-icons/education-icon.svg";
const healthIcon = "/assets/nav-icons/health-icon.svg";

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
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { getCategories, selectCategories } from "@/entities/categories/model/categoriesSlice";
import { CategoryBlock } from "../category-block";

export function HeaderNav({ className }: { className?: string }) {
  const dispatch = useAppDispatch();
    React.useEffect(() => {
      dispatch(getCategories());
    },[dispatch])
    const categories = useAppSelector(selectCategories);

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
            <ul className="grid w-[800px] gap-2 p-4 md:w-[900px] md:grid-cols-2 lg:w-[1100px]">
              {categories.map((category) => (
                <li key={`categories-in-nav-${category.id}`}>
                  <CategoryBlock category={category} />
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
