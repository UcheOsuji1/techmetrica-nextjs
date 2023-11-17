"use client"

import OrangeUnfilledButton from "../buttons/orange-unfilled-button/orange-unfilled-button"
import "./contact-us-page.css"
import Image from 'next/image'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
  } from "@/components/ui/form"
  import { Input } from "@/components/ui/input"

const formSchema = z.object({
    firstName: z.string().min(2, {
      message: "First name must be at least 2 characters.",
    }),
  })

export default function ContactUs() {

    // 1. Define your form.
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: "",
        },
    })

    // 2. Define a submit handler.
    function onSubmit(values: z.infer<typeof formSchema>) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        console.log(values)
        console.log("SUBMIT")
    }

    return (
        <div className="ContactUs">
            <div className="left-half">
                <h2 className="ContactUs__title">Contact Us</h2>
                <div className="ContactUs__description">Reach out and engage.</div>
                <Image
                    src=""
                    alt=""
                    width="0"
                    height="0"
                />
            </div>
            <section className="right-half">
                <Form {...form}>
                    <form className="" onSubmit={form.handleSubmit(onSubmit)}>
                        <div className="ContactUs__name-area">
                            <FormField
                                control={form.control}
                                name="firstName"
                                render={({ field }) => (
                                    <FormItem className="firstName">
                                        <FormLabel>First Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="ContactUs__last-name">Last Name</div>
                        </div>
                        <div className="ContactUs__email">Email</div>
                        <div className="ContactUs__message">Message</div>
                        <OrangeUnfilledButton className="ContactUs__submit" type="submit">Submit</OrangeUnfilledButton>
                    </form>
                </Form>
            </section>
        </div>
    )
}