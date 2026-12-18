/*!
 * Snow Widget | https://website.im/snow
 * (c) 2026 WEBSITE.IM
 *
 * Rewritten by mxiwbr as a React Component with added functionality
 */
import {useEffect, useReducer} from "react";

const COLORS = [
    "radial-gradient(circle at top left,#dcf2fd,#60b4f2)",
    "#dbf2fd",
    "#d8f8ff",
    "#b8ddfa",
];

const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export function SnowOverlay() {

    const [, rerender] = useReducer(x => x + 1, 0);

    useEffect(() => {
        window.addEventListener('winter-theme-change', rerender);
        return () => window.removeEventListener('winter-theme-change', rerender);
    }, []);

    const theme = localStorage.getItem('winter-theme');

    useEffect(() => {
        const currentMonth = new Date().getMonth() + 1;
        const isWinter = currentMonth > 11 || currentMonth < 3;
        if (!isWinter || document.getElementById("--snow-overlay") || localStorage.getItem('winter-theme') === "disabled") return;

        let css =
            "#--snow-overlay{position:fixed;left:0;top:0;bottom:0;width:100vw;height:100vh;overflow:hidden;z-index:9999999;pointer-events:none}" +
            ".-snow-overlay{position:absolute;width:10px;height:10px;background:white;border-radius:50%;margin-top:-10px}";
        let html = "";

        for (let i = 1; i < 100; i++) {
            const x = rand(0, 1e6) * 1e-4;
            const offset = rand(-1e5, 1e5) * 1e-4;
            const time = (rand(3, 8) * 10).toFixed(2);
            const scale = (rand(0, 1e4) * 1e-4).toFixed(2);
            const color = COLORS[rand(0, COLORS.length - 1)];
            const opacity = (rand(1, 1e4) * 1e-4).toFixed(2);

            html += '<i class="-snow-overlay"></i>';
            css += `
.-snow-overlay:nth-child(${i + 1}){background:${color};opacity:${opacity};transform:translate(${x.toFixed(2)}vw,-10px) scale(${scale});animation:fall-${i} ${rand(10, 30)}s -${rand(0, 30)}s linear infinite}
@keyframes fall-${i}{${time}%{transform:translate(${(x + offset).toFixed(2)}vw,${time}vh) scale(${scale})}to{transform:translate(${(x + offset / 2).toFixed(2)}vw,105vh) scale(${scale})}}`;
        }

        const snowOverlay = document.createElement("div");
        snowOverlay.id = "--snow-overlay";
        snowOverlay.setAttribute("aria-hidden", "true");
        snowOverlay.innerHTML = `<style>${css}</style>${html}`;
        document.body.appendChild(snowOverlay);

        return () => snowOverlay.remove();
    }, [theme]);

    return null;
}