"use client";

import Image from "next/image";
import Link from "next/link";
import { Fuel, Gauge, MapPin, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CarProps {
    data: {
        id: any;
        title: string;
        year: number;
        price: number;
        currency: string;
        mileage: number;
        fuel: string;
        transmission?: string;
        location: string;
        image: string;
        source: string;
        postedAt: string;
        originalLink?: string;
    };
}

export default function CarCard({ data }: CarProps) {
    return (
        <div className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full">

            {/* Image Section */}
            <div className="relative h-48 w-full overflow-hidden bg-slate-200">
                {data.image ? (
                    <Image
                        src={data.image}
                        alt={data.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-slate-400">
                        No Image
                    </div>
                )}
                <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-white/90 text-slate-900 backdrop-blur-sm shadow-sm font-semibold">
                        {data.source}
                    </Badge>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-4 flex flex-col flex-1 gap-3">

                {/* Header: Title & Price */}
                <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-slate-50 line-clamp-1">
                        {data.title}
                    </h3>
                    <p className="text-xl font-extrabold text-blue-600">
                        {data.price > 0 ? data.price.toLocaleString() : "Contact Seller"}
                        <span className="text-sm font-medium text-slate-500 ml-1">{data.currency}</span>
                    </p>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span>{data.year}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Gauge className="w-4 h-4 text-slate-400" />
                        <span>{data.mileage.toLocaleString()} km</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Fuel className="w-4 h-4 text-slate-400" />
                        <span>{data.fuel}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span>{data.location}</span>
                    </div>
                </div>
                {/* Footer: Date & Button */}
                <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs text-slate-400">{data.postedAt}</span>

                    {/* Add encodeURIComponent just to be 100% safe */}
                    <Link href={`/car/${encodeURIComponent(data.id)}`}>
                        <Button size="sm" variant="outline" className="gap-2 border-slate-200 group-hover:bg-blue-50 group-hover:text-blue-600">
                            View Details
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}