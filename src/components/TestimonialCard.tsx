type CardsData = {
  text: string;
  author: string;
};

const TestimonialCard = ({ card }: { card: CardsData }) => (
  <div className="p-4 rounded-lg mx-4 bg-white shadow hover:shadow-lg transition-all duration-200 w-72 shrink-0">
    <span className="text-sm text-slate-500">{card.author}</span>
    <p className="text-sm py-4 text-gray-800">{card.text}</p>
  </div>
);

export default TestimonialCard;
