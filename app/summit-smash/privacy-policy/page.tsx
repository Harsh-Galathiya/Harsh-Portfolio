import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Privacy Policy - Summit Smash: Leader Fight",
  description:
    "Privacy Policy for Summit Smash: Leader Fight, developed by Harsh Galathiya.",
  alternates: { canonical: "/summit-smash/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <section
        aria-labelledby="privacy-policy-title"
        className="min-h-[70vh] px-6 pb-24 pt-36 md:px-12 md:pb-32 md:pt-48"
        style={{ background: "#F5F5F1" }}
      >
        <div className="mx-auto max-w-[1296px]">
          <Link
            href="/"
            className="mb-10 inline-flex min-h-11 items-center text-base text-[#5E5E58] transition-colors hover:text-[#2B35FF]"
          >
            <span aria-hidden="true" className="mr-2">
              ←
            </span>
            Back to portfolio
          </Link>
          <p className="mono-label mb-4">SUMMIT SMASH: LEADER FIGHT / LEGAL</p>
          <h1
            id="privacy-policy-title"
            className="font-medium tracking-tightest text-ink"
            style={{
              fontSize: "clamp(42px, 7vw, 88px)",
              lineHeight: "1",
              letterSpacing: "-0.035em",
            }}
          >
            Privacy Policy
          </h1>

          <div className="mt-8 max-w-3xl hairline-divider pt-6">
            <p className="font-mono text-sm text-[#5E5E58]">
              <strong>Last Updated:</strong> November 29, 2026 &nbsp;|&nbsp;{" "}
              <strong>Effective Date:</strong> November 29, 2026
            </p>
            <p className="mt-5 text-[18px] leading-relaxed text-[#5E5E58] md:text-[20px]">
              Welcome to <strong>Summit Smash: Leader Fight</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the Game&rdquo;), developed by <strong>Harsh Galathiya</strong>. We are committed to protecting your privacy. This Privacy Policy explains how our game operates with respect to the collection, use, and disclosure of personal data.
            </p>
          </div>

          {/* Quick Summary Box */}
          <div className="mt-8 max-w-3xl rounded-xl border border-black/10 bg-white/60 p-6 shadow-sm md:p-8">
            <h2 className="text-xl font-semibold text-ink">Summary</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-[#5E5E58]">
              <li>
                <strong>We do not collect, store, or share any personally identifiable information (PII).</strong>
              </li>
              <li>
                <strong>All game progress and settings are saved locally on your device.</strong>
              </li>
              <li>
                <strong>There are no user accounts, no social media logins, and no real-money purchases.</strong>
              </li>
              <li>
                <strong>No third-party ad networks or tracking analytics SDKs are used to profile you.</strong>
              </li>
            </ul>
          </div>

          <article className="mt-12 max-w-3xl space-y-10 md:mt-16">
            {/* Section 1 */}
            <section aria-labelledby="section-info-collected" className="space-y-4">
              <h2
                id="section-info-collected"
                className="text-2xl font-medium tracking-tight text-ink"
              >
                1. Information We Collect
              </h2>
              
              <div className="space-y-2">
                <h3 className="text-lg font-medium text-ink">a. Personal Information</h3>
                <p className="leading-relaxed text-[#5E5E58]">
                  We <strong>do not</strong> collect any personally identifiable information, such as your:
                </p>
                <ul className="list-disc space-y-1 pl-5 leading-relaxed text-[#5E5E58]">
                  <li>Name, address, or email address</li>
                  <li>Phone number</li>
                  <li>Precise or coarse location data</li>
                  <li>Contacts, photos, microphone audio, or camera feeds</li>
                </ul>
              </div>

              <div className="space-y-2 pt-2">
                <h3 className="text-lg font-medium text-ink">b. Gameplay Data &amp; Local Storage</h3>
                <p className="leading-relaxed text-[#5E5E58]">
                  The game stores purely functional gameplay data locally on your device using local storage (<code className="rounded bg-black/5 px-1.5 py-0.5 text-xs font-mono text-ink">AsyncStorage</code>). This includes:
                </p>
                <ul className="list-disc space-y-1 pl-5 leading-relaxed text-[#5E5E58]">
                  <li>Game progress (battles fought, victories, win streaks)</li>
                  <li>Virtual in-game currencies (coins and diamonds earned through gameplay and daily bonuses)</li>
                  <li>Unlocked characters, arenas, and cosmetic outfits</li>
                  <li>Player preferences (vibration/haptic toggles, screen shake settings)</li>
                </ul>
                <p className="pt-2 leading-relaxed text-[#5E5E58]">
                  <strong>This data never leaves your device.</strong> We do not run remote game servers to sync or upload your profile data.
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section aria-labelledby="section-permissions" className="space-y-3">
              <h2
                id="section-permissions"
                className="text-2xl font-medium tracking-tight text-ink"
              >
                2. Device Permissions &amp; Usage
              </h2>
              <p className="leading-relaxed text-[#5E5E58]">
                The app may request or use standard device features strictly for gameplay:
              </p>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-[#5E5E58]">
                <li>
                  <strong>Vibration / Haptics (<code className="rounded bg-black/5 px-1 py-0.5 text-xs font-mono text-ink">android.permission.VIBRATE</code>):</strong> Used solely to deliver tactile feedback during battle hits, misses, and UI interactions. You can disable this at any time in the in-game <strong>Settings</strong> screen.
                </li>
                <li>
                  <strong>Internet Permission (<code className="rounded bg-black/5 px-1 py-0.5 text-xs font-mono text-ink">android.permission.INTERNET</code>):</strong> Included by default in platform application packages; the game does not transmit personal data, analytics, or profiling information over the network.
                </li>
              </ul>
              <p className="leading-relaxed text-[#5E5E58]">
                We do not request access to contacts, storage, camera, microphone, or background location.
              </p>
            </section>

            {/* Section 3 */}
            <section aria-labelledby="section-purchases" className="space-y-3">
              <h2
                id="section-purchases"
                className="text-2xl font-medium tracking-tight text-ink"
              >
                3. In-App Purchases and Financial Information
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-[#5E5E58]">
                <li>
                  <strong>No Real-Money Purchases:</strong> Summit Smash: Leader Fight does not contain any real-money in-app purchases (IAP).
                </li>
                <li>
                  The in-game Shop allows players to unlock characters and exchange virtual currencies (coins/diamonds) earned strictly through gameplay and daily rewards. We do not collect credit card, billing, or financial account details.
                </li>
              </ul>
            </section>

            {/* Section 4 */}
            <section aria-labelledby="section-third-party" className="space-y-3">
              <h2
                id="section-third-party"
                className="text-2xl font-medium tracking-tight text-ink"
              >
                4. Third-Party Services and Advertising
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-[#5E5E58]">
                <li>
                  The game <strong>does not</strong> integrate third-party targeted advertising networks (e.g., AdMob, Unity Ads, IronSource).
                </li>
                <li>
                  The game <strong>does not</strong> embed third-party user behavioral analytics SDKs (e.g., Firebase Analytics, AppsFlyer, Mixpanel).
                </li>
              </ul>
            </section>

            {/* Section 5 */}
            <section aria-labelledby="section-children" className="space-y-3">
              <h2
                id="section-children"
                className="text-2xl font-medium tracking-tight text-ink"
              >
                5. Children’s Privacy (COPPA &amp; GDPR-K Compliance)
              </h2>
              <p className="leading-relaxed text-[#5E5E58]">
                Our game is safe for family audiences and players of all ages. Because we <strong>do not collect, request, or share any personal information</strong> from any user, we comply fully with:
              </p>
              <ul className="list-disc space-y-1 pl-5 leading-relaxed text-[#5E5E58]">
                <li>The <strong>Children’s Online Privacy Protection Act (COPPA)</strong> in the United States.</li>
                <li>The <strong>General Data Protection Regulation (GDPR)</strong> and equivalent child privacy standards worldwide.</li>
              </ul>
              <p className="leading-relaxed text-[#5E5E58]">
                If a parent or guardian believes their child has somehow provided personal information to us, please contact us immediately, and we will ensure it is deleted.
              </p>
            </section>

            {/* Section 6 */}
            <section aria-labelledby="section-retention" className="space-y-3">
              <h2
                id="section-retention"
                className="text-2xl font-medium tracking-tight text-ink"
              >
                6. Data Retention and Deletion
              </h2>
              <p className="leading-relaxed text-[#5E5E58]">
                Because all game progress and data are stored solely on your device:
              </p>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-[#5E5E58]">
                <li>
                  <strong>To delete all game data:</strong> You can reset your progress at any time by going to your device&apos;s <strong>Settings &gt; Apps &gt; Summit Smash: Leader Fight &gt; Storage &gt; Clear Data</strong>, or simply by uninstalling the application.
                </li>
                <li>
                  Uninstalling the app permanently erases all locally saved game progress.
                </li>
              </ul>
            </section>

            {/* Section 7 */}
            <section aria-labelledby="section-security" className="space-y-3">
              <h2
                id="section-security"
                className="text-2xl font-medium tracking-tight text-ink"
              >
                7. Security
              </h2>
              <p className="leading-relaxed text-[#5E5E58]">
                We prioritize the security of your gameplay experience. Because the game does not transmit personal information over external networks or maintain cloud databases, there is no remote exposure of your personal details.
              </p>
            </section>

            {/* Section 8 */}
            <section aria-labelledby="section-changes" className="space-y-3">
              <h2
                id="section-changes"
                className="text-2xl font-medium tracking-tight text-ink"
              >
                8. Changes to This Privacy Policy
              </h2>
              <p className="leading-relaxed text-[#5E5E58]">
                We may update this Privacy Policy from time to time. Any revisions will be reflected with a revised <strong>Last Updated</strong> date at the top of this policy. We encourage you to review this policy periodically.
              </p>
            </section>

            {/* Section 9 */}
            <section aria-labelledby="section-contact" className="space-y-3">
              <h2
                id="section-contact"
                className="text-2xl font-medium tracking-tight text-ink"
              >
                9. Contact Us
              </h2>
              <p className="leading-relaxed text-[#5E5E58]">
                If you have questions, feedback, or concerns regarding this Privacy Policy or our practices, please contact us at:
              </p>
              <div className="rounded-lg border border-black/10 bg-white/40 p-5 space-y-2 text-[#5E5E58]">
                <p>
                  <strong>Developer / Publisher:</strong> Harsh Galathiya
                </p>
                <p>
                  <strong>Application:</strong> Summit Smash: Leader Fight
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    className="text-[#2B35FF] underline underline-offset-4"
                    href="mailto:sagerharsh2@gmail.com"
                  >
                    sagerharsh2@gmail.com
                  </a>
                </p>
              </div>
            </section>
          </article>
        </div>
      </section>
    </SiteShell>
  );
}
