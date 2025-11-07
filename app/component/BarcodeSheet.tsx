"use client";

import { useState } from "react";
import BarcodeDisplay from "./BarcodeDisplay";

export default function BarcodeSheet({ value }: { value: string }) {
    const [count, setCount] = useState(1);

    return (
        <div className="p-4">
            <div className="mb-4 flex items-center gap-2">
                <input
                    type="number"
                    min={1}
                    value={count}
                    onChange={(e) => setCount(parseInt(e.target.value))}
                    className="border p-2 w-24"
                />
                <button
                    onClick={() => window.print()}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Print
                </button>
            </div>

            <div className="flex flex-wrap gap-4 print:gap-2">
                {Array.from({ length: count }).map((_, i) => (
                    <div
                        key={i}
                        className="border p-2 flex flex-col items-center justify-center"
                    >
                        <BarcodeDisplay value={value} />
                    </div>
                ))}
            </div>
        </div>
    );
}