"use client";

import { useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";

interface BarcodeDisplayProps {
    value: string;
    width?: number;
    height?: number;
}

export default function BarcodeDisplay({ value, width = 2, height = 100 }: BarcodeDisplayProps) {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (svgRef.current) {
            JsBarcode(svgRef.current, value, {
                format: "EAN13",
                lineColor: "#000",
                width,
                height,
                displayValue: false,
                fontSize: 14,
            });
        }
    }, [value, width, height]);

    return <svg ref={svgRef}></svg>;
}