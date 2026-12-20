import type { Company, CompanyStatus } from "~/types/company";

export const COMPANY_AVATAR_BY_STATUS: Record<CompanyStatus, string> = {
  pending: "bg-amber-500/15 text-amber-500 border border-amber-500/20",
  active: "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20",
  suspended: "bg-red-500/15 text-red-400 border border-red-500/20",
};

/** "GoBus Egypt" → "gobus-egypt" (used in /companies/<slug>) */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** "#CMP-0004" style reference shown on the details page */
export function companyCode(company: Pick<Company, "id">): string {
  return `#CMP-${String(company.id).padStart(4, "0")}`;
}

// Mock data until the API exists
export const COMPANIES_MOCK: Omit<Company, "slug">[] = [
  { id: 1, name: "Red Sea Express", initials: "RS", avatarClass: COMPANY_AVATAR_BY_STATUS.pending, email: "ops@redseaexpress.eg", activeTrips: 14, totalBookings: 0, status: "pending", joinDate: "May 14, 2025" },
  { id: 2, name: "Delta Coaches", initials: "DC", avatarClass: COMPANY_AVATAR_BY_STATUS.pending, email: "admin@deltacoaches.eg", activeTrips: 8, totalBookings: 0, status: "pending", joinDate: "May 14, 2025" },
  { id: 3, name: "GoBus Egypt", initials: "GB", avatarClass: COMPANY_AVATAR_BY_STATUS.active, email: "partners@gobus.eg", activeTrips: 142, totalBookings: 68420, status: "active", joinDate: "Mar 10, 2023" },
  { id: 4, name: "NileBus Express", initials: "NB", avatarClass: COMPANY_AVATAR_BY_STATUS.active, email: "dispatch@nilebus.eg", activeTrips: 98, totalBookings: 45190, status: "active", joinDate: "Mar 22, 2023" },
  { id: 5, name: "SuperJet", initials: "SJ", avatarClass: COMPANY_AVATAR_BY_STATUS.active, email: "fleet@superjet.eg", activeTrips: 86, totalBookings: 39810, status: "active", joinDate: "Jun 05, 2023" },
  { id: 6, name: "Blue Bus", initials: "BB", avatarClass: COMPANY_AVATAR_BY_STATUS.active, email: "support@bluebus.eg", activeTrips: 64, totalBookings: 24300, status: "active", joinDate: "Sep 18, 2023" },
  { id: 7, name: "Upper Egypt Travel", initials: "UE", avatarClass: COMPANY_AVATAR_BY_STATUS.suspended, email: "info@upperegypt.eg", activeTrips: 0, totalBookings: 12450, status: "suspended", joinDate: "Nov 02, 2023" },
  { id: 8, name: "White Bus", initials: "WB", avatarClass: COMPANY_AVATAR_BY_STATUS.active, email: "ops@whitebus.eg", activeTrips: 41, totalBookings: 15620, status: "active", joinDate: "Feb 14, 2024" },
];

export function findCompanyBySlug(slug: string): Company | undefined {
  const found = COMPANIES_MOCK.find((c) => slugify(c.name) === slug);
  return found && { ...found, slug };
}
