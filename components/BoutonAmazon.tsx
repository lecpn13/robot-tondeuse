interface Props { href: string; className?: string; texte?: string; grand?: boolean; }
export default function BoutonAmazon({ href, className = "", texte, grand }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow"
      className={`flex items-center justify-center gap-2 w-full rounded-xl font-bold text-white transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 ${grand ? "py-4 px-6 text-base" : "py-3 px-4 text-sm"} ${className}`}
      style={{background:"linear-gradient(135deg,#FF9900,#e67e22)"}}>
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.6.383-.145.585-.09.585.018 0 .064-.018.13-.054.196C19.533 22.158 15.761 24 11.79 24 6.23 24 1.826 21.353.045 18.02zm21.867-1.63c-.249.265-.7.194-1.378-.218-1.928-1.286-2.888-2.042-5.024-3.772-2.258-1.83-1.578-2.826.594-2.826 1.576 0 2.822.55 3.738 1.65.916 1.1 1.374 2.563 1.374 4.39 0 .282-.05.527-.15.738l.846.038zm-4.408-3.2c.498.4.745.658.745.773 0 .115-.198.148-.594.1a4.51 4.51 0 0 1-1.34-.496c-1.028-.582-1.832-1.442-2.414-2.58l-.013-.022a16.97 16.97 0 0 1-1.248-4.59c-.13-.87-.195-1.744-.195-2.622v-.48c0-1.7.17-3.157.514-4.37.344-1.213.843-2.022 1.496-2.428.653-.406 1.494-.39 2.522.05.918.397 1.636 1.034 2.154 1.91.518.876.777 1.965.777 3.267 0 1.28-.194 2.404-.582 3.372a7.4 7.4 0 0 1-1.622 2.497c.362.508.6.873.714 1.093.09.17.158.382.205.637.047.255.028.483-.056.686l-.063.173z"/>
      </svg>
      {texte || "Voir sur Amazon"}
    </a>
  );
}
