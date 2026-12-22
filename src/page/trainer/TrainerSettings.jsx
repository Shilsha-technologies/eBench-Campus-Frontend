// src/pages/trainer/TrainerSettings.jsx
import { useState } from "react";
import toast from "react-hot-toast";
import { useStaffChangePasswordMutation } from "../../redux/services/trainingApi";
import Card from "../../components/student/shared/Card";
import Button from "../../components/student/shared/Button";
import Icon from "../../components/student/shared/Icon";
import PageHeader from "../../components/student/shared/PageHeader";
import { Field, inputClass } from "../../components/student/shared/Field";
import { getErrorMessage } from "../../components/student/shared/format";

const EMPTY = { current_password: "", new_password: "", confirm: "" };

export default function TrainerSettings() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [changePassword, { isLoading }] = useStaffChangePasswordMutation();

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.current_password) errs.current_password = "Current password is required";
    if (!form.new_password) errs.new_password = "New password is required";
    else if (form.new_password.length < 8)
      errs.new_password = "Use at least 8 characters";
    if (form.new_password !== form.confirm)
      errs.confirm = "Passwords do not match";

    if (Object.keys(errs).length) return setErrors(errs);
    setErrors({});

    try {
      await changePassword({
        current_password: form.current_password,
        new_password: form.new_password,
      }).unwrap();
      toast.success("Password changed");
      setForm(EMPTY);
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to change password"));
    }
  };

  return (
    <div
      className="min-h-full bg-[#F4F8FD] text-[#0F2744]"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      <div className="max-w-3xl ">
        <PageHeader
          title="Settings"
          description="Update your password. You will stay signed in on this device."
        />

        <Card className="p-6">
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-[#EEF3F9]">
            <span className="w-10 h-10 rounded-xl bg-[#EAF3FF] text-[#2B7FFF] flex items-center justify-center shrink-0">
              <Icon name="lock" className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-semibold text-[#0F2744]">Change password</h2>
              <p className="text-xs text-slate-500">
                Choose a strong password you don't use elsewhere.
              </p>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="space-y-4">
            <Field
              label="Current password"
              htmlFor="current_password"
              required
              error={errors.current_password}
            >
              <input
                id="current_password"
                type="password"
                autoComplete="current-password"
                className={inputClass(errors.current_password)}
                value={form.current_password}
                onChange={(e) =>
                  setForm({ ...form, current_password: e.target.value })
                }
                placeholder="••••••••"
              />
            </Field>

            <Field
              label="New password"
              htmlFor="new_password"
              required
              error={errors.new_password}
              hint="At least 8 characters."
            >
              <input
                id="new_password"
                type="password"
                autoComplete="new-password"
                className={inputClass(errors.new_password)}
                value={form.new_password}
                onChange={(e) =>
                  setForm({ ...form, new_password: e.target.value })
                }
                placeholder="••••••••"
              />
            </Field>

            <Field
              label="Confirm new password"
              htmlFor="confirm"
              required
              error={errors.confirm}
            >
              <input
                id="confirm"
                type="password"
                autoComplete="new-password"
                className={inputClass(errors.confirm)}
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                placeholder="••••••••"
              />
            </Field>

            <div className="flex justify-end gap-2 pt-1">
              <Button
                variant="secondary"
                type="button"
                onClick={() => {
                  setForm(EMPTY);
                  setErrors({});
                }}
              >
                Clear
              </Button>
              <Button type="submit" loading={isLoading}>
                <Icon name="check" className="w-4 h-4" /> Update password
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
