export default function UserSkeleton() {
  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start animate-pulse">
      <div className="flex-shrink-0">
        <div className="bg-zinc-950 border border-zinc-800/50 p-6 w-80 rounded-2xl shadow-2xl">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <div className="size-20 rounded-full bg-zinc-800 ring-2 ring-zinc-800" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-zinc-700 rounded-full border-2 border-zinc-950"></div>
            </div>
            <div className="space-y-1">
              <div className="h-5 w-24 bg-zinc-800 rounded mx-auto" />
              <div className="h-4 w-16 bg-zinc-800 rounded mx-auto" />
            </div>
            <div className="flex items-center gap-6 py-3">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-zinc-800 rounded" />
                <div className="h-4 w-8 bg-zinc-800 rounded" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-zinc-800 rounded" />
                <div className="h-4 w-8 bg-zinc-800 rounded" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-zinc-800 rounded" />
                <div className="h-4 w-8 bg-zinc-800 rounded" />
              </div>
            </div>
            <div className="h-4 w-40 bg-zinc-800 rounded mx-auto" />
            <div className="flex flex-col gap-2 w-full">
              <div className="h-8 w-full bg-zinc-800 rounded" />
              <div className="h-8 w-full bg-zinc-800 rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
