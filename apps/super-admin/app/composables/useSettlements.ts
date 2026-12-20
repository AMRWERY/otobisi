import type { OperatorSettlement } from "~/types/settlements";

export const PLATFORM_DEFAULT_RATE = 8;

export const SETTLEMENT_CYCLES = [
  "Next settlement cycle (May 16 – May 31, 2025)",
  "Immediate cycle (Current Period)",
  "Next fiscal quarter",
];

const AVATAR = {
  active: "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20",
  suspended: "bg-red-500/15 text-red-400 border border-red-500/20",
  pending: "bg-amber-500/15 text-amber-500 border border-amber-500/20",
};

export function useSettlements() {
  // Mock data until the API exists
  const rows = ref<OperatorSettlement[]>([
    { id: 1, name: "GoBus Egypt", initials: "GB", avatarClass: AVATAR.active, bookingsCount: 14820, grossRevenue: 6420000, commissionRate: 6.5, isCustom: true },
    { id: 2, name: "NileBus Express", initials: "NB", avatarClass: AVATAR.active, bookingsCount: 9310, grossRevenue: 4185500, commissionRate: 8, isCustom: false },
    { id: 3, name: "SuperJet", initials: "SJ", avatarClass: AVATAR.active, bookingsCount: 11450, grossRevenue: 5120000, commissionRate: 8, isCustom: false },
    { id: 4, name: "Blue Bus", initials: "BB", avatarClass: AVATAR.active, bookingsCount: 6840, grossRevenue: 3090000, commissionRate: 7, isCustom: true },
    { id: 5, name: "White Bus", initials: "WB", avatarClass: AVATAR.active, bookingsCount: 4120, grossRevenue: 1845000, commissionRate: 8, isCustom: false },
    { id: 6, name: "Upper Egypt Travel", initials: "UE", avatarClass: AVATAR.suspended, bookingsCount: 7910, grossRevenue: 3480000, commissionRate: 8, isCustom: false },
    { id: 7, name: "Delta Coaches", initials: "DC", avatarClass: AVATAR.pending, bookingsCount: 5230, grossRevenue: 2140000, commissionRate: 8, isCustom: false },
  ]);

  // ── Drawer state ──────────────────────────────────────
  const selected = ref<OperatorSettlement | null>(null);
  const overrideEnabled = ref(false);
  const customRate = ref(PLATFORM_DEFAULT_RATE);
  const cycle = ref(SETTLEMENT_CYCLES[0]!);

  function openDrawer(operator: OperatorSettlement) {
    selected.value = operator;
    overrideEnabled.value = operator.isCustom;
    customRate.value = operator.commissionRate;
    cycle.value = SETTLEMENT_CYCLES[0]!;
  }

  function closeDrawer() {
    selected.value = null;
  }

  // ── Live impact preview ───────────────────────────────
  const effectiveRate = computed(() =>
    overrideEnabled.value ? customRate.value : PLATFORM_DEFAULT_RATE,
  );

  const grossVolume = computed(() => selected.value?.grossRevenue ?? 0);

  const platformFee = computed(
    () => (grossVolume.value * effectiveRate.value) / 100,
  );

  const netPayout = computed(() => grossVolume.value - platformFee.value);

  /** "-1.5% vs default" / "+0.5% vs default" / "Default 8.0%" */
  const rateDeltaLabel = computed(() => {
    if (!overrideEnabled.value) {
      return `Default ${PLATFORM_DEFAULT_RATE.toFixed(1)}%`;
    }
    const diff = customRate.value - PLATFORM_DEFAULT_RATE;
    return `${diff < 0 ? "-" : "+"}${Math.abs(diff).toFixed(1)}% vs default`;
  });

  function saveOverride() {
    if (selected.value) {
      selected.value.commissionRate = effectiveRate.value;
      selected.value.isCustom = overrideEnabled.value;
    }
    closeDrawer();
  }

  return {
    rows,
    selected,
    overrideEnabled,
    customRate,
    cycle,
    effectiveRate,
    grossVolume,
    platformFee,
    netPayout,
    rateDeltaLabel,
    openDrawer,
    closeDrawer,
    saveOverride,
  };
}
