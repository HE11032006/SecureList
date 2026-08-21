import { useLanguage } from "../i18n/LanguageContext";
import { Icon } from "../components/Icon";
import { navigateTo } from "../router";

export function TermsPage() {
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
              <Icon name="Scale" size={24} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#241d18]">
                {lang === "fr" ? "Conditions d'utilisation" : "Terms of Service"}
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
                  En accédant et en utilisant <strong>SecureList</strong>, vous acceptez les présentes conditions d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser ce service.
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  1. Avertissement juridique & technique (Non-conseil légal)
                </h2>
                <div className="bg-[#fef9f3] p-4 rounded-2xl border border-[#fae2c8] text-[#92400e] text-[14.5px]">
                  <strong>Avertissement important :</strong> SecureList est un outil pédagogique et d'aide au cadrage des bonnes pratiques de sécurité et de conformité. Les checklists ne constituent en aucun cas un avis juridique formel, un conseil en conformité certifié ou une garantie absolue contre les cyberattaques.
                </div>
                <p>
                  Les lois sur la protection des données (RGPD, CCPA, etc.) et les exigences de sécurité évoluent régulièrement. Nous vous recommandons vivement de faire valider votre posture par un avocat spécialisé ou un auditeur en cybersécurité qualifié.
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  2. Licence & Propriété intellectuelle
                </h2>
                <p>
                  SecureList est un projet open-source distribué sous licence <strong>MIT</strong>. Vous êtes libre de copier, modifier, fusionner, publier, distribuer ou utiliser ce projet à des fins personnelles et commerciales, sous réserve d'inclure la notice de copyright et la licence originale.
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  3. Limitation de responsabilité
                </h2>
                <p>
                  Le service est fourni « tel quel » (« as is »), sans garantie d'aucune sorte. Les auteurs et contributeurs de SecureList ne sauraient être tenus responsables de tout dommage direct, indirect ou incident résultant de l'utilisation des informations ou des checklists fournies.
                </p>
              </>
            ) : (
              <>
                <p>
                  By accessing and using <strong>SecureList</strong>, you agree to these Terms of Service. If you do not agree with any part of these terms, please do not use the application.
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  1. Disclaimer (Not Legal or Technical Advice)
                </h2>
                <div className="bg-[#fef9f3] p-4 rounded-2xl border border-[#fae2c8] text-[#92400e] text-[14.5px]">
                  <strong>Important Disclaimer:</strong> SecureList is an educational guide and checklist tool designed to support pre-launch verification. The checklists provided do not constitute formal legal counsel, certified compliance audits, or absolute security guarantees.
                </div>
                <p>
                  Data protection regulations (GDPR, CCPA, etc.) and security benchmarks vary by region and industry. We strongly recommend consulting with qualified legal counsel and certified cybersecurity professionals for formal compliance.
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  2. License & Intellectual Property
                </h2>
                <p>
                  SecureList is an open-source project released under the <strong>MIT License</strong>. You are permitted to use, copy, modify, distribute, and integrate the code and contents freely, provided that the original copyright notice and permission notice are included.
                </p>

                <h2 className="text-xl font-bold text-[#241d18] pt-4 border-t border-[#f0ebe1]">
                  3. Limitation of Liability
                </h2>
                <p>
                  The software is provided "as is", without warranty of any kind, express or implied. In no event shall the authors or copyright holders be liable for any claim, damages, or other liability arising from the use of this software.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
