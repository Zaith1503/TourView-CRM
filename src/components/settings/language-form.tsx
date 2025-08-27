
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
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

const languageFormSchema = z.object({
  language: z.string({
    required_error: "Please select a language.",
  }),
  timezone: z.string({
    required_error: "Please select a timezone.",
  }),
})

type LanguageFormValues = z.infer<typeof languageFormSchema>

// This is a simplified list. A real app would have a more comprehensive one.
const timezones = [
    "Etc/GMT+12",
    "Etc/GMT+11",
    "Pacific/Honolulu",
    "America/Anchorage",
    "America/Los_Angeles",
    "America/Denver",
    "America/Chicago",
    "America/New_York",
    "America/Caracas",
    "America/Halifax",
    "America/Sao_Paulo",
    "Atlantic/Azores",
    "Europe/London",
    "Europe/Paris",
    "Europe/Helsinki",
    "Asia/Dubai",
    "Asia/Karachi",
    "Asia/Dhaka",
    "Asia/Bangkok",
    "Asia/Tokyo",
    "Pacific/Sydney",
]


const defaultValues: Partial<LanguageFormValues> = {
  language: "en",
  timezone: "America/New_York"
}

export function LanguageForm() {
  const { toast } = useToast()
  const form = useForm<LanguageFormValues>({
    resolver: zodResolver(languageFormSchema),
    defaultValues,
  })

  function onSubmit(data: LanguageFormValues) {
    toast({
        title: "Preferences Updated",
        description: "Your language and region settings have been saved.",
    });
    console.log(data)
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle>Language & Region</CardTitle>
            <CardDescription>Set your preferred language and timezone for the application.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Language</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a language" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="en">English</SelectItem>
                                    <SelectItem value="es">Español</SelectItem>
                                    <SelectItem value="fr">Français</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormDescription>
                                This is the language that will be displayed in the dashboard.
                            </FormDescription>
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="timezone"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Timezone</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a timezone" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {timezones.map(tz => (
                                        <SelectItem key={tz} value={tz}>{tz.replace('_', ' ')}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormDescription>
                                This will affect how dates and times are displayed.
                            </FormDescription>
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
