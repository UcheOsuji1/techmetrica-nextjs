'use client';

import OrangeUnfilledButton from '../buttons/orange-unfilled-button/orange-unfilled-button';
import './contact-us-page.css';
import Image from 'next/image';
import contact_us_img from './contact-us.png'

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from "@/components/ui/textarea"

import { Raleway } from 'next/font/google';
const raleway = Raleway({ subsets: ['latin'] });


// Create the form schema that defines what fields and type of fields there are
const formSchema = z.object({
  firstName: z.string().min(2, {
    message: 'Minimum 2 characters',
  }),
  lastName: z.string().min(2, {
    message: 'Minimum 2 characters',
  }),
  email: z.string().email({
    message: 'Invalid email address.',
  }),
  message: z.string().min(10, {
    message: 'Minimum 10 characters',
  }),
});

export default function ContactUs() {
  // Define the form and give default values
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // This will be type-safe and validated.
    console.log(values);
  }

  return (
    <div className="ContactUs">
      <div className="ContactUs__left-half">
        <h2 className={`ContactUs__title ${raleway.className}`}>Contact Us</h2>
        <div className={`ContactUs__subtitle ${raleway.className}`}>Reach out and engage.</div>
        <Image src={contact_us_img} alt="Handshake" width="488" height="324" />
      </div>
      <section className="ContactUs__right-half">
        <Form {...form}>
          <form className="ContactUs__form" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="ContactUs__name-area">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem className="ContactUs__firstName">
                    <FormLabel className={raleway.className}><span className="ContactUs__asterisk">*</span>First Name</FormLabel>
                    <FormControl>
                      <Input placeholder="" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem className="ContactUs__lastName">
                    <FormLabel className={raleway.className}><span className="ContactUs__asterisk">*</span>Last Name</FormLabel>
                    <FormControl>
                      <Input placeholder="" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="ContactUs__email">
                  <FormLabel className={raleway.className}><span className="ContactUs__asterisk">*</span>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="ContactUs__message">
                  <FormLabel className={raleway.className}><span className="ContactUs__asterisk">*</span>Message</FormLabel>
                  <FormControl>
                    <Textarea placeholder="" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <OrangeUnfilledButton className="ContactUs__submit" type="submit">
              Submit
            </OrangeUnfilledButton>
          </form>
        </Form>
      </section>
    </div>
  );
}
