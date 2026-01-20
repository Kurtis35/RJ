import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Star, MessageSquarePlus } from "lucide-react";
import { motion } from "framer-motion";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { ReviewCard } from "@/components/ReviewCard";
import { useReviews } from "@/hooks/use-reviews";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

// Schema for the review form
const reviewFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  rating: z.coerce.number().min(1).max(6),
  text: z.string().min(10, "Please write at least 10 characters"),
});

type ReviewFormData = z.infer<typeof reviewFormSchema>;

export default function Reviews() {
  const { reviews, addReview, stats } = useReviews();
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<ReviewFormData>({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: {
      name: "",
      rating: 6,
      text: "",
    },
  });

  const onSubmit = (data: ReviewFormData) => {
    // Simple duplicate check
    const isDuplicate = reviews.some(
      r => r.name.toLowerCase() === data.name.toLowerCase() && r.text.includes(data.text.substring(0, 10))
    );

    if (isDuplicate) {
      toast({
        variant: "destructive",
        title: "Review already exists",
        description: "It looks like you've already submitted this review.",
      });
      return;
    }

    addReview(data);
    setOpen(false);
    toast({
      title: "Review Submitted",
      description: "Thank you for your feedback!",
    });
    form.reset();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO 
        title="Customer Reviews" 
        description="Read reviews from our happy customers. RJ Master Plumbing prides itself on 6-star service delivery."
      />
      <Header />
      
      <main className="flex-grow bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div>
              <h1 className="text-4xl font-display font-bold text-slate-900 mb-2">Customer Reviews</h1>
              <p className="text-slate-600">See why Western Cape locals trust us with their homes.</p>
              
              <div className="flex items-center gap-4 mt-6 p-4 bg-white rounded-lg shadow-sm border border-slate-100 w-fit">
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-slate-900">{stats.average}</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wide">Average</span>
                </div>
                <div className="h-10 w-px bg-slate-200"></div>
                <div className="flex gap-1">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < Math.round(Number(stats.average)) ? "fill-accent text-accent" : "text-slate-200"}`} />
                  ))}
                </div>
                <div className="h-10 w-px bg-slate-200"></div>
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-slate-900">{stats.total}</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wide">Reviews</span>
                </div>
              </div>
              
              <p className="text-xs text-slate-400 mt-2">* Website reviews — not Google reviews</p>
            </div>

            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white gap-2">
                  <MessageSquarePlus className="h-5 w-5" /> Write a Review
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Share your experience</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="rating"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Rating (1-6)</FormLabel>
                          <FormControl>
                            <div className="flex gap-2">
                              {[1, 2, 3, 4, 5, 6].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => field.onChange(star)}
                                  className="focus:outline-none transition-transform hover:scale-110"
                                >
                                  <Star
                                    className={`h-6 w-6 ${
                                      star <= field.value ? "fill-accent text-accent" : "text-slate-200"
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="text"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Review</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about the service..." 
                              className="resize-none" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90">Submit Review</Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <ReviewCard review={review} />
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
