import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Mentions Légales",
  description:
    "Mentions légales du site RobotTondeuse.fr : éditeur, hébergeur, affiliation Amazon et politique de confidentialité.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/mentions-legales",
  },
};

export default function MentionsLegales() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-4">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Mentions Légales" },
          ]}
        />
      </div>

      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-8 text-3xl font-extrabold text-gray-800">
            Mentions Légales
          </h1>

          <div className="space-y-8 text-gray-600 leading-relaxed">
            {/* Éditeur */}
            <div>
              <h2 className="mb-3 text-xl font-bold text-gray-800">
                Éditeur du site
              </h2>
              <p>
                Le site <strong>RobotTondeuse.fr</strong> est un site
                d&apos;information et de comparaison de robots tondeuses.
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1">
                <li>
                  <strong>Nom du site :</strong> RobotTondeuse.fr
                </li>
                <li>
                  <strong>URL :</strong> https://www.robottondeuse.fr
                </li>
                <li>
                  <strong>Responsable de la publication :</strong> Loïc
                </li>
              </ul>
            </div>

            {/* Hébergeur */}
            <div>
              <h2 className="mb-3 text-xl font-bold text-gray-800">
                Hébergeur
              </h2>
              <ul className="list-inside list-disc space-y-1">
                <li>
                  <strong>Raison sociale :</strong> o2switch
                </li>
                <li>
                  <strong>Adresse :</strong> 222 Boulevard Gustave Flaubert,
                  63000 Clermont-Ferrand, France
                </li>
                <li>
                  <strong>Site web :</strong> https://www.o2switch.fr
                </li>
              </ul>
            </div>

            {/* Affiliation */}
            <div>
              <h2 className="mb-3 text-xl font-bold text-gray-800">
                Affiliation et monétisation
              </h2>
              <p>
                En tant que Partenaire Amazon, nous réalisons un bénéfice sur
                les achats remplissant les conditions requises. Les prix
                affichés sont indicatifs et peuvent varier.
              </p>
              <p className="mt-2">
                Les liens vers les produits présents sur ce site sont des liens
                d&apos;affiliation. Lorsque vous cliquez sur ces liens et
                effectuez un achat, nous recevons une commission sans surcoût
                pour vous. Cette rémunération nous permet de maintenir et
                d&apos;améliorer le contenu du site.
              </p>
              <p className="mt-2">
                Nos avis et classements restent indépendants et objectifs. La
                commission d&apos;affiliation n&apos;influence en aucun cas nos
                recommandations ou nos notes attribuées aux produits.
              </p>
            </div>

            {/* Propriété intellectuelle */}
            <div>
              <h2 className="mb-3 text-xl font-bold text-gray-800">
                Propriété intellectuelle
              </h2>
              <p>
                L&apos;ensemble des contenus présents sur le site
                RobotTondeuse.fr (textes, images, graphismes, logo, icônes) est
                protégé par les lois relatives à la propriété intellectuelle.
                Toute reproduction, représentation, modification, publication
                ou adaptation de tout ou partie des éléments du site est
                interdite sans autorisation écrite préalable.
              </p>
              <p className="mt-2">
                Les marques et logos des fabricants de robots tondeuses cités
                sur ce site (Husqvarna, Stihl, Kress, Worx, Gardena, Parkside,
                Mammotion, Segway, Ecovacs) appartiennent à leurs propriétaires
                respectifs.
              </p>
            </div>

            {/* RGPD */}
            <div>
              <h2 className="mb-3 text-xl font-bold text-gray-800">
                Protection des données personnelles (RGPD)
              </h2>
              <p>
                Conformément au Règlement Général sur la Protection des Données
                (RGPD) et à la loi Informatique et Libertés, vous disposez de
                droits sur vos données personnelles.
              </p>
              <h3 className="mt-4 mb-2 font-semibold text-gray-800">
                Données collectées
              </h3>
              <p>
                Le site peut collecter des données de navigation anonymes à des
                fins statistiques (pages visitées, durée de visite, type
                d&apos;appareil). Aucune donnée personnelle nominative n&apos;est
                collectée sans votre consentement explicite.
              </p>
              <h3 className="mt-4 mb-2 font-semibold text-gray-800">
                Vos droits
              </h3>
              <p>
                Vous disposez d&apos;un droit d&apos;accès, de rectification, de
                suppression et de portabilité de vos données, ainsi que d&apos;un
                droit d&apos;opposition et de limitation du traitement. Pour
                exercer ces droits, vous pouvez nous contacter par email.
              </p>
              <h3 className="mt-4 mb-2 font-semibold text-gray-800">
                Contact
              </h3>
              <p>
                Pour toute question relative à vos données personnelles ou pour
                exercer vos droits, contactez-nous à l&apos;adresse suivante :
                contact@robottondeuse.fr
              </p>
            </div>

            {/* Cookies */}
            <div>
              <h2 className="mb-3 text-xl font-bold text-gray-800">
                Cookies
              </h2>
              <p>
                Le site RobotTondeuse.fr utilise des cookies analytiques pour
                mesurer l&apos;audience et améliorer l&apos;expérience
                utilisateur. Ces cookies permettent de collecter des
                informations anonymes sur la manière dont les visiteurs
                utilisent le site.
              </p>
              <p className="mt-2">
                Vous pouvez configurer votre navigateur pour refuser les
                cookies ou être averti lorsqu&apos;un cookie est déposé. La
                désactivation des cookies n&apos;empêche pas la navigation sur
                le site.
              </p>
            </div>

            {/* Limitation de responsabilité */}
            <div>
              <h2 className="mb-3 text-xl font-bold text-gray-800">
                Limitation de responsabilité
              </h2>
              <p>
                Les informations présentes sur RobotTondeuse.fr sont fournies à
                titre indicatif et ne sauraient constituer un conseil d&apos;achat
                personnalisé. Nous nous efforçons de maintenir des informations
                exactes et à jour, mais ne pouvons garantir l&apos;absence
                d&apos;erreurs ou d&apos;omissions.
              </p>
              <p className="mt-2">
                Les prix, caractéristiques techniques et disponibilités des
                produits sont susceptibles de varier sans préavis. Nous vous
                invitons à vérifier les informations directement auprès des
                revendeurs avant tout achat.
              </p>
              <p className="mt-2">
                RobotTondeuse.fr ne saurait être tenu responsable des dommages
                directs ou indirects résultant de l&apos;utilisation des
                informations contenues sur ce site ou de l&apos;achat de produits
                via les liens d&apos;affiliation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
