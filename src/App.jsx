
import { useMemo, useState } from "react";

const initialTransactions = [
  {
    id: 1,
    beforebalance: 130000,
    amount: 4250,
    afterbalance: 125750,
    type: "withdraw",
    description: "Online payment",
    date: "Today",
  },
  {
    id: 2,
    beforebalance: 100000,
    amount: 30000,
    afterbalance: 130000,
    type: "deposit",
    description: "Salary payment",
    date: "Yesterday",
  },
];

const formatMoney = (amount) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 2,
  }).format(amount);

export default function App() {
  const [balance, setBalance] = useState(125750);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [activeFilter, setActiveFilter] = useState("all");
  const [modalType, setModalType] = useState(null);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const totalDeposits = useMemo(
    () =>
      transactions
        .filter((item) => item.type === "deposit")
        .reduce((sum, item) => sum + item.amount, 0),
    [transactions]
  );

  const totalWithdrawals = useMemo(
    () =>
      transactions
        .filter((item) => item.type === "withdraw")
        .reduce((sum, item) => sum + item.amount, 0),
    [transactions]
  );

  const filteredTransactions = transactions.filter((item) =>
    activeFilter === "all" ? true : item.type === activeFilter
  );

  const openModal = (type) => {
    setModalType(type);
    setAmount("");
    setDescription("");
    setError("");
    setSuccess("");
  };

  const closeModal = () => {
    setModalType(null);
    setError("");
  };

  const handleTransaction = (e) => {
    e.preventDefault();

    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    if (modalType === "withdraw" && value > balance) {
      setError("Insufficient funds. Please enter a smaller amount.");
      return;
    }

    const newBalance =
      modalType === "deposit" ? balance + value : balance - value;

    const newTransaction = {
      id: Date.now(),
      beforebalance: balance,
      amount: value,
      afterbalance: newBalance,
      type: modalType,
      description:
        description.trim() ||
        (modalType === "deposit" ? "Cash deposit" : "Cash withdrawal"),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    setBalance(newBalance);
    setTransactions((prev) => [newTransaction, ...prev]);
    setSuccess(
      modalType === "deposit"
        ? "Deposit completed successfully!"
        : "Withdrawal completed successfully!"
    );

    setModalType(null);
    setAmount("");
    setDescription("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800">
      {/* Sidebar + Main */}
      <div className="mx-auto flex min-h-screen max-w-[1600px]">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-100 bg-white px-7 py-8 lg:flex">
          <div className="mb-14 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-xl font-bold text-white shadow-lg shadow-blue-200">
              F
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                Finora
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-slate-400">
                Digital Banking
              </p>
            </div>
          </div>

          <p className="mb-4 text-[11px] font-bold uppercase tracking-[2px] text-slate-400">
            Workspace
          </p>

          <nav className="space-y-2">
            <a
              href="#overview"
              className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3.5 font-semibold text-blue-700"
            >
              <span>▦</span> Overview
            </a>
            <a
              href="#transactions"
              className="flex items-center gap-3 rounded-xl px-4 py-3.5 font-medium text-slate-500 transition hover:bg-slate-50 hover:text-blue-700"
            >
              <span>↔</span> Transactions
            </a>
          </nav>

          <div className="mt-auto rounded-2xl bg-slate-900 p-5 text-white">
            <div className="mb-3 text-2xl">✦</div>
            <h3 className="mb-2 font-bold">Smart Banking</h3>
            <p className="text-xs leading-5 text-slate-400">
              Manage your money with a simple and secure experience.
            </p>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-700">
              <div className="h-full w-3/4 rounded-full bg-blue-500" />
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:px-10 lg:py-10">
          {/* Header */}
          <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="mb-1 text-sm font-medium text-slate-400">
                Welcome back 👋
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Dashboard Overview
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Here's what's happening with your account today.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-500 sm:block">
                ◷ {new Date().toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 ring-4 ring-white">
                DA
              </div>
            </div>
          </header>

          {/* Balance Card */}
          <section id="overview" className="mb-7">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#101d46] via-[#173c80] to-[#375fe5] p-7 text-white shadow-2xl shadow-blue-200/60 sm:p-9">
              <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border-[45px] border-white/[0.05]" />
              <div className="absolute -bottom-32 right-32 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-blue-100">
                      Total Available Balance
                    </p>
                    <p className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
                      {formatMoney(balance)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur-md">
                    ● Active Account
                  </div>
                </div>

                <div className="mt-9 flex flex-wrap items-end justify-between gap-5">
                  <div>
                    <p className="text-xs text-blue-200">Account holder</p>
                    <p className="mt-1 font-semibold">Dina Abdel Hamid</p>
                    <p className="mt-3 text-xs tracking-widest text-blue-200">
                      •••• •••• •••• 2849
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => openModal("deposit")}
                      className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-800 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
                    >
                      + Deposit
                    </button>
                    <button
                      onClick={() => openModal("withdraw")}
                      className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/20"
                    >
                      ↗ Withdraw
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              title="Total Deposits"
              amount={formatMoney(totalDeposits)}
              icon="↙"
              color="green"
              subtitle="Money received"
            />
            <StatCard
              title="Total Withdrawals"
              amount={formatMoney(totalWithdrawals)}
              icon="↗"
              color="red"
              subtitle="Money spent"
            />
            <StatCard
              title="Total Transactions"
              amount={transactions.length}
              icon="⇄"
              color="purple"
              subtitle="All account activity"
            />
          </section>

          {/* Transaction History */}
          <section
            id="transactions"
            className="overflow-hidden rounded-[24px] border border-slate-100 bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-6 sm:px-8">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Transaction History
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Track and manage your recent activity
                </p>
              </div>

              <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
                {["all", "deposit", "withdraw"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold capitalize transition ${
                      activeFilter === filter
                        ? "bg-white text-blue-700 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {filter === "all" ? "All" : filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left">
                <thead>
                  <tr className="bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <th className="px-6 py-4 sm:px-8">Transaction</th>
                    <th className="px-4 py-4">Date</th>
                    <th className="px-4 py-4">Before Balance</th>
                    <th className="px-4 py-4">Amount</th>
                    <th className="px-4 py-4">After Balance</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredTransactions.map((item) => (
                    <tr
                      key={item.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-6 py-5 sm:px-8">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-bold ${
                              item.type === "deposit"
                                ? "bg-emerald-50 text-emerald-600"
                                : "bg-rose-50 text-rose-500"
                            }`}
                          >
                            {item.type === "deposit" ? "↓" : "↑"}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-800">
                              {item.description}
                            </p>
                            <p className="mt-1 text-xs capitalize text-slate-400">
                              {item.type}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-5 text-xs text-slate-500">
                        {item.date}
                      </td>
                      <td className="px-4 py-5 text-xs font-medium text-slate-500">
                        {formatMoney(item.beforebalance)}
                      </td>
                      <td
                        className={`px-4 py-5 text-sm font-bold ${
                          item.type === "deposit"
                            ? "text-emerald-600"
                            : "text-rose-500"
                        }`}
                      >
                        {item.type === "deposit" ? "+" : "-"}
                        {formatMoney(item.amount)}
                      </td>
                      <td className="px-4 py-5 text-xs font-semibold text-slate-700">
                        {formatMoney(item.afterbalance)}
                      </td>
                      <td className="px-6 py-5">
                        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-600">
                          Completed
                        </span>
                      </td>
                    </tr>
                  ))}

                  {filteredTransactions.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-6 py-16 text-center">
                        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl text-slate-400">
                          ⇄
                        </div>
                        <p className="font-bold text-slate-700">
                          No transactions found
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                          Your transactions will appear here.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-400 sm:px-8">
              Showing {filteredTransactions.length} transactions
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-8 flex flex-wrap justify-between gap-2 text-xs text-slate-400">
            <p>© 2026 Finora. All rights reserved.</p>
            <p>Designed & developed by Dina Abdel Hamid</p>
          </footer>
        </main>
      </div>

      {/* Transaction Modal */}
      {modalType && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-md rounded-[28px] bg-white p-7 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-slate-400">
                  New Transaction
                </p>
                <h3 className="text-2xl font-extrabold capitalize text-slate-900">
                  {modalType}
                </h3>
              </div>
              <button
                onClick={closeModal}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-xl text-slate-500 transition hover:bg-slate-200"
                aria-label="Close dialog"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleTransaction}>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Amount (EGP)
              </label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                autoFocus
                className="mb-5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-lg font-bold outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />

              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Description
              </label>
              <input
                type="text"
                maxLength={60}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Shopping, Salary..."
                className="mb-5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />

              {error && (
                <p className="mb-4 rounded-xl bg-rose-50 p-3 text-sm font-medium text-rose-600">
                  {error}
                </p>
              )}

              <div className="mb-6 rounded-xl bg-blue-50 p-4">
                <p className="text-xs text-blue-500">Current Balance</p>
                <p className="mt-1 font-bold text-blue-900">
                  {formatMoney(balance)}
                </p>
              </div>

              <button
                type="submit"
                className={`w-full rounded-xl py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 ${
                  modalType === "deposit"
                    ? "bg-blue-600 shadow-blue-200 hover:bg-blue-700"
                    : "bg-slate-900 shadow-slate-200 hover:bg-slate-800"
                }`}
              >
                Confirm {modalType}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="fixed bottom-6 right-6 z-[60] max-w-sm rounded-2xl bg-emerald-600 px-6 py-4 text-sm font-semibold text-white shadow-xl">
          ✓ {success}
          <button
            onClick={() => setSuccess("")}
            className="ml-4 text-white/80 hover:text-white"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, amount, icon, color, subtitle }) {
  const styles = {
    green: "bg-emerald-50 text-emerald-600",
    red: "bg-rose-50 text-rose-500",
    purple: "bg-violet-50 text-violet-600",
  };

  return (
    <div className="rounded-[22px] border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-500">{title}</p>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl font-bold ${styles[color]}`}>
          {icon}
        </div>
      </div>
      <h3 className="break-words text-2xl font-extrabold tracking-tight text-slate-900">
        {amount}
      </h3>
      <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}
