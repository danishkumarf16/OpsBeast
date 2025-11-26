// src/components/SectionCard.jsx
export default function SectionCard({ title, children, right }) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100">
      <div className="px-5 pt-4 pb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        {right}
      </div>
      <div className="px-5 pb-5">{children}</div>
    </div>
  );
}
