import Link from "next/link";

const highlights = [
  {
    title: "Allocation Shift Locked In",
    body: "Governance proposal #313 passed on 13 Nov 2025, lifting the share of net protocol revenue directed to buybacks from 25% to 75%, while trimming Treasury SubDAO and MegaVault allocations to 5% each.",
    sources: [
      {
        label: "Mintscan #313",
        href: "https://www.mintscan.io/dydx/proposals/313",
      },
      {
        label: "November Treasury Update",
        href: "https://dydx.forum/t/dydx-treasury-subdao-community-update-november-2025/4929",
      },
    ],
  },
  {
    title: "November Execution Jumped",
    body: "The Treasury SubDAO bought 1.25M DYDX on open markets at an average $0.276 and added a 2M DYDX OTC purchase at $0.286, committing $918.7K USDC in November 2025 before staking the tokens.",
    sources: [
      {
        label: "November Community Update",
        href: "https://dydx.forum/t/dydx-treasury-subdao-community-update-november-2025/4929",
      },
    ],
  },
  {
    title: "Program Totals (23 Dec 2025)",
    body: "Community tracker shows 8.27M DYDX repurchased (~$1.40M) with 6.55M DYDX already staked; the buyback wallet holds enough USDC for an estimated 545.8K DYDX next cycle.",
    sources: [
      {
        label: "Buyback Dashboard",
        href: "https://buyback.dydx.trade",
      },
    ],
  },
];

const timeline = [
  {
    date: "18 Dec 2025",
    title: "Treasury SubDAO delivers November update",
    description:
      "Shares November execution numbers, confirms combination of open-market and OTC buys, and details redelegations following the October incident.",
    href: "https://dydx.forum/t/dydx-treasury-subdao-community-update-november-2025/4929",
  },
  {
    date: "13 Nov 2025",
    title: "Proposal #313 adopted",
    description:
      "DAO votes 59.4% in favour of sending 75% of net revenue to the Buyback Program, with 66.5% turnout.",
    href: "https://www.mintscan.io/dydx/proposals/313",
  },
  {
    date: "24 Mar 2025",
    title: "Program launches with 25% allocation",
    description:
      "dYdX Foundation announces the first Buyback Program, redirecting 25% of net fees to buy and stake DYDX.",
    href: "https://dydx.xyz/blog/dydx-buyback-program",
  },
  {
    date: "21 Feb 2025",
    title: "Treasury SubDAO proposal introduced",
    description:
      "karpatkey outlines operational plan, TWAP execution, and staking strategy for a community-run buyback engine.",
    href: "https://dydx.forum/t/drc-dydx-treasury-subdao-dydx-buyback-program/3433",
  },
];

const watchlist = [
  {
    title: "Temporary 80–100% buyback trial",
    detail:
      "Community members are drafting a 3‑month experiment (Nov 2025–Jan 2026) that would route up to 100% of net fees to buybacks while paying validators from Treasury reserves. The idea is still gathering feedback.",
    href: "https://dydx.forum/t/drc-three-month-experimental-trial-allocate-100-of-net-protocol-fees-to-dydx-buybacks-and-fund-validators-from-community-treasury/4670",
  },
  {
    title: "Treasury reporting cadence",
    detail:
      "Monthly Treasury reports continue to benchmark buyback throughput, validator delegations, and liquidity deployments; monitor them for December execution data.",
    href: "https://reports.kpk.io/dydx",
  },
  {
    title: "Live wallet monitoring",
    detail:
      "The buyback wallet (dydx1zc0jd76vfluauk6pc6rsq5dkwyjz9h8uqgppj6) shows on-chain transfers into OTC venues and staking accounts in real time.",
    href: "https://www.mintscan.io/dydx/address/dydx1zc0jd76vfluauk6pc6rsq5dkwyjz9h8uqgppj6",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-16 px-6 pb-24 pt-20 sm:px-10 lg:px-12">
        <header className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/80 px-4 py-1 text-xs font-medium tracking-wide text-sky-300">
            dYdX Buyback Initiative · Last checked 23 Dec 2025 (UTC)
          </span>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Latest signal on the dYdX Buyback Program
          </h1>
          <p className="max-w-3xl text-lg text-slate-300 sm:text-xl">
            Governance has now hard-routed the majority of protocol revenue into
            recurring DYDX purchases. Below is a briefing that combines the
            newest execution data, structural changes, and the discussion
            threads shaping the next phase.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="flex h-full flex-col justify-between rounded-2xl border border-slate-800/60 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/40"
            >
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-sky-200">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  {item.body}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium">
                {item.sources.map((source) => (
                  <Link
                    key={source.href}
                    href={source.href}
                    target="_blank"
                    className="rounded-full border border-slate-700/80 bg-slate-800/70 px-3 py-1 text-sky-300 transition hover:border-sky-400/60 hover:text-sky-200"
                  >
                    {source.label}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-sky-200">
              Milestones to know
            </h2>
            <p className="text-sm text-slate-300">
              Key checkpoints that define how the buyback engine operates today.
            </p>
          </div>
          <div className="space-y-4">
            {timeline.map((event) => (
              <div
                key={event.title}
                className="rounded-2xl border border-slate-800/60 bg-slate-900/60 p-5 transition hover:border-sky-500/40"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                    {event.date}
                  </p>
                  <Link
                    href={event.href}
                    target="_blank"
                    className="text-sm font-medium text-sky-300 hover:text-sky-200"
                  >
                    View source ↗
                  </Link>
                </div>
                <h3 className="mt-3 text-lg font-semibold">{event.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-sky-200">
              What to watch next
            </h2>
            <p className="text-sm text-slate-300">
              Open threads and dashboards worth monitoring as conditions evolve.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {watchlist.map((card) => (
              <article
                key={card.title}
                className="rounded-2xl border border-slate-800/60 bg-slate-900/70 p-5"
              >
                <h3 className="text-base font-semibold text-slate-100">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {card.detail}
                </p>
                <Link
                  href={card.href}
                  target="_blank"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-sky-300 hover:text-sky-200"
                >
                  Open link
                  <span aria-hidden>↗</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-sky-200">Sources</h2>
            <p className="text-sm text-slate-300">
              Primary references cited above for deeper reading.
            </p>
          </div>
          <ul className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
            <li>
              <Link
                href="https://dydx.xyz/blog/dydx-buyback-program"
                target="_blank"
                className="hover:text-sky-200"
              >
                dYdX Foundation · dYdX Community Launches First-Ever DYDX
                Buyback Program (24 Mar 2025)
              </Link>
            </li>
            <li>
              <Link
                href="https://dydx.forum/t/drc-dydx-treasury-subdao-dydx-buyback-program/3433"
                target="_blank"
                className="hover:text-sky-200"
              >
                dYdX Forum · [DRC] Treasury SubDAO DYDX Buyback Program (21 Feb
                2025)
              </Link>
            </li>
            <li>
              <Link
                href="https://www.mintscan.io/dydx/proposals/313"
                target="_blank"
                className="hover:text-sky-200"
              >
                Mintscan · Proposal #313 — Adjust Protocol Revenue Sharing (11–13
                Nov 2025)
              </Link>
            </li>
            <li>
              <Link
                href="https://dydx.forum/t/dydx-treasury-subdao-community-update-november-2025/4929"
                target="_blank"
                className="hover:text-sky-200"
              >
                dYdX Forum · Treasury SubDAO Community Update — November 2025 (18
                Dec 2025)
              </Link>
            </li>
            <li>
              <Link
                href="https://buyback.dydx.trade"
                target="_blank"
                className="hover:text-sky-200"
              >
                buyback.dydx.trade · Community Buyback Dashboard (accessed 23 Dec
                2025)
              </Link>
            </li>
            <li>
              <Link
                href="https://dydx.forum/t/drc-three-month-experimental-trial-allocate-100-of-net-protocol-fees-to-dydx-buybacks-and-fund-validators-from-community-treasury/4670"
                target="_blank"
                className="hover:text-sky-200"
              >
                dYdX Forum · Draft DRC — Three-Month Experimental Buyback Trial
                (28 Oct 2025)
              </Link>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
