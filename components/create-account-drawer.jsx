"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, PlusCircle, Wallet, CheckCircle2 } from "lucide-react";
import useFetch from "@/hooks/use-fetch";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { createAccount } from "@/actions/dashboard";
import { accountSchema } from "@/app/lib/schema";

export function CreateAccountDrawer({ children }) {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      name: "",
      type: "CURRENT",
      balance: "",
      isDefault: false,
    },
  });

  const {
    loading: createAccountLoading,
    fn: createAccountFn,
    error,
    data: newAccount,
  } = useFetch(createAccount);

  const onSubmit = async (data) => {
    await createAccountFn(data);
  };

  useEffect(() => {
    if (newAccount && !createAccountLoading) {
      toast.success("Account created successfully");
      reset();
      setOpen(false);
    }
  }, [newAccount, createAccountLoading, reset]);

  useEffect(() => {
    if (error) {
      toast.error(error.message || "Failed to create account");
    }
  }, [error]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-md rounded-2xl p-5 sm:p-7 bg-white shadow-2xl border border-slate-200/90">
        <DialogHeader className="mb-2 text-left">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
              <Wallet className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <DialogTitle className="text-lg sm:text-xl font-bold text-slate-900">
                Create New Account
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500 mt-0.5">
                Add a new bank account or wallet to track finances
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
          {/* Account Name */}
          <div className="space-y-1.5 min-w-0">
            <label
              htmlFor="name"
              className="text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Account Name
            </label>
            <Input
              id="name"
              placeholder="e.g. Salary Account, Emergency Fund"
              className="h-11 w-full min-w-0 rounded-xl border-slate-200 bg-slate-50/50 px-3.5 text-base sm:text-sm transition-all focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-xs font-medium text-rose-500">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Account Type */}
          <div className="space-y-1.5 min-w-0">
            <label
              htmlFor="type"
              className="text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Account Type
            </label>
            <Select
              onValueChange={(value) => setValue("type", value)}
              defaultValue={watch("type")}
            >
              <SelectTrigger
                id="type"
                className="h-11 w-full min-w-0 rounded-xl border-slate-200 bg-slate-50/50 px-3.5 text-base sm:text-sm transition-all focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              >
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-slate-200">
                <SelectItem value="CURRENT" className="rounded-lg">
                  Current
                </SelectItem>
                <SelectItem value="SAVINGS" className="rounded-lg">
                  Savings
                </SelectItem>
              </SelectContent>
            </Select>
            {errors.type && (
              <p className="text-xs font-medium text-rose-500">
                {errors.type.message}
              </p>
            )}
          </div>

          {/* Default Account Switch */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 sm:p-4 transition-colors hover:bg-slate-50">
            <div className="space-y-0.5 min-w-0">
              <label
                htmlFor="isDefault"
                className="text-sm font-semibold text-slate-900 cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                <span>Set as Default Account</span>
              </label>
              <p className="text-xs text-slate-500 leading-relaxed">
                Automatically preselected for new transactions and budget tracking
              </p>
            </div>
            <Switch
              id="isDefault"
              checked={watch("isDefault")}
              onCheckedChange={(checked) => setValue("isDefault", checked)}
              className="shrink-0"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                className="h-11 flex-1 rounded-xl border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-all font-medium"
              >
                Cancel
              </Button>
            </DialogClose>

            <Button
              type="submit"
              disabled={createAccountLoading}
              className="h-11 flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-medium shadow-md shadow-indigo-500/25 transition-all duration-200 active:scale-[0.98]"
            >
              {createAccountLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating...
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <PlusCircle className="h-4 w-4" />
                  Create Account
                </span>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default CreateAccountDrawer;
