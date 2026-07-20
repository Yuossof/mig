"use client";

import { useState, useEffect } from "react";
import {
  Loader2,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  CheckCircle2,
  Circle,
  Star,
} from "lucide-react";

interface Lead {
  id: string;
  name: string;
  phone: string;
  serviceType: string;
  status: string;
  createdAt: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const statusConfig: Record<string, { label: string; icon: typeof Circle; color: string }> = {
  NEW: { label: "جديد", icon: Circle, color: "text-blue-400" },
  CONTACTED: { label: "تم التواصل", icon: CheckCircle, color: "text-yellow-400" },
  CONVERTED: { label: "تم التحويل", icon: Star, color: "text-green-400" },
};

const serviceTypeLabels: Record<string, string> = {
  COURSE_BOOKING: "حجز كورسات",
  OSD_EXAM: "امتحان OSD",
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [serviceFilter, setServiceFilter] = useState<string>("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function fetchLeads() {
      setLoading(true);
      const params = new URLSearchParams({
        page: String(page),
        limit: "20",
      });
      if (statusFilter) params.set("status", statusFilter);
      if (serviceFilter) params.set("serviceType", serviceFilter);
      if (search) params.set("search", search);

      try {
        const res = await fetch(`/api/admin/leads?${params}`, {
          signal: controller.signal,
        });
        if (res.ok && !cancelled) {
          const data = await res.json();
          setLeads(data.leads);
          setPagination(data.pagination);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchLeads();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [page, statusFilter, serviceFilter, search]);

  const updateStatus = async (leadId: string, status: string) => {
    const res = await fetch(`/api/admin/leads/${leadId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === leadId ? { ...l, status } : l))
      );
      showToast("تم الحفظ بنجاح");
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-xl font-black uppercase tracking-wider">البيانات</h1>
        <p className="text-sm text-gray-500 mt-1">
          {pagination?.total ?? 0} إجمالي البيانات
        </p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="بحث بالاسم أو رقم الهاتف..."
          className="flex-1 min-w-[200px] max-w-sm px-4 py-2.5 bg-white/5 border border-white/10 text-white rounded-lg outline-none focus:border-white/30 transition-colors text-sm placeholder:text-gray-600"
        />
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2.5 bg-[#1a1a1a] border border-white/10 text-white rounded-lg outline-none focus:border-white/30 transition-colors text-sm"
        >
          <option value="" className="bg-[#1a1a1a] text-white">كل الحالات</option>
          <option value="NEW" className="bg-[#1a1a1a] text-white">جديد</option>
          <option value="CONTACTED" className="bg-[#1a1a1a] text-white">تم التواصل</option>
          <option value="CONVERTED" className="bg-[#1a1a1a] text-white">تم التحويل</option>
        </select>
        <select
          value={serviceFilter}
          onChange={(e) => {
            setServiceFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2.5 bg-[#1a1a1a] border border-white/10 text-white rounded-lg outline-none focus:border-white/30 transition-colors text-sm"
        >
          <option value="" className="bg-[#1a1a1a] text-white">كل الخدمات</option>
          <option value="COURSE_BOOKING" className="bg-[#1a1a1a] text-white">حجز كورسات</option>
          <option value="OSD_EXAM" className="bg-[#1a1a1a] text-white">امتحان OSD</option>
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-6 h-6 text-gray-500 animate-spin" />
        </div>
      ) : leads.length === 0 ? (
        <div className="border border-white/10 rounded-xl p-12 text-center">
          <p className="text-gray-500 text-sm">لا توجد بيانات</p>
        </div>
      ) : (
        <div className="border border-white/10 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-4 py-3 text-right text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    الاسم
                  </th>
                  <th className="px-4 py-3 text-right text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    رقم الهاتف
                  </th>
                  <th className="px-4 py-3 text-right text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    نوع الخدمة
                  </th>
                  <th className="px-4 py-3 text-right text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    الحالة
                  </th>
                  <th className="px-4 py-3 text-right text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    التاريخ
                  </th>
                  <th className="px-4 py-3 text-right text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    الحالة
                  </th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => {
                  const sc = statusConfig[lead.status] ?? statusConfig.NEW;
                  const StatusIcon = sc.icon;
                  return (
                    <tr key={lead.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                      <td className="px-4 py-3 text-sm text-white">{lead.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-300 font-mono">{lead.phone}</td>
                      <td className="px-4 py-3 text-sm text-gray-300">
                        {serviceTypeLabels[lead.serviceType] ?? lead.serviceType}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${sc.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {sc.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500">
                        {new Date(lead.createdAt).toLocaleDateString("ar-EG")}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={lead.status}
                          onChange={(e) => updateStatus(lead.id, e.target.value)}
                          className="px-2 py-1 bg-[#1a1a1a] border border-white/10 text-white rounded text-xs outline-none"
                        >
                          <option value="NEW" className="bg-[#1a1a1a] text-white">جديد</option>
                          <option value="CONTACTED" className="bg-[#1a1a1a] text-white">تم التواصل</option>
                          <option value="CONVERTED" className="bg-[#1a1a1a] text-white">تم التحويل</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <p className="text-xs text-gray-500">
            صفحة {pagination.page} من {pagination.totalPages}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 border border-white/10 rounded-lg text-gray-400 hover:text-white disabled:opacity-30 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
              disabled={page === pagination.totalPages}
              className="p-2 border border-white/10 rounded-lg text-gray-400 hover:text-white disabled:opacity-30 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-green-500/10 border border-green-500/30 text-green-400 rounded-lg shadow-lg animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4" />
          <span className="text-sm font-bold">{toast}</span>
        </div>
      )}
    </div>
  );
}
