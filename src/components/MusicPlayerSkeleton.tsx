import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function MusicPlayerSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
      <div className="lg:col-span-2">
        <Card className="overflow-hidden shadow-2xl shadow-primary/10 bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-6 md:p-8 flex flex-col items-center justify-center space-y-6">
            <Skeleton className="relative w-full max-w-sm aspect-square rounded-lg" />
            <div className="text-center w-full pt-4 space-y-2">
              <Skeleton className="h-8 w-3/4 mx-auto" />
              <Skeleton className="h-5 w-1/2 mx-auto" />
            </div>
            <div className="w-full max-w-2xl space-y-4">
              <div className="flex items-center gap-4">
                <Skeleton className="h-2 w-10" />
                <Skeleton className="h-2 flex-1" />
                <Skeleton className="h-2 w-10" />
              </div>
              <div className="flex items-center justify-between">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <Skeleton className="h-14 w-14 rounded-full" />
                  <Skeleton className="h-10 w-10 rounded-full" />
                </div>
                <Skeleton className="h-10 w-10 rounded-full" />
              </div>
              <div className="flex items-center gap-2 justify-center pt-2">
                 <Skeleton className="h-5 w-5 rounded-full" />
                 <Skeleton className="h-2 w-32" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <Card className="h-full flex flex-col bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader className="flex-row items-center justify-between">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-10 w-10" />
          </CardHeader>
          <CardContent className="p-2 space-y-1">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
