
import { Link } from "react-router-dom";

export default function FAQButton() {
  return (
    <Link
      to="/faq"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#0071fa] px-5 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-blue-700"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-sm font-bold">
        ?
      </span>
      FAQ
    </Link>
  );
}
