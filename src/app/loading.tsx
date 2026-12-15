import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container-shell py-12" role="status" aria-label="Chargement">
      <div className="flex flex-col gap-8">
        <Skeleton className="h-4 w-52" />
        <div className="flex flex-col gap-3">
          <Skeleton className="h-12 w-2/3 max-w-md" />
          <Skeleton className="h-4 w-full max-w-lg" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="flex flex-col gap-3 border border-border bg-surface p-3">
              <Skeleton className="aspect-[4/3] w-full" />
              <Skeleton className="h-3 w-1/3" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-5 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
