import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertQuoteSchema } from "@shared/schema";
import type { InsertQuote } from "@shared/schema";
import { z } from "zod";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

const quoteFormSchema = insertQuoteSchema.extend({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Please enter a valid email address"),
  customerPhone: z.string().min(10, "Please enter a valid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type QuoteFormData = z.infer<typeof quoteFormSchema>;

export function QuoteModal({ isOpen, onClose, productName }: QuoteModalProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      customDescription: productName || "",
      message: "",
    },
  });

  const createQuoteMutation = useMutation({
    mutationFn: async (data: InsertQuote) => {
      const response = await apiRequest("POST", "/api/quotes", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/quotes"] });
      toast({
        title: "Quote Request Sent!",
        description: "We'll get back to you within 24 hours with pricing information.",
      });
      form.reset();
      onClose();
    },
    onError: (error) => {
      console.error("Error creating quote:", error);
      toast({
        title: "Error",
        description: "Failed to send quote request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: QuoteFormData) => {
    createQuoteMutation.mutate(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-quote">
        <DialogHeader>
          <DialogTitle className="text-xl font-display font-bold text-etsy-black">
            {t("getQuote")}
          </DialogTitle>
          <DialogDescription className="text-etsy-grey">
            Fill out this form and we'll get back to you with pricing information within 24 hours.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="customerName" className="text-sm font-medium text-etsy-black">
              Full Name *
            </Label>
            <Input
              id="customerName"
              {...form.register("customerName")}
              placeholder="Enter your full name"
              className="border-gray-200"
              data-testid="input-customer-name"
            />
            {form.formState.errors.customerName && (
              <p className="text-sm text-red-500">
                {form.formState.errors.customerName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="customerEmail" className="text-sm font-medium text-etsy-black">
              Email Address *
            </Label>
            <Input
              id="customerEmail"
              type="email"
              {...form.register("customerEmail")}
              placeholder="Enter your email address"
              className="border-gray-200"
              data-testid="input-customer-email"
            />
            {form.formState.errors.customerEmail && (
              <p className="text-sm text-red-500">
                {form.formState.errors.customerEmail.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="customerPhone" className="text-sm font-medium text-etsy-black">
              Phone Number *
            </Label>
            <Input
              id="customerPhone"
              {...form.register("customerPhone")}
              placeholder="Enter your phone number"
              className="border-gray-200"
              data-testid="input-customer-phone"
            />
            {form.formState.errors.customerPhone && (
              <p className="text-sm text-red-500">
                {form.formState.errors.customerPhone.message}
              </p>
            )}
          </div>

          {productName && (
            <div className="space-y-2">
              <Label htmlFor="customDescription" className="text-sm font-medium text-etsy-black">
                Product/Service
              </Label>
              <Input
                id="customDescription"
                {...form.register("customDescription")}
                placeholder="Product or custom request details"
                className="border-gray-200"
                data-testid="input-custom-description"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="message" className="text-sm font-medium text-etsy-black">
              Message *
            </Label>
            <Textarea
              id="message"
              {...form.register("message")}
              placeholder="Please describe what you're looking for, any specific requirements, or questions you have..."
              rows={4}
              className="border-gray-200"
              data-testid="textarea-message"
            />
            {form.formState.errors.message && (
              <p className="text-sm text-red-500">
                {form.formState.errors.message.message}
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createQuoteMutation.isPending}
              className="flex-1 bg-etsy-orange text-white hover:bg-orange-600 btn-etsy-primary"
              data-testid="button-submit-quote"
            >
              {createQuoteMutation.isPending ? "Sending..." : "Send Quote Request"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
