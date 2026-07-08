import { db } from "@/server/db";
import type { ContactInput } from "@/lib/validation/contact";

export const contactRepository = {
  create(input: ContactInput) {
    return db.contactRequest.create({ data: input });
  },
};
