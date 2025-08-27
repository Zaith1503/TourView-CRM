
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const appearanceFormSchema = z.object({
  theme: z.enum(["light", "dark"], {
    required_error: "Please select a theme.",
  }),
  primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, { message: "Must be a valid hex color."}),
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, { message: "Must be a valid hex color."}),
})

type AppearanceFormValues = z.infer<typeof appearanceFormSchema>

const defaultValues: Partial<AppearanceFormValues> = {
  theme: "dark",
  primaryColor: "#FACC15", // yellow-400
  accentColor: "#3B82F6", // blue-500
}

export function AppearanceForm() {
  const form = useForm<AppearanceFormValues>({
    resolver: zodResolver(appearanceFormSchema),
    defaultValues,
  })

  function onSubmit(data: AppearanceFormValues) {
    console.log(data)
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Customize the look and feel of the application.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                    control={form.control}
                    name="primaryColor"
                    render={({ field }) => (
                        <FormItem className="flex items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <FormLabel className="text-base">Primary Color</FormLabel>
                                <FormDescription>
                                The main color used for buttons, links, and highlights.
                                </FormDescription>
                            </div>
                            <FormControl>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-mono">{field.value}</span>
                                    <input type="color" {...field} className="h-8 w-8 rounded-md border-none bg-transparent p-0" />
                                </div>
                            </FormControl>
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="accentColor"
                    render={({ field }) => (
                        <FormItem className="flex items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <FormLabel className="text-base">Accent Color</FormLabel>
                                <FormDescription>
                                The secondary color used for accents and interactive elements.
                                </FormDescription>
                            </div>
                             <FormControl>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-mono">{field.value}</span>
                                    <input type="color" {...field} className="h-8 w-8 rounded-md border-none bg-transparent p-0" />
                                </div>
                            </FormControl>
                        </FormItem>
                    )}
                    />
                    <div className="flex justify-end">
                        <Button type="submit">Update Preferences</Button>
                    </div>
                </form>
            </Form>
        </CardContent>
    </Card>
  )
}

