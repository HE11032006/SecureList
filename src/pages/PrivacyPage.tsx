import { useLanguage } from "../i18n/LanguageContext";
import { Icon } from "../components/Icon";
import { navigateTo } from "../router";

export function PrivacyPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-[85vh] py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigateTo("/")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#63564d] hover:text-[#241d18] mb-8 transition-colors"
        >
          <Icon name="ArrowLeft" size={16} />
          {t("home")}
        </button>

        <div className="bg-white rounded-3xl border border-[#e8e2d8] p-8 sm:p-12 shadow-xs">
          <div className="flex items-center gap-3.5 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2ece2] text-[#241d18]">
              <Icon name="Shield" size={24} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#241d18]">
                {lang === "fr" ? "Politique de confidentialité" : "Privacy Policy"}
              </h1>
              <p className="text-xs text-[#8c7d71] mt-1">
                {lang === "fr" ? "Dernière mise à jour : 2026" : "Last updated: 2026"}
              </p>
            </div>
          </div>

          <div className="prose prose-stone max-w-none text-[#5e5147] text-[15px] sm:text-[16px] leading-relaxed space-y-6">
            {lang === "fr" ? (
              <>
                <p>
                  Bienvenue sur <strong>SecureList</strong>. Nous attachons une importance primordiale au respect de votre vie privée. Cette politique explique en toute transparence comment notre outil gère vos données.
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  1. Aucune collecte de données personnelles
                </h2>
                <p>
                  SecureList est conçu selon le principe fondamental du <em>Privacy by Design</em>. Nous ne collectons, ne stockons et ne transmettons <strong>aucune donnée personnelle</strong>, adresse e-mail, identifiant ou donnée télémétrique vers des serveurs externes.
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  2. Stockage local (LocalStorage)
                </h2>
                <p>
                  Pour vous permettre de suivre votre progression dans les checklists sans avoir besoin de créer de compte, SecureList utilise le stockage local de votre navigateur (<code>localStorage</code>).
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Les cases cochées sont enregistrées exclusivement sur votre propre appareil.</li>
                  <li>Votre préférence de langue (FR/EN) est conservée localement.</li>
                  <li>Vous pouvez réinitialiser ou purger ces données à tout moment en vidant les données de votre navigateur ou en cliquant sur le bouton <em>Réinitialiser</em>.</li>
                </ul>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  3. Cookies et traceurs tiers
                </h2>
                <p>
                  SecureList n'utilise <strong>aucun cookie publicitaire, aucun pixel de pistage ni aucun outil d'analyse invasif</strong> (aucun cookie Google Analytics, Meta Pixel ou similaire).
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  4. Code source ouvert & Transparence
                </h2>
                <p>
                  Le code source de SecureList est entièrement ouvert et auditable sous licence MIT. Vous pouvez vérifier l'intégralité du fonctionnement et de la gestion des données directement sur notre dépôt GitHub.
                </p>
              </>
            ) : (
              <>
                <p>
                  Welcome to <strong>SecureList</strong>. We are committed to protecting your privacy. This policy outlines transparently how our application handles information.
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  1. Zero Personal Data Collection
                </h2>
                <p>
                  SecureList is built following strict <em>Privacy by Design</em> principles. We do not collect, store, or transmit <strong>any personal data</strong>, email addresses, unique identifiers, or telemetry to external servers.
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  2. Local Storage
                </h2>
                <p>
                  To allow you to track your audit progress without creating an account, SecureList uses your browser's local storage (<code>localStorage</code>).
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Your checked items remain strictly on your own device.</li>
                  <li>Your language preference (EN/FR) is saved locally.</li>
                  <li>You can reset or wipe this data at any time by clearing your browser cache or clicking the <em>Reset</em> button.</li>
                </ul>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  3. Cookies & Trackers
                </h2>
                <p>
                  SecureList uses <strong>no advertising cookies, no tracking pixels, and no third-party tracking scripts</strong> (no Google Analytics, Meta Pixel, etc.).
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  4. Open Source & Verifiability
                </h2>
                <p>
                  SecureList is open source under the MIT License. You can independently review and verify our code and data handling on our public GitHub repository.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
