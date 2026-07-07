export interface Testimonial {
  id: string;
  name: string;
  role: string;
  institute: string;
  country: string;
  quote: string;
  avatarSeq: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t-001",
    name: "Dr. Sophie Laurent",
    role: "Medical Director",
    institute: "Clinique Dermatologique Montaigne",
    country: "France",
    quote: "Working with Trandmi feels like a genuine partnership. Their formulations have become an essential part of our post-procedure care — the quality and consistency give us complete confidence.",
    avatarSeq: "warm-testimonial-01",
  },
  {
    id: "t-002",
    name: "Dr. Marco Bellini",
    role: "Head Dermatologist",
    institute: "Istituto Dermoclinico Milano",
    country: "Italy",
    quote: "We spent a long time searching for a Korean skincare partner that felt right — one that shared our values around ingredient quality and thoughtful formulation. Trandmi was worth the wait.",
    avatarSeq: "warm-testimonial-02",
  },
  {
    id: "t-003",
    name: "Dr. Anna Weber",
    role: "Clinic Owner",
    institute: "Hautmedizin Berlin",
    country: "Germany",
    quote: "The Skincare Pro line has quietly transformed our in-clinic approach. Our patients notice the difference — and so do we. It is rare to find products made with this level of care.",
    avatarSeq: "warm-testimonial-03",
  },
];