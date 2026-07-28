"use client"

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

export function HeaderNav({ className }: { className?: string }) {
  const dispatch = useAppDispatch();
    React.useEffect(() => {
      dispatch(getCategories());
      dispatch(getSubCategories());
    },[dispatch])
    const categories = useAppSelector(selectCategories);

  return (
    <NavigationMenu className={clsx("text-body font-normal", className)}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink className={clsx(navigationMenuTriggerStyle(), "hidden md:flex")} render={<Link to="/">О проекте</Link>} />
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Все навыки</NavigationMenuTrigger>
          <NavigationMenuContent >
            <div className='grid grid-cols-2 gap-10 p-15'>
              {categories.map((category) => <CategoryBlock key={category.id} category={category}></CategoryBlock>)}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

      </NavigationMenuList>
    </NavigationMenu>
  )
}
