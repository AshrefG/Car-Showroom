import { contactRepository } from "@/server/repositories/contact.repository";
import type { ContactInput } from "@/lib/validation/contact";

export const contactService = {
  async submit(input: ContactInput) {
    const request = await contactRepository.create(input);
    return { id: request.id };
  },
};
