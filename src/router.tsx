import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { previewPathRewrite } from "@/lib/preview-path-prefix";
import { AppErrorComponent } from "@/lib/error-component";
import { NotFoundPage } from "@/components/site/not-found";

export function getRouter() {
  return createRouter({
    routeTree,
    rewrite: previewPathRewrite(),
    defaultErrorComponent: AppErrorComponent,
    defaultNotFoundComponent: NotFoundPage,
  });
}
