"use client";

import React from "react";
import { Loader2, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useManualVerifyPayment } from "@/query/admin/payment";
import { useGetTracks } from "@/query/training/tracks";
import { useGetAllTypes } from "@/query/admin/types";
import { useGetAllSubTypes } from "@/query/admin/type-subs";
import { IManualVerifyPaymentRequest } from "@/types/training/payments";
import { notify, getApiErrorMessage } from "@/utils/notify";

type CourseType = IManualVerifyPaymentRequest["type"];

const COURSE_TYPES: { value: CourseType; label: string }[] = [
  { value: "training_track", label: "Training Track" },
  { value: "type", label: "Type" },
  { value: "sub_type", label: "Sub Type" },
];

const PRICE_TYPES: {
  value: IManualVerifyPaymentRequest["price_type"];
  label: string;
}[] = [
  { value: "price_ngn", label: "Naira (NGN)" },
  { value: "price_gbp", label: "Pounds (GBP)" },
];

const initialForm = {
  email: "",
  type: "training_track" as CourseType,
  course_id: "",
  price_type: "price_ngn" as IManualVerifyPaymentRequest["price_type"],
};

export default function ManualPaymentVerification() {
  const [form, setForm] = React.useState(initialForm);
  const verifyMutation = useManualVerifyPayment();

  const { data: tracks, isLoading: tracksLoading } = useGetTracks();
  const { data: typesRes, isLoading: typesLoading } = useGetAllTypes();
  const { data: subTypesRes, isLoading: subTypesLoading } = useGetAllSubTypes();

  // Track title lookup, so types/sub-types can show which track they belong to.
  // Keys are coerced to strings to guard against number/string id mismatches.
  const trackTitleById = React.useMemo(() => {
    const map = new Map<string, string>();
    (tracks ?? []).forEach((t) => map.set(String(t.id), t.title));
    return map;
  }, [tracks]);

  // Options for the course dropdown, derived from the selected course type.
  const courseOptions = React.useMemo(() => {
    if (form.type === "training_track") {
      return (tracks ?? []).map((t) => ({ id: t.id, label: t.title }));
    }
    if (form.type === "type") {
      return (typesRes?.data ?? []).map((t) => {
        const track = trackTitleById.get(String(t.training_track_id));
        return {
          id: t.id,
          label: track ? `${t.title} (${track})` : t.title,
        };
      });
    }
    return (subTypesRes?.data ?? []).map((s) => {
      const track = trackTitleById.get(String(s.training_track_id));
      const base = s.type?.title ? `${s.type.title} › ${s.title}` : s.title;
      return {
        id: s.id,
        label: track ? `${base} (${track})` : base,
      };
    });
  }, [form.type, tracks, typesRes, subTypesRes, trackTitleById]);

  const coursesLoading =
    form.type === "training_track"
      ? tracksLoading
      : form.type === "type"
        ? typesLoading
        : subTypesLoading;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Changing the course type invalidates the previously selected course.
  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setForm((prev) => ({
      ...prev,
      type: e.target.value as CourseType,
      course_id: "",
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const courseId = Number(form.course_id);
    if (!form.email.trim() || !form.course_id || Number.isNaN(courseId)) {
      notify.error("Please provide the student's email and select a course.");
      return;
    }

    verifyMutation.mutate(
      {
        email: form.email.trim(),
        type: form.type,
        course_id: courseId,
        price_type: form.price_type,
      },
      {
        onSuccess: (data) => {
          notify.success(
            data?.message ||
              "Payment verified. The student has been enrolled and will receive login credentials by email.",
          );
          setForm(initialForm);
        },
        onError: (error) => {
          notify.error(
            getApiErrorMessage(
              error,
              "Failed to verify payment. Please check the details and try again.",
            ),
          );
        },
      },
    );
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-start gap-3">
        <div className="rounded-xl bg-teal/10 p-2.5 text-teal">
          <ShieldCheck size={20} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-[#00284F]">
            Manual Payment Verification
          </h2>
          <p className="text-sm text-gray-500">
            After confirming a bank-transfer receipt, enroll the student by
            entering the email they paid with and the course they purchased. The
            system creates the enrollment and emails their login credentials.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="mpv-email"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Student Email
          </label>
          <input
            id="mpv-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@example.com"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          />
        </div>

        <div>
          <label
            htmlFor="mpv-type"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Course Type
          </label>
          <select
            id="mpv-type"
            name="type"
            value={form.type}
            onChange={handleTypeChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          >
            {COURSE_TYPES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="mpv-course"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Course
          </label>
          <select
            id="mpv-course"
            name="course_id"
            value={form.course_id}
            onChange={handleChange}
            required
            disabled={coursesLoading}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20 disabled:opacity-50"
          >
            <option value="" disabled>
              {coursesLoading
                ? "Loading courses..."
                : courseOptions.length === 0
                  ? "No courses available"
                  : "Select a course"}
            </option>
            {courseOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="mpv-price-type"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Currency
          </label>
          <select
            id="mpv-price-type"
            name="price_type"
            value={form.price_type}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          >
            {PRICE_TYPES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={verifyMutation.isPending}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal px-4 py-2 text-sm font-bold text-white transition-all hover:bg-teal/90 hover:shadow-md disabled:opacity-50"
          >
            {verifyMutation.isPending ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <CheckCircle2 size={16} />
                Verify & Enroll
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
