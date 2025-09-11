export default function RepositorioSkeleton() {
    return (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 animate-pulse">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-800 rounded-lg">
                        <div className="w-5 h-5 bg-zinc-700 rounded" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <div className="h-5 w-32 bg-zinc-700 rounded" />
                            <div className="h-5 w-16 bg-zinc-800 rounded" />
                            <div className="h-5 w-12 bg-zinc-800 rounded" />
                            <div className="h-5 w-12 bg-zinc-800 rounded" />
                        </div>
                        <div className="h-4 w-48 bg-zinc-800 rounded mt-2" />
                    </div>
                </div>
                <div className="p-2 bg-zinc-800 rounded-lg">
                    <div className="w-5 h-5 bg-zinc-700 rounded" />
                </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
                <div className="h-5 w-16 bg-zinc-800 rounded" />
                <div className="h-5 w-16 bg-zinc-800 rounded" />
                <div className="h-5 w-16 bg-zinc-800 rounded" />
                <div className="h-5 w-10 bg-zinc-900 rounded" />
            </div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-zinc-700" />
                        <div className="h-4 w-12 bg-zinc-800 rounded" />
                    </div>
                    <div className="h-4 w-8 bg-zinc-800 rounded" />
                    <div className="h-4 w-8 bg-zinc-800 rounded" />
                    <div className="h-4 w-8 bg-zinc-800 rounded" />
                </div>
                <div className="h-4 w-24 bg-zinc-800 rounded" />
            </div>
            <div className="h-8 w-40 mt-5 bg-zinc-800 rounded" />
        </div>
    );
}
