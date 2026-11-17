import type { Metadata } from "next";
import {
  CheckCircle2, AlertTriangle, Upload, FileText,
  LayoutDashboard, Package, List, Wallet, User
} from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "My documents" };

const DOCUMENTS = [
  {
    id: "id",
    label: "Government-issued ID",
    type: "NIN card",
    status: "verified",
    expiry: null,
    uploadedOn: "12 Aug 2026",
  },
  {
    id: "biz",
    label: "Business registration",
    type: "CAC certificate",
    status: "verified",
    expiry: "31 Dec 2027",
    uploadedOn: "12 Aug 2026",
  },
  {
    id: "licence",
    label: "Business licence",
    type: "Ebonyi State permit",
    status: "expiring",
    expiry: "01 Dec 2026",
    uploadedOn: "10 Jan 2026",
  },
];

const NAV = [
  { href: "/seller/dashboard", label: "Dashboard", Icon: LayoutDashboard, active: false },
  { href: "/seller/orders",    label: "Orders",    Icon: Package,          active: false },
  { href: "/seller/listings",  label: "Listings",  Icon: List,             active: false },
  { href: "/seller/payouts",   label: "Payouts",   Icon: Wallet,           active: false },
  { href: "/seller/account",   label: "Account",   Icon: User,             active: false },
];

export default function SellerDocumentsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream pb-24">

      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-ink-200/30">
        <div className="page-wrapper flex items-center justify-between h-16">
          <Logo size="sm" />
        </div>
      </header>

      <main className="flex-1 px-4 py-6">
        <div className="page-wrapper space-y-5">

          <div>
            <h1 className="text-2xl font-bold text-ink">My documents</h1>
            <p className="text-ink-500 text-sm mt-1">
              Keep your documents up to date to stay verified on SandLink.
            </p>
          </div>

          {/* Expiry warning */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertTriangle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-800">1 document expiring soon</p>
              <p className="text-sm text-amber-700 mt-0.5">
                Your business licence expires on 01 Dec 2026. Upload the renewed version now to avoid suspension.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {DOCUMENTS.map((doc) => (
              <div key={doc.id} className="card p-5">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    doc.status === "verified" ? "bg-river-50" :
                    doc.status === "expiring" ? "bg-amber-50" : "bg-ink-50"
                  }`}>
                    <FileText size={20} className={
                      doc.status === "verified" ? "text-river" :
                      doc.status === "expiring" ? "text-amber-600" : "text-ink-400"
                    } />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-base font-bold text-ink">{doc.label}</p>
                      {doc.status === "verified" && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                          <CheckCircle2 size={12} />
                          Verified
                        </span>
                      )}
                      {doc.status === "expiring" && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                          <AlertTriangle size={12} />
                          Expiring soon
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-ink-500">{doc.type}</p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-ink-400">
                      <span>Uploaded {doc.uploadedOn}</span>
                      {doc.expiry && <span>Expires {doc.expiry}</span>}
                    </div>
                  </div>
                </div>
                <button className="mt-4 w-full h-10 flex items-center justify-center gap-2 text-sm font-semibold text-river border border-river-200 rounded-xl hover:bg-river-50 transition-fast">
                  <Upload size={16} />
                  Upload new version
                </button>
              </div>
            ))}
          </div>

          {/* Add document */}
          <div className="card border-2 border-dashed border-ink-200 p-6 flex flex-col items-center gap-3 text-center hover:border-river-300 transition-fast cursor-pointer">
            <div className="w-12 h-12 rounded-2xl bg-river-50 flex items-center justify-center">
              <Upload size={24} className="text-river" />
            </div>
            <div>
              <p className="text-base font-bold text-ink">Add a document</p>
              <p className="text-sm text-ink-500">Add a business registration, licence or other document</p>
            </div>
          </div>

        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-ink-200/60 z-50">
        <div className="page-wrapper flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-fast ${
                n.active ? "text-river" : "text-ink-400 hover:text-ink-600"
              }`}
            >
              <n.Icon size={22} strokeWidth={n.active ? 2.5 : 2} />
              {n.label}
            </Link>
          ))}
        </div>
      </nav>

    </div>
  );
}
