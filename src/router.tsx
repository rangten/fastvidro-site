import { QueryClient } from "@tanstack/react-query";
import { createRouter, type AnyRoute, type AnyRouteMatch } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { DEFAULT_SOCIAL_IMAGE } from "./lib/social-image";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  // Apply defaults on content leaves, never on a parent that could override a cover.
  for (const route of Object.values(router.routesById)) {
    if (route.id === "__root__" || route.children?.length) continue;
    const originalHead = route.options.head;
    route.update({
      head: async (context: Parameters<NonNullable<AnyRoute["options"]["head"]>>[0]) => {
        const head = await originalHead?.(context);
        const meta: NonNullable<AnyRouteMatch["meta"]> = head?.meta ?? [];
        const ogImage = meta.find((tag) => tag && "property" in tag && tag.property === "og:image");
        const twitterImage = meta.find((tag) => tag && "name" in tag && tag.name === "twitter:image");
        const image = ogImage && "content" in ogImage && typeof ogImage.content === "string"
          ? ogImage.content
          : DEFAULT_SOCIAL_IMAGE;
        return {
          ...head,
          meta: [
            ...meta,
            ...(!ogImage ? [{ property: "og:image", content: image }] : []),
            ...(!twitterImage ? [{ name: "twitter:image", content: image }] : []),
          ],
        };
      },
    });
  }

  return router;
};
