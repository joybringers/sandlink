"use client";

export const dynamic = "force-dynamic";


import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft, Truck, Package, Clock, CheckCircle2,
  AlertTriangle, XCircle, MapPin, Phone, User, Loader2, AlertCircle
} from "lucide-react";

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

type OrderStatus = "PENDING" | "PAID" | "ACCEPTED" | "ASSIGNED" | "IN_TRANSIT" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "DISPUTED";

const STATUS_CFG: Record<OrderStatus, { label: string; badge: string; Icon: typeof Clock }> = {
  PENDING:    { label: "Pending payment",        badge: "badge-gray",   Icon: Clock         },
  PAID:       { label: "New — awaiting seller",  badge: "badge-blue",   Icon: Clock         },
  ACCEPTED:   { label: "Seller accepted",        badge: "badge-blue",   Icon: CheckCircle2  },
  ASSIGNED:   { label: "Driver assigned",        badge: "badge-orange", Icon: Truck         },
  IN_TRANSIT: { label: "On the way",             badge: "badge-orange", Icon: Truck         },
  DELIVERED:  { label: "Delivered",              badge: "badge-orange", Icon: CheckCircle2  },
  COMPLETED:  { label: "Completed",              badge: "badge-green",  Icon: CheckCircle2  },
  CANCELLED:  { label: "Cancelled",              badge: "badge-gray",   Icon: XCircle       },
  DISPUTED:   { label: "Disputed",               badge: "badge-red",    Icon: AlertTriangle },
};

const SAND: Record<string, string> = { SHARP: "Sharp Sand", PLASTER: "Plaster Sand", FILLING: "Filling Sand" };

type Driver = { id: string; fullName: string; phone: string };
type Order = {
  id: string; reference: string; status: OrderStatus; totalAmount: number;
  deliveryAddress: string; deliveryLga: string; deliveryLandmark?: string; createdAt: string;
  buyer: { phone: string };
  items: { id: string; loadType: string; quantity: number; unitPrice: number; listing: { sandType: string; seller: { businessName: string; phone: string } } }[];
  payment?: { status: string };
  delivery?: { driverFee: number; confirmCode: string; driver: { fullName: string; phone: string } };
};

export default function AdminOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder]     = useState<Order | null>(null);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [driverId, setDriverId]       = useState("");
  const [driverFee, setDriverFee]     = useState("");
  const [assigning, setAssigning]     = useState(false);
  const [assignError, setAssignError] = useState("");
  const [assigned, setAssigned]       = useState(false);

  useEffect(() => {
    Promise.all([
      fetch(`/api/admin/orders/${id}`).then((r) => r.json()),
      fetch("/api/admin/drivers").then((r) => r.json()),
    ]).then(([od, dd]) => {
      if (od.order) setOrder(od.order);
      if (dd.drivers) setDrivers(dd.drivers);
    }).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  async function handleAssign() {
    if (!driverId || !driverFee) { setAssignError("Select a driver and enter their fee."); return; }
    setAssigning(true); setAssignError("");
    try {
      const res = await fetch(`/api/admin/orders/${id}/assign-driver`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ driverId, driverFee: Number(driverFee) }),
      });
      const data = await res.json();
      if (!res.ok) { setAssignError(data.error ?? "Failed to assign driver"); setAssigning(false); return; }
      setOrder((prev) => prev ? { ...prev, status: "ASSIGNED" } : prev);
      setAssigned(true);
    } catch { setAssignError("Something went wrong. Try again."); setAssigning(false); }
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Loader2 size={24} className="animate-spin text-river" />
    </div>
  );

  if (!order) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
      <Package size={28} className="text-ink-200" />
      <p className="text-sm font-semibold text-ink">Order not found</p>
      <Link href="/admin/orders" className="text-river text-sm font-semibold hover:underline">Back</Link>
    </div>
  );

  const cfg = STATUS_CFG[order.status] ?? STATUS_CFG.PENDING;
  const StatusIcon = cfg.Icon;
  const seller = order.items[0]?.listing?.seller;
  const canAssign = order.status === "ACCEPTED" && !assigned;

  return (
    <div className="px-4 py-5 pb-16">
      <div className="page-wrapper max-w-2xl mx-auto space-y-4">

        <Link href="/admin/orders" className="inline-flex items-center gap-1.5 text-river font-semibold text-sm -ml-1 h-9 px-2 rounded-xl hover:bg-river-50 transition-fast">
          <ArrowLeft size={16} />All orders
        </Link>

        {/* Header */}
        <div className="card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-ink-400 font-semibold uppercase tracking-wider">Order</p>
              <h1 className="text-lg font-black text-ink mt-0.5">{order.reference}</h1>
              <p className="text-xs text-ink-400 mt-1">
                {new Date(order.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              </p>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${cfg.badge}`}>
              <StatusIcon size={12} />
              {cfg.label}
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-ink-100 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-ink-400">Order total</p>
              <p className="text-xl font-black text-ink">{fmt(Number(order.totalAmount))}</p>
            </div>
            {order.payment && (
              <span className={order.payment.status === "SUCCESS" ? "badge-green" : "badge-orange"}>
                {order.payment.status === "SUCCESS" ? "Paid" : order.payment.status}
              </span>
            )}
          </div>
        </div>

        {/* Items */}
        <div className="card p-5 space-y-3">
          <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider">Items</p>
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Package size={15} className="text-river" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{SAND[item.listing.sandType] ?? item.listing.sandType}</p>
                  <p className="text-xs text-ink-400">{item.quantity} &times; {item.loadType} load</p>
                </div>
              </div>
              <p className="text-sm font-bold text-ink">{fmt(Number(item.unitPrice) * item.quantity)}</p>
            </div>
          ))}
        </div>

        {/* Parties */}
        <div className="grid grid-cols-2 gap-3">
          <div className="card p-4">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">Buyer</p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <User size={14} className="text-ink-400" />
              </div>
              <p className="text-xs font-bold text-ink truncate">{order.buyer.phone}</p>
            </div>
          </div>
          <div className="card p-4">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">Seller</p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Package size={14} className="text-river" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-ink truncate">{seller?.businessName ?? "—"}</p>
                {seller?.phone && (
                  <a href={`tel:${seller.phone}`} className="text-xs text-river hover:underline flex items-center gap-1 mt-0.5">
                    <Phone size={10} />{seller.phone}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="card p-4 flex items-start gap-3">
          <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
            <MapPin size={15} className="text-success" />
          </div>
          <div>
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-1">Delivery address</p>
            <p className="text-sm font-bold text-ink">{order.deliveryAddress}</p>
            {order.deliveryLandmark && <p className="text-xs text-ink-400 mt-0.5">{order.deliveryLandmark}</p>}
            <p className="text-xs text-ink-400 mt-0.5">{order.deliveryLga} LGA</p>
          </div>
        </div>

        {/* Assigned driver display */}
        {order.delivery && (
          <div className="card p-5 space-y-3">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider">Assigned driver</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Truck size={18} className="text-river" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-ink">{order.delivery.driver.fullName}</p>
                <a href={`tel:${order.delivery.driver.phone}`} className="text-xs text-river hover:underline flex items-center gap-1 mt-0.5">
                  <Phone size={10} />{order.delivery.driver.phone}
                </a>
              </div>
              <div className="text-right">
                <p className="text-xs text-ink-400">Fee</p>
                <p className="text-sm font-bold text-ink">{fmt(Number(order.delivery.driverFee))}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-3 py-2.5 bg-ink-50 rounded-xl">
              <p className="text-xs text-ink-500 font-medium flex-1">Buyer confirm code</p>
              <p className="text-lg font-black text-ink tracking-[0.3em]">{order.delivery.confirmCode}</p>
            </div>
          </div>
        )}

        {/* Assign driver form */}
        {canAssign && (
          <div className="card p-5 space-y-4">
            <div>
              <p className="text-sm font-bold text-ink">Assign a driver</p>
              <p className="text-xs text-ink-400 mt-0.5">A 4-digit confirm code will be sent to the buyer by SMS once assigned.</p>
            </div>

            {assignError && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-danger-50 border border-danger-100">
                <AlertCircle size={13} className="text-danger flex-shrink-0 mt-0.5" />
                <p className="text-xs text-danger">{assignError}</p>
              </div>
            )}

            <div>
              <label className="input-label">Driver</label>
              {drivers.length === 0
                ? <p className="text-xs text-ink-400 py-2">No active drivers. Register one first.</p>
                : (
                  <select className="input text-ink bg-white" value={driverId} onChange={(e) => setDriverId(e.target.value)}>
                    <option value="">Select driver&hellip;</option>
                    {drivers.map((d) => <option key={d.id} value={d.id}>{d.fullName} &middot; {d.phone}</option>)}
                  </select>
                )
              }
            </div>

            <div>
              <label className="input-label">Driver fee</label>
              <div className="flex items-center gap-2">
                <div className="flex items-center px-3 bg-white border border-ink-200 rounded-[0.625rem] text-sm font-bold text-ink-500 flex-shrink-0 select-none h-11">{"₦"}</div>
                <input
                  type="number" inputMode="numeric" placeholder="1500" min={500} step={100}
                  value={driverFee} onChange={(e) => setDriverFee(e.target.value)}
                  className="input flex-1"
                />
              </div>
            </div>

            <button
              onClick={handleAssign}
              disabled={assigning || drivers.length === 0}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {assigning ? <><Loader2 size={16} className="animate-spin" /> Assigning&hellip;</> : <><Truck size={16} /> Assign driver</>}
            </button>
          </div>
        )}

        {assigned && (
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 border border-green-100">
            <CheckCircle2 size={18} className="text-success flex-shrink-0" />
            <div>
              <p className="text-sm font-bold text-ink">Driver assigned</p>
              <p className="text-xs text-ink-400 mt-0.5">Buyer and driver have been notified.</p>
            </div>
          </div>
        )}

        {order.status === "PAID" && (
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-100">
            <Clock size={15} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-ink-600 leading-relaxed">
              Waiting for the seller to accept this order before a driver can be assigned.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
