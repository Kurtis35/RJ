import { useMutation } from "@tanstack/react-query";
import { type ContactFormData } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useContact() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: ContactFormData) => {
      // Simulate API call for pure frontend (Netlify ready)
      console.log("Contact form submitted (Simulation):", data);
      return new Promise((resolve) => setTimeout(resolve, 800));
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Sent!",
        description: "We'll get back to you shortly.",
      });
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try calling us directly.",
      });
    },
  });
}
