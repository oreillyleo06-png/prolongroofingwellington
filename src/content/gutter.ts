// Darryl's gutter cleaning photos and testimonial.
// Sections that use these only appear on the site once they're filled in.

export type JobPhoto = {
  /** Import the image at the top of this file, e.g. import before1 from "@/assets/gutter/before-1.webp" */
  src: string;
  /** Describe what the photo shows, for screen readers and Google Images. */
  alt: string;
  caption?: string;
};

// TODO (Darryl's photos): add them here once they arrive.
export const gutterPhotos: JobPhoto[] = [];

export type Testimonial = { quote: string; name: string; suburb?: string };

// TODO (Darryl's testimonial): add it here once the customer agrees to their first name and suburb being shown.
export const gutterTestimonial: Testimonial | null = null;
