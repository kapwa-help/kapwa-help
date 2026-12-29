import { useTranslation } from "react-i18next";

type Props = {
  donations: { name: string; amount: number }[];
};

const BAR_COLORS = [
  "bg-primary",
  "bg-accent",
  "bg-success",
  "bg-error",
  "bg-warning",
  "bg-chart-violet",
  "bg-chart-lime",
  "bg-chart-pink",
];

export default function DonationsByOrg({ donations }: Props) {
  const { t } = useTranslation();
  const total = donations.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="rounded-2xl border border-neutral-400/20 bg-secondary p-6 shadow-[0_1px_3px_rgba(0,0,0,0.3),0_4px_12px_rgba(0,0,0,0.15)]">
      <h3 className="mb-4 text-lg font-semibold text-neutral-50">
        {t("Dashboard.donationsByOrg")}
      </h3>
      <div className="space-y-4">
        {donations.map((org, i) => {
          const pct = total > 0 ? (org.amount / total) * 100 : 0;
          const striped = Math.floor(i / BAR_COLORS.length) % 2 === 1;
          return (
            <div key={org.name}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-400">{org.name}</span>
                <span className="text-neutral-400/60">{pct.toFixed(0)}%</span>
              </div>
              <div className="mt-1 h-2 w-full rounded-full bg-base">
                <div
                  className={`h-2 rounded-full ${BAR_COLORS[i % BAR_COLORS.length]} ${striped ? "bg-chart-stripes" : ""}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-1 text-right text-sm text-success">
                ₱{org.amount.toLocaleString()}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
