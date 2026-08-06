import { ProductTestimonial } from "@/data/products";

export const DEFAULT_TELUGU_TESTIMONIALS: ProductTestimonial[] = [
  {
    name: "వెంకటేశ్వరరావు",
    location: "గుంటూరు, ఆంధ్రప్రదేశ్",
    message: "ఈ యంత్రం వల్ల పని సమయం చాలా తగ్గింది. పనితీరు బాగుంది, సర్వీస్ కూడా వెంటనే అందించారు.",
    rating: 5,
  },
  {
    name: "రామకృష్ణ",
    location: "కృష్ణా జిల్లా, ఆంధ్రప్రదేశ్",
    message: "మా పొలానికి చాలా ఉపయోగకరంగా ఉంది. వాడటం సులభం, నిర్మాణ నాణ్యత బలంగా ఉంది.",
    rating: 5,
  },
  {
    name: "సుబ్బారెడ్డి",
    location: "కర్నూలు, ఆంధ్రప్రదేశ్",
    message: "తక్కువ సమయంలో ఎక్కువ పని పూర్తవుతోంది. అన్నపూర్ణ అగ్రో బృందం ఇచ్చిన సహాయం చాలా మంచిది.",
    rating: 4,
  },
  {
    name: "నాగేశ్వరరావు",
    location: "తూర్పు గోదావరి, ఆంధ్రప్రదేశ్",
    message: "పంట పనుల్లో ఖర్చు మరియు శ్రమ రెండూ తగ్గాయి. ఇతర రైతులకు కూడా తప్పకుండా సూచిస్తాను.",
    rating: 5,
  },
];

export const createDefaultTestimonials = () =>
  DEFAULT_TELUGU_TESTIMONIALS.map((testimonial) => ({ ...testimonial }));
