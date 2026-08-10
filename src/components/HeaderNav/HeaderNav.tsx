'use client'

import * as React from "react"
import { Link } from 'react-router-dom';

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
import { getSubCategories } from "@/entities/subCategories/model/subCategoriesSlice";
import { CategoryBlock } from "../category-block";
import {UserProfile} from '../../entities/user/ui/UserProfile';
import { CategoryBlock } from "../CategoryBlock";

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
            {/* {<ul className="grid w-[800px] gap-2 md:w-[900px] md:grid-cols-2 lg:w-[1100px]">
            <ul className="grid w-[800px] gap-2 p-4 md:w-[900px] md:grid-cols-2 lg:w-[1100px]">
              {categories.map((category) => (
                <li key={`categories-in-nav-${category.id}`}>
                  <CategoryBlock category={category} />
                </li>
              ))}
            </ul>} */}
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <UserProfile/>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
