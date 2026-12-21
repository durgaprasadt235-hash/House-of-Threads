import type { Metadata } from "next";
import { Header } from "@/components/home/header";
import { WalkerLanding } from "@/components/walker/walker-landing";
import { WalkerOpeningSlide } from "@/components/walker/opening-slide";

export const metadata: Metadata = { title: "The Walker Company", description: "Clean, classic and confident menswear for every move." };
export default function WalkerPage(){ return <><Header active="The Walker Company"/><h1 className="sr-only">The Walker Company: clean, classic, confident menswear</h1><WalkerOpeningSlide/><WalkerLanding/></>; }
