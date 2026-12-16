import styled from "styled-components";

export const Lab = styled.section`
 fieldset { border:0; margin:24px 0; padding:0; min-width:0; }
 legend, summary { font-weight:700; }
 label, summary { display:inline-flex; align-items:center; min-height:44px; cursor:pointer; }
 summary {display:list-item; padding:12px 0;color:#0f766e;}
 label { gap:8px; margin-right:24px; }
 input { accent-color:#0f766e; width:18px; height:18px; }
 .panel { background:#10243a; border-radius:18px; padding:clamp(16px,4vw,36px); color:white; }
 .caption {color:#99f6e4; font:600 1rem monospace;}
 .flow { display:grid; grid-template-columns:repeat(4,1fr); gap:32px; list-style:none; margin:24px 0; padding:0; }
 .flow li { position:relative; overflow-wrap:anywhere; display:grid; place-items:center; padding:12px 4px; text-align:center; color:white; border:1px solid #7892ae; border-radius:10px; }
 .flow li + li::before { content:"→"; position:absolute; left:-26px; color:white; }
 .metrics {display:flex; flex-wrap:wrap; gap:16px 32px; padding:16px 0; margin:0 0 20px; border-block:1px solid #415670;}
 .metrics dt {font-size:.9rem;color:#cbd5e1;}
 .metrics dd {margin:0;font-size:1.6rem;font-weight:700;font-variant-numeric:tabular-nums;color:#99f6e4;}
 @media(prefers-reduced-motion:no-preference){
 @keyframes lab-pulse {from {box-shadow:0 0 0 0 #5eead4;} to {box-shadow:0 0 0 12px transparent;}}
 .flow li[aria-current] {animation:lab-pulse .55s ease-out;}
 }
 .flow li[aria-current] { color:#10243a; background:#99f6e4; font-weight:700; }
 .panel p { color:#e2e8f0; margin:6px 0 20px; }
 .actions {display:flex; flex-wrap:wrap; gap:12px;}
 button {font:inherit; font-weight:700; padding:10px 16px; min-height:44px; border-radius:8px; border:1px solid #99f6e4; background:transparent; color:white; cursor:pointer;}
 button:first-child {background:#99f6e4; color:#10243a;}
 .actions button[aria-pressed="false"] {background:transparent;color:white;}
 .actions button[aria-pressed="true"] {background:#99f6e4;color:#10243a;}
 .panel h3 {color:white;}
 button:disabled {opacity:.65; cursor:not-allowed;}
 @media(min-width:821px){.flow:has(li:nth-child(3):last-child){grid-template-columns:repeat(3,1fr);}}
 button:hover {text-decoration:underline;}
 button:focus-visible {outline:3px solid white; outline-offset:4px;}
 h3 {margin:28px 0 12px;}
 .log {padding-left:24px;}
 .log li {padding:8px 0; border-bottom:1px solid #cbd5e1;}
 details {margin-top:20px;}
 @media(max-width:820px){
 .flow {grid-template-columns:1fr;gap:22px;}
 .flow li + li::before {content:"↓";left:48%;top:-24px;}
 }
`;
