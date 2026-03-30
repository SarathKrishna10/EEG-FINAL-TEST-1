import { History, Download, FileAudio, FileSpreadsheet, UserCircle, Calendar } from "lucide-react";
import { format } from "date-fns";
import { useHistory } from "@/hooks/use-diagnostic";

export function PatientLookup({ userId }: { userId?: string }) {
  const { data: sessions, isLoading, error } = useHistory(userId);

  return (
    <div className="rounded-2xl p-6 flex flex-col gap-5" style={{ background: "#162c26", border: "1px solid #32675a" }}>
      <div className="flex items-center justify-between pb-4 border-b border-[#32675a]/50">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <History className="w-5 h-5 text-[#13ecb6]" /> 
          Diagnostic History
        </h3>
        <span className="text-sm font-medium text-[#92c9bb]">Scoped to your workspace</span>
      </div>

      <div className="flex-1 rounded-xl p-1 bg-black/20 border border-white/5 overflow-hidden">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-12 gap-3 text-[#92c9bb]">
            <div className="w-8 h-8 rounded-full border-2 animate-spin" style={{ borderColor: "rgba(19,236,182,0.3)", borderTopColor: "#13ecb6" }} />
            <p className="text-sm">Loading records...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center p-12 text-red-400 gap-3">
            <UserCircle className="w-10 h-10 opacity-20" />
            <p className="text-sm">Failed to load history.</p>
          </div>
        ) : !Array.isArray(sessions) || sessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-[#92c9bb] gap-3">
            <UserCircle className="w-10 h-10 opacity-20" />
            <p className="text-sm">No tests recorded yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-white">
              <thead className="bg-[#10221d] text-[#92c9bb] uppercase text-[10px] font-black tracking-wider border-b border-[#32675a]">
                <tr>
                  <th className="px-4 py-4">Patient Name</th>
                  <th className="px-4 py-4">Date & Time</th>
                  <th className="px-4 py-4">AI Verdict</th>
                  <th className="px-4 py-4 text-right">Data Export</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#32675a]/50">
                {Array.isArray(sessions) && sessions.length > 0 ? (
                  sessions.map((session: any) => (
                    <tr key={session.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-4 font-bold flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#13ecb6]/10 text-[#13ecb6] flex items-center justify-center font-bold border border-[#13ecb6]/20">
                          {session.patient_name?.charAt(0).toUpperCase() || "P"}
                        </div>
                        {session.patient_name || "Unknown Patient"}
                      </td>
                      <td className="px-4 py-4 text-[#92c9bb]">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(session.created_at).toLocaleString()}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="px-2.5 py-1 rounded-md font-bold text-xs" style={{ 
                          background: session.verdict === "HIGH RISK" ? "rgba(239,68,68,0.15)" : "rgba(19,236,182,0.15)", 
                          color: session.verdict === "HIGH RISK" ? "#f87171" : "#13ecb6" 
                        }}>
                          {session.verdict}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        {session.csv_url || session.heatmap_url ? (
                          <div className="flex items-center justify-end gap-2">
                            {session.heatmap_url && (
                              <a 
                                href={session.heatmap_url} 
                                target="_blank" 
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all hover:-translate-y-0.5"
                                style={{ background: "rgba(19,236,182,0.1)", color: "#13ecb6", border: "1px solid rgba(19,236,182,0.3)" }}
                              >
                                <FileAudio className="w-3.5 h-3.5" /> Spectrogram
                              </a>
                            )}
                            {session.csv_url && (
                              <a 
                                href={session.csv_url} 
                                target="_blank" 
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all hover:-translate-y-0.5"
                                style={{ background: "#13ecb6", color: "#0b1714", boxShadow: "0 4px 12px rgba(19,236,182,0.15)" }}
                              >
                                <Download className="w-3.5 h-3.5" /> CSV Data
                              </a>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-[#92c9bb]/50 italic">No files available</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-[#92c9bb]/50">No past sessions found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
