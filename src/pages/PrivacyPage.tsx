import { useLanguage } from "../i18n/LanguageContext";
import { Icon } from "../components/Icon";

export function PrivacyPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-[85vh] py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <a
          href="#/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-fg-soft hover:text-sage mb-8 transition-colors"
        >
          <Icon name="ArrowLeft" size={16} className="text-sage" />
          {t("home")}
        </a>

        <div className="rounded-2xl border border-line bg-surface p-8 sm:p-12 shadow-[0_2px_12px_rgb(24_29_26_/_0.05)]">
          <div className="flex items-center gap-3.5 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-soft text-sage">
              <Icon name="Shield" size={24} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-fg">
                {lang === "fr" ? "Politique de confidentialité" : "Privacy Policy"}
              </h1>
              <p className="mt-1 text-xs text-fg-muted">
                {lang === "fr" ? "Dernière mise à jour : 2026" : "Last updated: 2026"}
              </p>
            </div>
          </div>

          <div className="prose max-w-none text-base leading-relaxed space-y-6 text-fg-soft">
            {lang === "fr" ? (
              <>
                <p>
                  Bienvenue sur <strong>SecureList</strong>. Nous attachons une importance primordiale au respect de votre vie privée. Cette politique explique en toute transparence comment notre outil gère vos données.
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  1. Aucune collecte de données personnelles
                </h2>
                <p>
                  SecureList est conçu selon le principe fondamental du <em>Privacy by Design</em>. Nous ne collectons, ne stockons et ne transmettons <strong>aucune donnée personnelle</strong>, adresse e-mail, identifiant ou donnée télémétrique vers des serveurs externes.
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  2. Stockage local (LocalStorage)
                </h2>
                <p>
                  Pour vous permettre de suivre votre progression dans les checklists sans avoir besoin de créer de compte, SecureList utilise le stockage local de votre navigateur (<code className="font-semibold text-sage">localStorage</code>).
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-fg-soft">
                  <li>Les cases cochées sont enregistrées exclusivement sur votre propre appareil.</li>
                  <li>Votre préférence de langue (FR/EN) est conservée localement.</li>
                  <li>Vous pouvez réinitialiser ou purger ces données à tout moment en vidant les données de votre navigateur ou en cliquant sur le bouton <em>Réinitialiser</em>.</li>
                </ul>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  3. Cookies et traceurs tiers
                </h2>
                <p>
                  SecureList n'utilise <strong>aucun cookie publicitaire, aucun pixel de pistage ni aucun outil d'analyse invasif</strong> (aucun cookie Google Analytics, Meta Pixel ou similaire).
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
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

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  1. Zero Personal Data Collection
                </h2>
                <p>
                  SecureList is built following strict <em>Privacy by Design</em> principles. We do not collect, store, or transmit <strong>any personal data</strong>, email addresses, unique identifiers, or telemetry to external servers.
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  2. Local Storage
                </h2>
                <p>
                  To allow you to track your audit progress without creating an account, SecureList uses your browser's local storage (<code className="font-semibold text-sage">localStorage</code>).
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-fg-soft">
                  <li>Your checked items remain strictly on your own device.</li>
                  <li>Your language preference (EN/FR) is saved locally.</li>
                  <li>You can reset or wipe this data at any time by clearing your browser cache or clicking the <em>Reset</em> button.</li>
                </ul>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  3. Cookies & Trackers
                </h2>
                <p>
                  SecureList uses <strong>no advertising cookies, no tracking pixels, and no third-party tracking scripts</strong> (no Google Analytics, Meta Pixel, etc.).
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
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
