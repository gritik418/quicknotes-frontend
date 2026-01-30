import z from "zod";

export const CreateNoteSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required.")
    .max(100, "Title can't exceed 100 characters."),
  content: z
    .string()
    .min(1, "Content is required.")
    .max(5000, "Content can't exceed 5000 characters."),
});

export type CreateNoteInput = z.infer<typeof CreateNoteSchema>;

export const UpdateNoteSchema = CreateNoteSchema.partial();

export type UpdateNoteInput = z.infer<typeof UpdateNoteSchema>;
