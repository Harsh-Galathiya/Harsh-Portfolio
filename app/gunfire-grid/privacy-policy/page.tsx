import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Gunfire Grid Privacy Policy",
  description: "Learn how Gunfire Grid stores local game data, downloads levels through Firebase, and handles support requests and privacy questions.",
  alternates: { canonical: "/gunfire-grid/privacy-policy" },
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
            <span aria-hidden="true" className="mr-2">←</span>
            Back to portfolio
          </Link>
          <p className="mono-label mb-4">GUNFIRE GRID / LEGAL</p>
          <h1
            id="privacy-policy-title"
            className="font-medium tracking-tightest text-ink"
            style={{
              fontSize: "clamp(42px, 7vw, 88px)",
              lineHeight: "1",
              letterSpacing: "-0.035em",
            }}
          >
            Gunfire Grid Privacy Policy
          </h1>

          <div className="mt-8 max-w-3xl hairline-divider pt-6">
            <p className="font-mono text-sm text-[#5E5E58]"><strong>Last updated November 28, 2026</strong></p>
            <p className="mt-5 text-[18px] leading-relaxed text-[#5E5E58] md:text-[20px]">
              This policy explains how the Gunfire Grid Android game, developed by Harsh Galathiya, handles information when you play, download levels, or contact support.
            </p>
          </div>

          <article className="mt-12 max-w-3xl space-y-10 md:mt-16">
            <section aria-labelledby="game-data-title" className="space-y-3">
              <h2 id="game-data-title" className="text-2xl font-medium tracking-tight text-ink">Your game data</h2>
              <p className="leading-relaxed text-[#5E5E58]">
                You can play without creating an account. The game stores your progress, stars, coins, energy, rewards, power-ups, skins, and preferences on your device. It also caches downloaded levels. The game uses this information to restore your progress, manage rewards, and remember your settings. Gunfire Grid does not upload your saved progress or offer cloud saves. Android may back up or restore local app data depending on your device settings.
              </p>
            </section>

            <section aria-labelledby="internet-title" className="space-y-3">
              <h2 id="internet-title" className="text-2xl font-medium tracking-tight text-ink">Internet connection and Firebase</h2>
              <p className="leading-relaxed text-[#5E5E58]">
                Gunfire Grid checks whether your device is online and uses Google Firebase Cloud Firestore to download published levels and campaign settings over HTTPS. When your device connects, Google receives your IP address and technical request information. Google may process this information to operate, secure, and troubleshoot Firebase. Google manages the retention of its service logs under its applicable terms.{" "}
                <a className="text-[#2B35FF] underline underline-offset-4" href="https://firebase.google.com/support/privacy">Firebase privacy and security</a>
                {" · "}
                <a className="text-[#2B35FF] underline underline-offset-4" href="https://policies.google.com/privacy">Google Privacy Policy</a>
              </p>
              <p className="leading-relaxed text-[#5E5E58]">
                The current game has no third-party ads, real-money purchases, in-app analytics, or crash-reporting service. We do not sell player data or share it with advertisers. The app does not use your contacts, camera, microphone, precise location, photos, or advertising ID. The game can use your device&apos;s vibration feature for feedback.
              </p>
            </section>

            <section aria-labelledby="support-title" className="space-y-3">
              <h2 id="support-title" className="text-2xl font-medium tracking-tight text-ink">Support and privacy requests</h2>
              <p className="leading-relaxed text-[#5E5E58]">
                If you email us, we receive your email address, message, and any attachments you send. We use this information to respond to your request or investigate an issue. Our email provider processes these messages. We keep them for as long as needed to resolve your request and meet any legal obligations. We may disclose information if required by law.
              </p>
              <p className="leading-relaxed text-[#5E5E58]">
                Email{" "}
                <a className="text-[#2B35FF] underline underline-offset-4" href="mailto:sagerharsh2@gmail.com">sagerharsh2@gmail.com</a>
                {" "}to ask about, correct, or request deletion of information you shared with support. Include <strong>Gunfire Grid</strong> in the subject line. If you believe a child has sent us personal information, contact us so we can review the request and delete the information where appropriate.
              </p>
            </section>

            <section aria-labelledby="deleting-title" className="space-y-3">
              <h2 id="deleting-title" className="text-2xl font-medium tracking-tight text-ink">Deleting your saved game</h2>
              <p className="leading-relaxed text-[#5E5E58]">
                To erase your local save and cached levels, go to <strong>Android Settings → Apps → Gunfire Grid → Storage → Clear storage</strong>. On some devices, the button is called <strong>Clear data</strong>. This removes your progress, coins, rewards, and settings from the device. Manage any Android backups separately in your device or Google Account settings.
              </p>
            </section>

            <section aria-labelledby="updates-title" className="space-y-3">
              <h2 id="updates-title" className="text-2xl font-medium tracking-tight text-ink">This website and policy updates</h2>
              <p className="leading-relaxed text-[#5E5E58]">
                The website hosting provider may process IP addresses and request information to deliver and secure this page. If the game&apos;s privacy practices change, we will update this policy and revise the date above.
              </p>
            </section>

            <section aria-labelledby="developer-title" className="space-y-3">
              <h2 id="developer-title" className="text-2xl font-medium tracking-tight text-ink">Developer and privacy contact</h2>
              <p className="leading-relaxed text-[#5E5E58]">
                Harsh Galathiya<br />
                <a className="text-[#2B35FF] underline underline-offset-4" href="mailto:sagerharsh2@gmail.com">sagerharsh2@gmail.com</a>
              </p>
            </section>
          </article>
        </div>
      </section>
    </SiteShell>
  );
}
