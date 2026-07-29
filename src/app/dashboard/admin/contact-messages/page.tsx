"use client";

import { useMemo, useState } from "react";
import {
  useAdminGetContactMessageById,
  useAdminGetContactMessages,
} from "@/query/training/contact-us";
import { Loader2, Eye, Search, Mail, Phone, X } from "lucide-react";

const formatDateTime = (value?: string) =>
  value ? new Date(value).toLocaleString() : "—";

function MessageDetailModal({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) {
  const { data: message, isLoading, isError } = useAdminGetContactMessageById(id);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-gray-100 bg-white px-6 py-4">
          <h2 className="text-lg font-bold text-[#00284F]">Contact Message</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full bg-gray-100 p-1.5 text-gray-500 hover:bg-gray-200"
          >
            <X size={16} />
          </button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-teal" />
          </div>
        ) : isError || !message ? (
          <div className="py-16 text-center text-gray-400">
            Could not load this message.
          </div>
        ) : (
          <div className="space-y-5 px-6 py-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400">
                Subject
              </p>
              <p className="mt-1 font-semibold text-[#00284F]">
                {message.subject}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  From
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  {message.name}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Received
                </p>
                <p className="mt-1 text-gray-600">
                  {formatDateTime(message.created_at)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Email
                </p>
                <a
                  href={`mailto:${message.email}`}
                  className="mt-1 flex items-center gap-1.5 text-teal hover:underline"
                >
                  <Mail size={14} />
                  {message.email}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Phone
                </p>
                {message.phone ? (
                  <a
                    href={`tel:${message.phone}`}
                    className="mt-1 flex items-center gap-1.5 text-teal hover:underline"
                  >
                    <Phone size={14} />
                    {message.phone}
                  </a>
                ) : (
                  <p className="mt-1 text-gray-400">Not provided</p>
                )}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400">
                Message
              </p>
              <p className="mt-2 whitespace-pre-wrap rounded-xl bg-gray-50 p-4 text-sm leading-relaxed text-gray-700">
                {message.message}
              </p>
            </div>

            <a
              href={`mailto:${message.email}?subject=Re: ${encodeURIComponent(
                message.subject,
              )}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00677D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#00677D]/90"
            >
              <Mail size={16} />
              Reply by email
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminContactMessagesPage() {
  const { data: messages, isLoading } = useAdminGetContactMessages();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const entries = messages ?? [];
    const term = search.trim().toLowerCase();
    if (!term) return entries;
    return entries.filter((entry) =>
      [entry.name, entry.email, entry.phone, entry.subject, entry.message]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(term)),
    );
  }, [messages, search]);

  return (
    <div className="mx-auto max-w-6xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#00284F]">Contact Messages</h1>
          <p className="text-sm text-gray-500">
            Messages submitted through the contact form and advisor enquiries.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email or subject"
            className="h-10 w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 text-sm text-[#00284F] focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-teal" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-gray-400">
            {messages?.length
              ? "No messages match your search."
              : "No contact messages yet."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="text-xs uppercase text-gray-500">
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Subject</th>
                  <th className="px-4 py-3">Received</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map((entry) => (
                  <tr key={entry.id} className="text-gray-500">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-gray-900">
                        {entry.name}
                      </div>
                    </td>
                    <td className="px-4 py-3">{entry.email}</td>
                    <td className="px-4 py-3">{entry.phone || "—"}</td>
                    <td className="max-w-xs truncate px-4 py-3" title={entry.subject}>
                      {entry.subject}
                    </td>
                    <td className="px-4 py-3">
                      {formatDateTime(entry.created_at)}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedId(String(entry.id))}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-teal/10 px-3 py-1.5 text-xs font-semibold text-teal transition-all hover:bg-teal hover:text-white"
                      >
                        <Eye size={12} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedId && (
        <MessageDetailModal
          id={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}
