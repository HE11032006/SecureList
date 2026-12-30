import { useLanguage } from "../i18n/LanguageContext";
import { Icon } from "../components/Icon";

export function TermsPage() {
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
              <Icon name="Scale" size={24} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-fg">
                {lang === "fr" ? "Conditions d'utilisation" : "Terms of Service"}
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
                  En accédant et en utilisant <strong>SecureList</strong>, vous acceptez les présentes conditions d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser ce service.
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  1. Avertissement juridique & technique (Non-conseil légal)
                </h2>
                <div className="bg-warning-bg p-4 rounded-xl border border-warning-fg/25 text-warning-fg text-sm">
                  <strong>Avertissement important :</strong> SecureList est un outil pédagogique et d'aide au cadrage des bonnes pratiques de sécurité et de conformité. Les checklists ne constituent en aucun cas un avis juridique formel, un conseil en conformité certifié ou une garantie absolue contre les cyberattaques.
                </div>
                <p>
                  Les lois sur la protection des données (RGPD, CCPA, etc.) et les exigences de sécurité évoluent régulièrement. Nous vous recommandons vivement de faire valider votre posture par un avocat spécialisé ou un auditeur en cybersécurité qualifié.
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  2. Licence & Propriété intellectuelle
                </h2>
                <p>
                  SecureList est un projet open-source distribué sous licence <strong className="text-sage">MIT</strong>. Vous êtes libre de copier, modifier, fusionner, publier, distribuer ou utiliser ce projet à des fins personnelles et commerciales, sous réserve d'inclure la notice de copyright et la licence originale.
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  3. Limitation de responsabilité
                </h2>
                <p>
                  En aucun cas SecureList ou ses contributeurs ne pourront être tenus responsables de dommages directs ou indirects résultant de l'utilisation de cet outil. Vous restez seul responsable de la mise en œuvre des contrôles de sécurité et de conformité dans vos propres projets.
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  4. Modifications des présentes conditions
                </h2>
                <p>
                  Nous nous réservons le droit de modifier ces conditions d'utilisation à tout moment. Les modifications entrent en vigueur dès leur publication sur le site.
                </p>
              </>
            ) : (
              <>
                <p>
                  By accessing and using <strong>SecureList</strong>, you accept these terms of service. If you do not accept these terms, please do not use this service.
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  1. Legal & Technical Disclaimer (Not Legal Advice)
                </h2>
                <div className="bg-warning-bg p-4 rounded-xl border border-warning-fg/25 text-warning-fg text-sm">
                  <strong>Important disclaimer:</strong> SecureList is an educational tool and a framework for security and compliance best practices. The checklists do not constitute formal legal advice, certified compliance counseling, or an absolute guarantee against cyberattacks.
                </div>
                <p>
                  Data protection laws (GDPR, CCPA, etc.) and security requirements evolve regularly. We strongly recommend having your posture validated by a specialized lawyer or a qualified cybersecurity auditor.
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  2. License & Intellectual Property
                </h2>
                <p>
                  SecureList is an open-source project distributed under the <strong className="text-sage">MIT License</strong>. You are free to copy, modify, merge, publish, distribute or use this project for personal and commercial purposes, provided you include the original copyright notice and license.
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  3. Limitation of Liability
                </h2>
                <p>
                  In no event shall SecureList or its contributors be liable for any direct or indirect damages resulting from the use of this tool. You remain solely responsible for implementing security and compliance controls in your own projects.
                </p>

                <h2 className="text-xl font-bold text-fg pt-4 border-t border-line">
                  4. Changes to These Terms
                </h2>
                <p>
                  We reserve the right to modify these terms of service at any time. Changes take effect upon publication on the site.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
