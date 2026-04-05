import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

export default function Contact() {
  return (
    <div className="flex flex-col w-full pb-32">
      <section className="bg-slate-50 border-b py-24 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">Contact Us.</h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-xl font-medium">
            Reach out to schedule an appointment or to ask about our premium frames.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6 tracking-tight">Our details</h2>
              <p className="text-slate-500 leading-relaxed text-lg font-medium">
                We are conveniently located in the center of Mogadishu. Drop by our premium storefront to view the collection or get an eye check.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6 border-b border-slate-100 pb-6">
                <div className="bg-slate-100 border p-4 rounded-2xl shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Phone</h4>
                  <p className="text-slate-500 mt-1 text-lg font-medium">615994202</p>
                </div>
              </div>

              <div className="flex items-start gap-6 border-b border-slate-100 pb-6">
                <div className="bg-slate-100 border p-4 rounded-2xl shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Email</h4>
                  <p className="text-slate-500 mt-1 text-lg font-medium">Daahirx81@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-slate-100 border p-4 rounded-2xl shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Location</h4>
                  <p className="text-slate-500 mt-1 text-lg font-medium">Mogadishu, Somalia</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="shadow-xl shadow-primary/5 border-slate-200 rounded-3xl overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">Send a message</h3>
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Full Name</label>
                  <Input type="text" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email Address</label>
                  <Input type="email" placeholder="example@mail.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Message</label>
                  <textarea 
                    rows="5" 
                    placeholder="How can we help?" 
                    className="w-full px-4 py-3 rounded-2xl border border-input bg-background font-medium text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:border-primary transition-all shadow-sm hover:border-slate-300 resize-none"
                  ></textarea>
                </div>
                <Button className="w-full h-14 text-base font-bold rounded-xl mt-4">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
