// Super-admin look for the shared V* components (auto-imported).
// VButton/VInput ship in the operator palette; these classes keep the
// super-admin indigo/navy colors while still rendering through the shared components.

const BTN_BASE = "inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors";

/** Solid indigo call-to-action */
export const SA_BTN_PRIMARY = `${BTN_BASE} px-4 py-2 rounded-xl bg-[#5D5FEF] hover:bg-[#4E50E6] text-white text-xs font-semibold shadow-xs active:scale-98`;

/** White / navy bordered button */
export const SA_BTN_OUTLINE = `${BTN_BASE} px-3.5 py-2 rounded-xl border text-xs font-semibold shadow-2xs bg-white dark:bg-[#0E1726] border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200`;

/** Borderless icon-only button (bell, hamburger, close) */
export const SA_BTN_ICON = `${BTN_BASE} p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800`;

/** Search field box for VInput variant="unstyled" */
export const SA_INPUT_BOX = "gap-2 px-3 py-1.5 rounded-xl border shadow-2xs bg-white dark:bg-[#0E1726] border-slate-200 dark:border-slate-800 focus-within:border-indigo-600 dark:focus-within:border-indigo-500 transition-colors";

export const SA_INPUT_TEXT = "text-xs text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500";
