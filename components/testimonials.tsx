import Image, { StaticImageData } from "next/image";
import TestimonialImg01 from "@/public/images/testimonial-01.jpg";
import TestimonialImg02 from "@/public/images/testimonial-02.jpg";
import TestimonialImg03 from "@/public/images/testimonial-03.jpg";
import ClientImg04 from "@/public/images/client-logo-04.svg";
import ClientImg05 from "@/public/images/client-logo-05.svg";
import ClientImg06 from "@/public/images/client-logo-06.svg";

const testimonials = [
  {
    img: TestimonialImg01,
    clientImg: ClientImg04,
    name: "Sarah Mitchell",
    company: "TechStart Inc.",
    role: "CEO",
    content:
      "Nautilus Software Labs delivered an exceptional custom software solution that transformed our operations. Their team's expertise and dedication to quality exceeded our expectations. The scalable architecture they built has supported our 300% growth seamlessly.",
    categories: [1],
  },
  {
    img: TestimonialImg02,
    clientImg: ClientImg05,
    name: "Michael Chen",
    company: "GlobalCommerce",
    role: "CTO",
    content:
      "Working with Nautilus was a game-changer for our e-commerce platform. Their Shopify development skills and API integration expertise resulted in a robust system that handles thousands of transactions daily. Highly professional and responsive team.",
    categories: [1],
  },
  {
    img: TestimonialImg03,
    clientImg: ClientImg06,
    name: "Emma Rodriguez",
    company: "DesignHub",
    role: "Product Manager",
    content:
      "The web application Nautilus built for us is not only beautiful but also incredibly functional. Their UI/UX design team created an intuitive interface that our users love, and the backend architecture ensures lightning-fast performance. Outstanding work from start to finish.",
    categories: [1],
  },
];

interface TestimonialProps {
  testimonial: {
    img: StaticImageData;
    clientImg: StaticImageData;
    name: string;
    company: string;
    role: string;
    content: string;
    categories: number[];
  };
  children: React.ReactNode;
}

function TestimonialCard({ testimonial, children }: TestimonialProps) {
  return (
    <div className="relative rounded-2xl bg-linear-to-br from-gray-900/50 via-gray-800/25 to-gray-900/50 p-6 backdrop-blur-xs transition-opacity before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]">
      <div className="flex flex-col gap-4">
        <div>
          <Image src={testimonial.clientImg} height={36} alt="Client logo" />
        </div>
        <p className="text-indigo-200/65">
          &ldquo;{children}&rdquo;
        </p>
        <div className="flex items-center gap-3">
          <Image
            className="inline-flex shrink-0 rounded-full"
            src={testimonial.img}
            width={44}
            height={44}
            alt={testimonial.name}
          />
          <div className="text-sm">
            <div className="font-medium text-gray-200">{testimonial.name}</div>
            <div className="text-indigo-200/65">
              {testimonial.role}, {testimonial.company}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
        <div className="mx-auto max-w-3xl pb-12 text-center">
          <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
            Trusted by Global Clients
          </h2>
          <p className="text-lg text-indigo-200/65">
            We deliver innovative software solutions that help businesses transform
            their operations and achieve remarkable growth worldwide.
          </p>
        </div>

        <div>
          <div className="mx-auto grid max-w-sm items-start gap-6 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="group" data-aos="fade-up" data-aos-delay={index * 100}>
                <TestimonialCard testimonial={testimonial}>
                  {testimonial.content}
                </TestimonialCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
