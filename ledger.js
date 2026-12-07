/** Pure wallet simulation. All amounts are integer cents. */
const initialWallet = { balance: 12500, entries: [] };

function applyTransfer(state, input) {
  const { id, kind, cents } = input;
  if (typeof id !== "string" || id.trim() === "") throw new Error("A transfer ID is required.");
  if (kind !== "top-up" && kind !== "withdrawal") throw new Error("Unsupported operation.");
  if (!Number.isSafeInteger(cents) || cents < 1 || cents > 10000000) throw new Error("Enter an amount from $0.01 to $100,000.");
  const previous = state.entries.find((entry) => entry.id === id);
  if (previous) {
    if (previous.kind === kind && previous.cents === cents) return state;
    throw new Error("This transfer ID was already used.");
  }
  const balance = state.balance + (kind === "top-up" ? cents : -cents);
  if (balance < 0 || !Number.isSafeInteger(balance)) throw new Error("Insufficient balance or amount outside the demo range.");
  return { balance, entries: [{ id, kind, cents }, ...state.entries] };
}

function parseAmount(text) {
  const m = /^([0-9]{1,6})(?:\.([0-9]{1,2}))?$/.exec(text.trim());
  return m ? Number(m[1]) * 100 + Number((m[2] ?? "").padEnd(2, "0")) : NaN;
}

module.exports = { applyTransfer, initialWallet, parseAmount };
