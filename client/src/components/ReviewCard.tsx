import { Star } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { type Review } from "@shared/schema";
import { format } from "date-fns";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  // Generate initials
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="h-full border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <Avatar className="h-10 w-10 bg-slate-100 text-slate-600 font-bold">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="font-semibold text-slate-900 text-sm">{review.name}</span>
          <span className="text-xs text-slate-500">
            {format(new Date(review.date), "MMM d, yyyy")}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex mb-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < review.rating ? "fill-accent text-accent" : "text-slate-200"
              }`}
            />
          ))}
        </div>
        <p className="text-slate-600 text-sm leading-relaxed italic">"{review.text}"</p>
      </CardContent>
    </Card>
  );
}
