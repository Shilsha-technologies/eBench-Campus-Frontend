// src/pages/trainer/TrainerProfile.jsx
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  useStaffProfileQuery,
  useUpdateStaffProfileMutation,
} from "../../redux/services/trainingApi";
import Card from "../../components/student/shared/Card";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { Field, inputClass } from "../../components/student/shared/Field";
import { ErrorState, PageLoader } from "../../components/student/shared/States";
import { getErrorMessage, initials } from "../../components/student/shared/format";

export default function TrainerProfile() {
  const { data, isLoading, isError, error, refetch } = useStaffProfileQuery();
  const [updateProfile, { isLoading: isSaving }] = useUpdateStaffProfileMutation();

  const staff = data?.profile ?? data?.profile ?? {};
  console.log("kkko",data)
  const [form, setForm] = useState({ name: "", phone: "", expertise: "", bio: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!staff) return;
    setForm({
      name: staff.name ?? "",
      phone: staff.phone ?? "",
      expertise: (staff.expertise ?? []).join(", "),
      bio: staff.bio ?? "",
    });
  }, [staff.id]);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setErrors({ name: "Name is required" });
    setErrors({});
    try {
      await updateProfile({
        name: form.name.trim(),
        phone: form.phone.trim() || undefined,
        bio: form.bio.trim() || undefined,
        expertise: form.expertise
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
      }).unwrap();
      toast.success("Profile updated");
      refetch();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to update profile"));
    }
  };

  if (isLoading) return <PageLoader rows={1} />;
  if (isError) {
    return (
      <ErrorState
        error={error}
        onRetry={refetch}
        title="Couldn't load your profile"
      />
    );
  }

  return (
    <div
      className="min-h-full bg-[#F4F8FD] text-[#0F2744]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      <div className="max-w-3xl ">
        <PageHeader
          title="Profile"
          description="Your trainer account details. Email cannot be changed here."
        />

        <Card className="p-6">
          <div className="flex items-center gap-4 pb-5 border-b border-[#EEF3F9]">
            <span className="w-16 h-16 rounded-full bg-[#2B7FFF] text-white text-xl font-bold flex items-center justify-center shrink-0">
              {initials(staff.name)}
            </span>
            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-[#0F2744] truncate">
                {staff.name}
              </h2>
              <p className="text-sm text-slate-500 truncate">{staff.email}</p>
              <p className="text-[10px] text-[#2B7FFF] font-medium uppercase tracking-wide mt-0.5">
                {staff.staff_type ?? "Trainer"}
              </p>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="space-y-4 pt-5">
            <Field label="Full name" htmlFor="name" required error={errors.name}>
              <input
                id="name"
                className={inputClass(errors.name)}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
              />
            </Field>

            <Field label="Phone" htmlFor="phone" hint="7–20 digits, optional.">
              <input
                id="phone"
                className={inputClass()}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 9876543210"
              />
            </Field>

            <Field
              label="Bio"
              htmlFor="bio"
              hint="Tell us about yourself (optional)."
            >
              <textarea
                id="bio"
                className={inputClass()}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                placeholder="A brief description about yourself..."
                rows={3}
              />
            </Field>

            <Field
              label="Expertise"
              htmlFor="expertise"
              hint="Comma-separated. This replaces the existing list."
            >
              <input
                id="expertise"
                className={inputClass()}
                value={form.expertise}
                onChange={(e) =>
                  setForm({ ...form, expertise: e.target.value })
                }
                placeholder="Python, React, Data Science"
              />
            </Field>

            <div className="flex justify-end gap-2 pt-1">
              <Button
                variant="secondary"
                type="button"
                onClick={() =>
                  setForm({
                    name: staff.name ?? "",
                    phone: staff.phone ?? "",
                    bio: staff.bio ?? "",
                    expertise: (staff.expertise ?? []).join(", "),
                  })
                }
              >
                Reset
              </Button>
              <Button type="submit" loading={isSaving}>
                <Icon name="check" className="w-4 h-4" /> Save changes
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
