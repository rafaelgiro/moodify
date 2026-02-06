import { cn, Input } from "@demo/ui";
import { SendHorizontal } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { MoodifyRequest } from "@demo/types";
import { useMood } from "../../../../store/store";
import { MoodSelector } from "./mood-selector";

const formSchema = z.object({
  message: z.string().min(1, "Please type a message"),
});

type FormValues = z.infer<typeof formSchema>;

type FormProps = {
  onSubmit(params: MoodifyRequest): Promise<unknown>;
};

export function Form({ onSubmit }: FormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    } as FormValues,
  });
  const { mood } = useMood();

  const submit = (data: FormValues) => {
    if (!mood) return;
    onSubmit({ message: data.message, mood });
  };

  return (
    <form onSubmit={handleSubmit(submit)}>
      <div className="flex flex-col items-center space-y-2">
        <MoodSelector />
        <div className="flex flex-col space-y-2 w-full">
          <div className="relative w-full">
            <Input
              {...register("message")}
              disabled={!mood}
              placeholder="Type your message"
              autoComplete="off"
            />
            <button type="submit" disabled={!mood}>
              <SendHorizontal
                className={cn(
                  "absolute right-2 top-1/2 -translate-y-1/2 text-foreground",
                  !mood && "text-muted-foreground",
                )}
              />
            </button>
          </div>
          <p className="text-sm text-red-500 h-5">{errors.message?.message}</p>
        </div>
      </div>
    </form>
  );
}
