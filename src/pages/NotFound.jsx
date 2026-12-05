import { EmptyState } from "../components/Common";

export default function NotFound() {
  return (
    <main>
      <EmptyState icon="search" title="Page not found" text="The page you are looking for doesn't exist or has moved." actionTo="/" actionLabel="Go home" />
    </main>
  );
}
