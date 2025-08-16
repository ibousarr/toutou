"use client"

import { completeOnboarding } from "@/app/onboarding/_actions";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";

const formSchema = z.object({
  applicationName: z.string().min(2, {
    message: "ApplicationName must be at least 2 characters.",
  }),
  applicationType: z.string().min(2, {
    message: "applicationType must be at least 2 characters.",
  }),
})

export function ProfileForm() {
    const [error, setError] = useState("");
      const { user } = useUser();
      const router = useRouter();
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      applicationName: "",
      applicationType: "",
    },
  })

  // 2. Define a submit handler.
    const handleSubmit = async (formData: FormData) => {
      const res = await completeOnboarding(formData);
      if (res?.message) {
        // Reloads the user's data from the Clerk API
        await user?.reload();
        router.push("/");
      }
      if (res?.error) {
        setError(res?.error);
      }
    };

    // 3. Render the form.
    return (
    <form action={handleSubmit} className="space-y-4 w-3xl mx-auto p-4 text-center">
      <div>
        <label htmlFor="applicationName" className="block text-sm font-medium text-gray-700">
          ApplicationName
        </label>
        <p>Enter the name of your application.</p>
        <input
          id="applicationName"
          {...form.register("applicationName")}
          className="mt-1 block w-1/2 mx-auto p-2 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
        {form.formState.errors.applicationName && (
          <p className="text-red-600 text-sm mt-1">
            {form.formState.errors.applicationName.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="applicationType" className="block text-sm font-medium text-gray-700">
          ApplicationType
        </label>
        <p>Describe the type of your application.</p>
        <input
          id="applicationType"
          {...form.register("applicationType")}
          className="mt-1 block w-1/2 mx-auto p-2 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
        {form.formState.errors.applicationType && (
          <p className="text-red-600 text-sm mt-1">
            {form.formState.errors.applicationType.message}
          </p>
        )}
      </div>
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md">
        Submit
      </button>
    </form>
    )
}