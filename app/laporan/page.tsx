import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import {
  formatRupiah,
  formatDate,
  getProduct,
  orderCost,
  orderTotal,
  orders,
} from "@/lib/orders";

const OPERATIONAL_EXPENSE_PER_MONTH = 150000;

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

export default function LaporanPage() {
  const paidOrders = orders.filter((o) => o.status === "Lunas");

  const revenue = paidOrders.reduce((sum, o) => sum + orderTotal(o), 0);
  const cogs = paidOrders.reduce((sum, o) => sum + orderCost(o), 0);
  const shipping = paidOrders.reduce((sum, o) => sum + o.expense, 0);

  const firstDate = new Date(orders[0].date + "T00:00:00");
  const lastDate = new Date(orders[orders.length - 1].date + "T00:00:00");
  const monthsCovered =
    (lastDate.getFullYear() - firstDate.getFullYear()) * 12 +
    lastDate.getMonth() -
    firstDate.getMonth() +
    1;

  const operational = OPERATIONAL_EXPENSE_PER_MONTH * monthsCovered;
  const grossProfit = revenue - cogs;
  const netProfit = grossProfit - shipping - operational;
  const margin = revenue > 0 ? (netProfit / revenue) * 100 : 0;

  const monthly: { label: string; value: number }[] = months
    .slice(0, lastDate.getMonth() + 1)
    .map((label, i) => {
      const value = paidOrders
        .filter((o) => new Date(o.date + "T00:00:00").getMonth() === i)
        .reduce((sum, o) => sum + orderTotal(o), 0);
      return { label, value };
    });

  const maxMonthly = Math.max(...monthly.map((m) => m.value), 1);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6">
        <div className="mb-10">
          <h1 className="text-3xl font-bold uppercase tracking-widest text-white sm:text-4xl">
            Laporan Keuangan
          </h1>
          <p className="mt-3 text-zinc-400">
            Periode{" "}
            {`${formatDate(firstDate.toISOString().slice(0, 10))} — ${formatDate(
              lastDate.toISOString().slice(0, 10),
            )}`}{" "}
            (data dummy)
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Total Pendapatan", value: formatRupiah(revenue), accent: true },
            { label: "HPP (Harga Pokok)", value: formatRupiah(cogs) },
            { label: "Laba Kotor", value: formatRupiah(grossProfit) },
            { label: "Beban (Ongkir + Operasional)", value: formatRupiah(shipping + operational) },
            { label: "Laba Bersih", value: formatRupiah(netProfit), accent: true },
            { label: "Margin Laba", value: `${margin.toFixed(1)}%` },
          ].map((card) => (
            <div
              key={card.label}
              className={`rounded-xl border p-6 ${
                card.accent
                  ? "border-white/20 bg-white text-black"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <p
                className={`text-sm ${
                  card.accent ? "text-zinc-600" : "text-zinc-400"
                }`}
              >
                {card.label}
              </p>
              <p className="mt-2 text-2xl font-bold">{card.value}</p>
            </div>
          ))}
        </section>

        <section className="mt-12 rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-zinc-400">
            Pendapatan per Bulan
          </h2>
          <div className="flex h-40 items-end gap-3">
            {monthly.map((m) => (
              <div key={m.label} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs text-zinc-400">
                  {m.value > 0 ? formatRupiah(m.value) : "-"}
                </span>
                <div
                  className="w-full rounded-t-md bg-zinc-300"
                  style={{
                    height: `${Math.max((m.value / maxMonthly) * 100, 3)}%`,
                  }}
                />
                <span className="text-xs text-zinc-500">{m.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-zinc-400">
            Daftar Order
          </h2>
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-500">
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Tanggal</th>
                  <th className="px-4 py-3">Pelanggan</th>
                  <th className="px-4 py-3">Produk</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Subtotal</th>
                  <th className="px-4 py-3 text-right">Laba</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const itemsText = order.items
                    .map(
                      (item) =>
                        `${getProduct(item.productId)?.name ?? "Produk"} (${item.size}) x${item.qty}`,
                    )
                    .join(", ");
                  const total = orderTotal(order);
                  const profit = total - orderCost(order) - order.expense;
                  return (
                    <tr
                      key={order.id}
                      className="border-b border-white/5 last:border-0"
                    >
                      <td className="px-4 py-3 font-medium text-white">
                        {order.id}
                      </td>
                      <td className="px-4 py-3 text-zinc-400">
                        {formatDate(order.date)}
                      </td>
                      <td className="px-4 py-3 text-zinc-300">
                        {order.customer}
                      </td>
                      <td className="px-4 py-3 text-zinc-400">{itemsText}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-md px-2 py-1 text-xs font-semibold ${
                            order.status === "Lunas"
                              ? "bg-emerald-500/15 text-emerald-400"
                              : "bg-amber-500/15 text-amber-400"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right text-zinc-200">
                        {formatRupiah(total)}
                      </td>
                      <td className="px-4 py-3 text-right text-emerald-400">
                        {formatRupiah(profit)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
