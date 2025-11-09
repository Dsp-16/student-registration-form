import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const studentSchema = z.object({
  full_name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name too long"),
  email: z.string().trim().email("Invalid email address").max(255, "Email too long"),
  phone: z.string().trim().min(10, "Phone must be at least 10 digits").max(15, "Phone too long"),
  date_of_birth: z.string().min(1, "Date of birth is required"),
  course: z.string().trim().min(2, "Course is required").max(100, "Course name too long"),
  address: z.string().trim().min(5, "Address is required").max(500, "Address too long"),
});

type StudentFormData = z.infer<typeof studentSchema>;

interface StudentFormProps {
  onSuccess?: () => void;
  editData?: any;
  onCancel?: () => void;
}

export const StudentForm = ({ onSuccess, editData, onCancel }: StudentFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
    defaultValues: editData ? {
      full_name: editData.full_name || "",
      email: editData.email || "",
      phone: editData.phone || "",
      date_of_birth: editData.date_of_birth || "",
      course: editData.course || "",
      address: editData.address || "",
    } : {
      full_name: "",
      email: "",
      phone: "",
      date_of_birth: "",
      course: "",
      address: "",
    },
  });

  const onSubmit = async (data: StudentFormData) => {
    setIsSubmitting(true);
    try {
      if (editData) {
        // Update existing student
        const { error } = await supabase
          .from("students")
          .update(data)
          .eq("id", editData.id);

        if (error) throw error;
        toast.success("Student updated successfully!");
      } else {
        // Generate student ID and create new student
        const { data: idData, error: idError } = await supabase
          .rpc("generate_student_id");

        if (idError) throw idError;

        const { error } = await supabase
          .from("students")
          .insert({
            full_name: data.full_name,
            email: data.email,
            phone: data.phone,
            date_of_birth: data.date_of_birth,
            course: data.course,
            address: data.address,
            student_id: idData as string,
          });

        if (error) throw error;
        toast.success("Student registered successfully!");
        form.reset();
      }
      onSuccess?.();
    } catch (error: any) {
      console.error("Error:", error);
      if (error.message?.includes("duplicate")) {
        toast.error("A student with this email already exists");
      } else {
        toast.error("Failed to save student. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="full_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="john@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="+1234567890" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="date_of_birth"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date of Birth</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="course"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Course/Program</FormLabel>
                <FormControl>
                  <Input placeholder="Computer Science" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="123 Main St, City, State, ZIP" 
                  className="resize-none"
                  rows={3}
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-3 justify-end">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          )}
          <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {editData ? "Updating..." : "Submitting..."}
              </>
            ) : (
              editData ? "Update Student" : "Register Student"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
};
