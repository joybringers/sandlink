import type { Metadata } from "next";
import { MapPin, Phone, Clock, Package, ChevronRight, Truck } from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";
import { OrderSteps } from "@/components/ui/OrderSteps";

export const metadata: Metadata = { title: "Active delivery" };

const DELIVERY = {
  orderId: "SL-2026-00812",
  sand: "Plaster Sand · 1 load",
  truck: "10T truck",
  slot: "Mon 17 Nov · Morning",
  buyer: "Buyer in Ikwo",
  address: "Behind Community Secondary School, Ikwo LGA",
  phone: "+234 807 XXX XXXX",
  deliveryCode: "7294",
  sellerName: "Obinna Sand Supplies",
};

export default function DriverDeliveryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar title="Active delivery" />

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-sm mx-auto space-y-5">

          {/* Order badge */}
          <div
            className="rounded-3xl p-5"
            style={{ background: "linear-gradient(135deg, #154880, #0D3362)" }}
          >
            <p className="text-xs text-river-200 mb-1">Active delivery</p>
            <p className="text-xl font-bold text-white">{DELIVERY.orderId}</p>
            <p className="text-river-200 text-sm mt-1">
              {DELIVERY.sand} &middot; {DELIVERY.truck}
            </p>
            <p className="text-river-200 text-sm">{DELIVERY.slot}</p>
          </div>

          {/* Step tracker */}
          <div className="card p-5">
            <p className="text-xs text-ink-400 font-medium uppercase tracking-wide mb-4">
              Delivery progress
            </p>
            <OrderSteps current="on_way" />
          </div>

          {/* Delivery address */}
          <div className="card p-5">
            <h2 className="text-lg font-bold text-ink mb-4">Drop-off address</h2>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-river" />
              </div>
              <div>
                <p className="text-sm text-ink-500">Buyer in {DELIVERY.buyer.split(" in ")[1]}</p>
                <p className="text-base font-semibold text-ink mt-0.5">{DELIVERY.address}</p>
              </div>
            </div>
            <a
              href={`tel:${DELIVERY.phone}`}
              className="w-full h-12 flex items-center justify-center gap-2 bg-river-50 text-river font-semibold rounded-xl hover:bg-river-100 transition-fast"
            >
              <Phone size={18} />
              Call buyer
            </a>
          </div>

          {/* Delivery code entry */}
          <div className="card p-5">
            <h2 className="text-lg font-bold text-ink mb-2">Enter delivery code</h2>
            <p className="text-sm text-ink-500 mb-5">
              Ask the buyer for their 4-digit code on arrival. Enter it here to confirm delivery.
            </p>
            <div className="flex justify-center gap-3 mb-5">
              {[0, 1, 2, 3].map((i) => (
                <input
                  key={i}
                  type="number"
                  inputMode="numeric"
                  maxLength={1}
                  className="w-16 h-16 text-center text-2xl font-bold bg-ink-50 border-2 border-ink-200 rounded-2xl text-ink focus:border-river focus:bg-white transition-fast"
                  aria-label={`Code digit ${i + 1}`}
                />
              ))}
            </div>
            <button className="btn-primary w-full">
              Confirm delivery
            </button>
          </div>

          {/* Load details */}
          <div className="card p-5">
            <h2 className="text-lg font-bold text-ink mb-4">Load details</h2>
            <div className="space-y-3">
              {[
                { Icon: Package, label: "Sand", value: DELIVERY.sand },
                { Icon: Truck,   label: "Truck", value: DELIVERY.truck },
                { Icon: Clock,   label: "Slot",  value: DELIVERY.slot },
              ].map((r) => (
                <div key={r.label} className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <r.Icon size={16} className="text-ink-400" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-400">{r.label}</p>
                    <p className="text-sm font-semibold text-ink">{r.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Problem */}
          <div className="card p-4 flex items-center justify-between cursor-pointer hover:shadow-card-hover transition-all">
            <p className="text-base font-medium text-ink">Problem with this delivery?</p>
            <ChevronRight size={16} className="text-ink-300" />
          </div>

        </div>
      </main>
    </div>
  );
}
