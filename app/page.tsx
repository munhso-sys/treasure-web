"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mountain, Map, BarChart3, Calculator, ShieldCheck, Phone, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const logo = "/logo.gif";

const services = [
  { icon: Mountain, title: "Ил уурхайн төлөвлөлт ба оновчлол", text: "Богино, дунд, урт хугацааны төлөвлөгөө, уурхайн хил хязгаар, үе шатлал, хөрс хуулалтын баланс, тоног төхөөрөмжийн парк төлөвлөлт." },
  { icon: Map, title: "Маркшейдерийн иж бүрэн үйлчилгээ", text: "Геодезийн хэмжилт, topo survey, хөрс ба хүдрийн эзлэхүүн тооцоолол, олборлолтын явцын хяналт, тайлан материал." },
  { icon: BarChart3, title: "Үйлдвэрлэлийн хяналт, KPI аудит", text: "Өдөр тутмын олборлолтын хяналт, KPI тогтолцоо, тоног төхөөрөмжийн ашиглалтын шинжилгээ, алдагдлын шалтгаан тодорхойлох." },
  { icon: Calculator, title: "Эдийн засгийн шинжилгээ, үнэлгээ", text: "ТЭЗҮ, CAPEX/OPEX, NPV, IRR, Payback period, мэдрэмжийн шинжилгээ, эрсдэлийн үнэлгээ, ашигт ажиллагааны оновчлол." },
];

const values = ["Олборлолтын зардал буурна", "Бүтээмж нэмэгдэнэ", "Нөөцийн ашиглалт сайжирна", "Санхүүгийн ил тод байдал нэмэгдэнэ", "Хөрөнгө оруулалтын өгөөж тодорхой болно", "Уурхайн үнэ цэнэ өснө"];

export default function TreasureLandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Treasure Engineering LLC" className="h-14 w-auto" />
          </div>
          <nav className="hidden gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#about" className="hover:text-blue-600">Бидний тухай</a>
            <a href="#services" className="hover:text-blue-600">Үйлчилгээ</a>
            <a href="#value" className="hover:text-blue-600">Үнэ цэнэ</a>
            <a href="#contact" className="hover:text-blue-600">Холбоо барих</a>
          </nav>
          <Button className="rounded-2xl bg-blue-600 hover:bg-blue-700">Зөвлөгөө авах</Button>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/drone.jpg"
            className="h-full w-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-slate-950/20"></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-slate-100" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <p className="mb-4 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">Бүтээмж, зардлын оновчлолд төвлөрсөн гүйцэтгэлийн зөвлөх</p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-6xl">Уурхайн үр ашиг, үнэ цэнийг өгөгдөлд суурилан нэмэгдүүлнэ</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">Treasure Engineering LLC нь уул уурхайн төлөвлөлт, маркшейдер, үйлдвэрлэлийн хяналт, эдийн засгийн үнэлгээ, гүйцэтгэлийн удирдлагыг нэгтгэсэн мэргэжлийн зөвлөх үйлчилгээ үзүүлдэг.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="rounded-2xl bg-blue-600 hover:bg-blue-700">Үйлчилгээ харах <ArrowRight className="ml-2 h-4 w-4" /></Button>
              <Button size="lg" variant="outline" className="rounded-2xl">Компанитай холбогдох</Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.15 }} className="rounded-[2rem] border bg-white p-8 shadow-2xl">
            <img src={logo} alt="Treasure Engineering" className="mx-auto mb-8 w-56" />
            <div className="grid gap-4 sm:grid-cols-2">
              {["Micromine", "Trimble R10 GNSS", "Power BI", "NPV / IRR"].map((item) => (
                <div key={item} className="rounded-2xl bg-slate-50 p-4 text-center font-semibold text-slate-700">{item}</div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="rounded-3xl shadow-sm"><CardContent className="p-7"><h3 className="mb-3 text-xl font-bold">Алсын хараа</h3><p className="text-slate-600">Уул уурхайн үйлдвэрлэлийн бүтээмж, ашигт ажиллагааг дээшлүүлэх чиглэлээр тэргүүлэгч гүйцэтгэлийн зөвлөх компани болох.</p></CardContent></Card>
          <Card className="rounded-3xl shadow-sm"><CardContent className="p-7"><h3 className="mb-3 text-xl font-bold">Эрхэм зорилго</h3><p className="text-slate-600">Инженерчлэл, өгөгдөл, эдийн засгийн шинжилгээг нэгтгэн олборлолтын зардлыг бууруулах бодит шийдэл хэрэгжүүлэх.</p></CardContent></Card>
          <Card className="rounded-3xl shadow-sm"><CardContent className="p-7"><h3 className="mb-3 text-xl font-bold">Үнэт зүйлс</h3><p className="text-slate-600">Тасралтгүй сайжруулалт, инноваци, үр дүнд суурилсан хандлага, өгөгдөлд тулгуурласан шийдвэр.</p></CardContent></Card>
        </div>
      </section>

      <section id="services" className="bg-slate-900 px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="font-semibold text-blue-300">Үндсэн үйлчилгээ</p>
            <h2 className="mt-2 text-3xl font-bold md:text-5xl">Уурхайн бүх шатанд хэрэгжих инженерчлэл, хяналт, санхүүгийн шийдэл</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map(({ icon: Icon, title, text }) => (
              <Card key={title} className="rounded-3xl border-white/10 bg-white/5 text-white shadow-none">
                <CardContent className="p-7">
                  <Icon className="mb-5 h-10 w-10 text-blue-300" />
                  <h3 className="mb-3 text-2xl font-bold">{title}</h3>
                  <p className="leading-7 text-slate-300">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="value" className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="font-semibold text-blue-700">Харилцагчид хүргэх үнэ цэнэ</p>
            <h2 className="mt-2 text-3xl font-bold md:text-5xl">Хэмжигдэхүйц үр ашиг, ил тод хяналт</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Бид уурхайн төлөвлөлт, хэмжилт, үйлдвэрлэлийн өгөгдөл, эдийн засгийн шинжилгээг нэг системтэй болгож удирдлагын шийдвэрийг илүү оновчтой болгоно.</p>
          </div>
          <div className="grid gap-3">
            {values.map((v) => (
              <div key={v} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                <CheckCircle2 className="h-5 w-5 text-blue-600" />
                <span className="font-medium">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-blue-600 px-5 py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold md:text-5xl">treasure.mn-д тавтай морил</h2>
            <p className="mt-4 text-blue-100">Уул уурхайн төсөл, төлөвлөлт, хяналт, эдийн засгийн үнэлгээний талаар бидэнтэй холбогдоорой.</p>
          </div>
          <Card className="rounded-3xl bg-white text-slate-900">
            <CardContent className="space-y-4 p-7">
              <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-blue-600" /><span className="font-semibold">88888351</span></div>
              <div className="flex items-center gap-3"><Mail className="h-5 w-5 text-blue-600" /><span className="font-semibold">zorigt1010@gmail.com</span></div>
              <div className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-blue-600" /><span className="font-semibold">Treasure Engineering LLC</span></div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
