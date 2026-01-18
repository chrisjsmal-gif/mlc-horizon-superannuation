"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import PdfViewer from "@/components/PdfViewer";
import { useAuth } from "@/components/AuthProvider";

type MenuKey = "account" | "personal" | "beneficiaries" | "statements" | "reports";

const HOME_TEXT =
  "The MLC Horizon trusts are a range of actively managed funds, aimed to deliver returns that meet the trusts' investment objectives, while managing risk. Each trust has a different allocation of growth and defensive assets, which are expected to deliver different levels of returns, while exposed to different levels of volatility. These trusts are managed within defined ranges so investors always know where their money is invested. Key features Broad range of trusts: investors can select the trust with the right mix of growth and defensive assets for their investment needs Defined asset allocation: growth and defensive assets are actively managed within a defined range, meaning investors will always know where their money is invested. Experience and track record: the trusts are designed and managed using MLC’s market-leading investment approach, leveraging MLC’s experience in helping investors achieve their financial goals Risk-management focus: risk is actively-managed using MLC’s unique forward-looking investment approach Multi-manager approach: MLC use many specialist investment managers from around the world to identify some of the best investment opportunities so investors can be confident their money is in good hands and access a diversified range of investment thinking Extensive diversification: the trusts have been diversified across a number of different asset classes including shares, fixed income, property, infrastructure, as well as exposure to alternative assets and other strategies (such as private equity) so investors are well diversified aiming to minimise risk, and could use the trust as their whole portfolio Access to Investment Central, your powerful client engagement tool Investment Central is your perfect client engagement partner to MLC Horizon funds. Investment Central will provide you with essential tools and support for selecting multi-asset solutions that align with your client’s investment needs. Ensure full transparency: Bring your clients’ portfolios to life with full transparency across their investment portfolios – deep dive into the underlying managers, asset classes, top holdings, and performance. Generate personalised reports: Create client-friendly investment reports in your practice’s branding. Create tailored portfolios: It’s a simple way to choose an MLC fund, SMA or create a blended portfolio that best suits your client and their risk profile. Access more information on MLC Horizon on Investment Central How to invest Investors You can invest through , opens in new wiMLC MasterKey Investment Service Fundamentals, opens in new windowor invest directly* if you are a wholesale investor. Please contact our client services team to request an application form on 1300 738 355. *minimum investment and holding amounts may apply, refer to the relevant Product Disclosure Statement for more information. Advisers For more information on available platforms please speak with your MLC Representative. Invest through a platform – investing outside a super or pension account";

export default function Page() {
  const { authed } = useAuth();
  const [active, setActive] = useState<MenuKey>("account");

  const content = useMemo(() => {
    if (!authed) {
      return (
        <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="text-lg font-black">Please log into your account</div>
          <div className="mt-2 text-sm text-black/70">
            Account information is protected. Use the Login button in the header.
          </div>
        </div>
      );
    }

    if (active === "account") {
      return (
        <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="text-lg font-black">Account Details</div>
          <div className="mt-4 grid gap-3 text-sm">
            <Row label="Fund Name" value="MLC Horizon" />
            <Row label="Account Holder" value="Mr Christie Justin Smal" />
            <Row label="Account Balance" value="$336,948.61" />
            <Row label="Inception Year" value="2016" />
          </div>
        </div>
      );
    }

    if (active === "personal") {
      return (
        <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="text-lg font-black">Personal Details</div>
          <div className="mt-4 grid gap-3 text-sm">
            <Row label="Name" value="Christie Justin Smal" />
            <Row label="Member Number" value="481026" />
            <Row label="Personal / Individual" value="Yes" />
            <Row label="Contact Email" value="chris.smal@santos.com" />
            <Row label="Contact Phone" value="+61 438781534" />
            <Row label="Residential Address" value="484 Curra Estate Rd, Curra Qld, Australia 4570" />
          </div>
          <div className="mt-4 text-xs text-black/60">
            To update details please contact MLC Client Services on client.services@mlc.com.au
          </div>
        </div>
      );
    }

    if (active === "beneficiaries") {
      return (
        <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="text-lg font-black">Beneficiaries</div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <Card title="Beneficiary 1">
              <Row label="Name" value="Renen Hadar (spouse)" />
              <Row label="Personal / Individual" value="Yes" />
              <Row label="Contact Email" value="renenhadar@gmail.com" />
              <Row label="Contact Phone" value="no phone number registered" />
              <Row label="Residential Address" value="484 Curra Estate Rd, Curra Qld, Australia 4570" />
            </Card>

            <Card title="Beneficiary 2">
              <div className="text-sm text-black/50">Blank</div>
            </Card>

            <Card title="Beneficiary 3">
              <div className="text-sm text-black/50">Blank</div>
            </Card>
          </div>
        </div>
      );
    }

    if (active === "statements") {
      return <PdfViewer title="Statements" src="/docs/statements.pdf" />;
    }

    return <PdfViewer title="Investment Reports" src="/docs/investment-reports.pdf" />;
  }, [active, authed]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <section className="mb-6 overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-r from-yellow-50 to-orange-50 p-6 shadow-sm">
        <div className="text-xs font-bold uppercase tracking-wider text-black/60">
          Home
        </div>
        <div className="mt-2 text-2xl font-black text-black">
          MLC Horizon trusts overview
        </div>
        <p className="mt-3 max-w-5xl text-sm leading-6 text-black/80">
          {HOME_TEXT}
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Sidebar active={active} onSelect={setActive} />
        <div>{content}</div>
      </section>
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-black/10 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-xs font-bold uppercase tracking-wider text-black/50">
        {label}
      </div>
      <div className="text-sm font-semibold text-black whitespace-nowrap">
        {value}
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
      <div className="text-sm font-black">{title}</div>
      <div className="mt-3 grid gap-2">{children}</div>
    </div>
  );
}
