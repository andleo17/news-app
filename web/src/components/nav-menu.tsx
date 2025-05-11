import type { GetCategoriesQuery } from "~/gql/graphql";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "./ui/navigation-menu";

type Props = {
  items: GetCategoriesQuery["categories"];
};

export function NavMenu({ items }: Props) {
  return (
    <NavigationMenu>
      <NavigationMenuList className="flex items-center justify-center gap-2 flex-wrap">
        {items
          .filter((item) => item !== null)
          .map((item) => (
            <NavigationMenuItem key={item.slug}>
              <NavigationMenuLink
                href={`/${item.slug}`}
                className="font-bold text-lg"
              >
                {item.name}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
