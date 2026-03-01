interface BoutonAmazonProps {
  href: string;
  className?: string;
  texte?: string;
  grand?: boolean;
}

export default function BoutonAmazon({ href, className = "", texte, grand }: BoutonAmazonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className={`flex items-center justify-center gap-2 w-full rounded-xl font-bold text-white transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 ${grand ? "py-4 px-6 text-base" : "py-3 px-4 text-sm"} ${className}`}
      style={{ background: "linear-gradient(135deg, #FF9900 0%, #e67e22 100%)" }}
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.699-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.076-1.045-.869-1.232-1.272-1.808-2.099-1.728 1.763-2.952 2.291-5.19 2.291-2.652 0-4.714-1.637-4.714-4.913 0-2.558 1.388-4.297 3.363-5.148 1.714-.754 4.11-.891 5.942-1.097v-.41c0-.753.06-1.642-.384-2.294-.385-.583-1.124-.824-1.778-.824-1.207 0-2.284.62-2.548 1.905-.054.285-.261.567-.548.582l-3.061-.333c-.259-.056-.548-.266-.472-.661.701-3.695 4.044-4.81 7.033-4.81 1.528 0 3.527.408 4.732 1.567 1.527 1.427 1.381 3.329 1.381 5.403v4.889c0 1.469.609 2.115 1.181 2.91.2.282.245.619-.01.824-.641.533-1.782 1.527-2.408 2.084l-.008-.013z" />
      </svg>
      {texte || "Voir sur Amazon"}
    </a>
  );
}
