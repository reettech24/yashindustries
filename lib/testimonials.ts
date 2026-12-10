export type Testimonial = { quote: string; name: string; role: string };

/**
 * Real customer quotes only, used with the customer's permission. The section stays hidden while this is empty.
 * Example entry: { quote: "Their exact words", name: "Full name", role: "Role, Company, City" }
 */
export const testimonials: Testimonial[] = [];
