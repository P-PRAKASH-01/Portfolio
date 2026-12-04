"use client";

import React from "react";

interface SkillLogoProps {
  name: string;
  className?: string;
}

export function SkillLogo({ name, className = "w-5 h-5" }: SkillLogoProps) {
  const key = name.toLowerCase().trim();

  switch (key) {
    case "js":
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M13.2 17.6c.4.7.9 1.2 1.8 1.2.8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.5.9c-.3-.6-.7-.8-1.2-.8-.5 0-.9.3-.9.8 0 .5.3.8 1.2 1.1l.5.2c1.6.7 2.6 1.4 2.6 3 0 1.7-1.4 2.7-3.2 2.7-1.8 0-2.9-.8-3.5-2l1.6-.8zm-6.1.2c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.3h1.9v6.3c0 1.9-1.1 2.8-2.8 2.8-1.5 0-2.4-.8-2.8-1.7l1.5-.8z"
            fill="#14161F"
          />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 9.8s2.2 3.7 2.2 3.7h1.3v-1.8s-.1-2.2 2.1-2.2h3.7s2.1 0 2.1-2V4.1S15.7 2 11.9 2zm-2 1.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5s2.5.3 2.5-3.5-2.2-3.7-2.2-3.7h-1.3v1.8s.1 2.2-2.1 2.2h-3.7s-2.1 0-2.1 2v3.4S8.3 22 12.1 22zm2-1.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M9.5 16.5s-.9.5.6.7c1.8.2 2.8.2 4.8-.2 0 0 .5.3 1.3.6-4.6 2-10.3-.1-6.7-1.1zm-.5-2.3s-1 .7.5.9c2 .2 3.5.2 6.2-.3 0 0 .4.4 1 .6-5.5 1.6-11.6.1-7.7-1.2z"
            fill="#5382A1"
          />
          <path
            d="M13.2 10.7c1.1 1.3-.3 2.4-.3 2.4s2.9-1.5 1.6-3.4c-1.2-1.7-2.2-2.6 2.9-5.5 0 0-7.9 2-4.2 6.5z"
            fill="#EA2D2E"
          />
          <path
            d="M18.3 18.4s.7.5-.7.9c-2.6.8-10.9 1-13.2 0-.8-.4.7-.9 1.2-1 .5-.1.8-.1.8-.1-.9-.6-5.8 1.2-2.5 1.8 9 1.5 16.4-.7 14.4-1.6zM9.9 12s-4.2 1-1.5 1.4c1.1.1 3.4.1 5.6-.1 1.7-.1 3.5-.5 3.5-.5s-.6.3-1.1.6c-4.3 1.1-12.7.6-10.3-.6 2-1 3.8-.8 3.8-.8z"
            fill="#5382A1"
          />
        </svg>
      );

    case "html5":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4z" fill="#E34F26" />
          <path d="M12 4.4v15.2l5.2-1.4L18.5 4.4H12z" fill="#EF652A" />
          <path
            d="M12 10.6H9.2l-.2-2h3V6.6H7l.5 6H12v-2zm0 5.1l-2.3-.6-.1-1.6H7.6l.3 3.2L12 17.8v-2.1z"
            fill="#EBEBEB"
          />
          <path
            d="M12 10.6v2h2.6l-.3 2.5-2.3.6v2.1l4.1-1.1.6-6.1H12zm0-4v2h4.9l.2-2H12z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "css3":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4z" fill="#1572B6" />
          <path d="M12 4.4v15.2l5.2-1.4L18.5 4.4H12z" fill="#33A9DC" />
          <path
            d="M12 10.6H7.4l.2 2H12v-2zm0-4H7l.2 2H12v-2zm0 9.1l-2.3-.6-.1-1.6H7.6l.3 3.2L12 17.8v-2.1z"
            fill="#EBEBEB"
          />
          <path
            d="M12 10.6v2h2.5l-.2 2.5-2.3.6v2.1l4.1-1.1.8-8.1H12v-2h5l.2-2H12v4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "react":
    case "react js":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            fill="none"
            stroke="#61DAFB"
            strokeWidth="1.3"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            fill="none"
            stroke="#61DAFB"
            strokeWidth="1.3"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            fill="none"
            stroke="#61DAFB"
            strokeWidth="1.3"
          />
        </svg>
      );

    case "tailwind":
    case "tailwind css":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2-2-4.6-2zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2-2-4.6-2z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "tensorflow":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12.5 2.5l8 4.6v3.7l-4.5-2.6v3.1l2.4 1.4v3.4l-2.4-1.4v5.7l-3.5 2V2.5z"
            fill="#FF6F00"
          />
          <path
            d="M11.5 2.5l-8 4.6v3.7l4.5-2.6v12.2l3.5 2V2.5z"
            fill="#FFA800"
          />
        </svg>
      );

    case "firebase":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M5.2 18.2L7.4 4.1c.1-.6.9-.8 1.2-.2l2.6 4.9-6 9.4z" fill="#FFA000" />
          <path d="M5.2 18.2l11.2-10.7c.4-.4 1.1-.1 1.2.5l1.6 10.2-6.8 3.8c-.4.2-.9.2-1.3 0l-5.9-3.8z" fill="#FFCA28" />
          <path d="M5.2 18.2l6-9.4 2.5 4.7-8.5 4.7z" fill="#F57C00" />
        </svg>
      );

    case "supabase":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M13.3 21.1c-.6.7-1.8.3-1.8-.6v-7.2h7.9c1.1 0 1.7 1.3.9 2.1l-7 5.7z"
            fill="#3ECF8E"
          />
          <path
            d="M10.7 2.9c.6-.7 1.8-.3 1.8.6v7.2H4.6c-1.1 0-1.7-1.3-.9-2.1l7-5.7z"
            fill="#3ECF8E"
            opacity="0.78"
          />
        </svg>
      );

    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${className} text-[#14161F] dark:text-white`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0112 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0022 12.23C22 6.58 17.52 2 12 2z" />
        </svg>
      );

    case "vs code":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M17.5 2.4L9.2 10l-4.5-3.4-1.7.9v9l1.7.9L9.2 14l8.3 7.6 3.5-1.7V4.1l-3.5-1.7zm-.2 13.7L12 12l5.3-4.1v8.2z"
            fill="#007ACC"
          />
        </svg>
      );

    case "figma":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M8.5 2h3.5v6.7H8.5a3.35 3.35 0 110-6.7z" fill="#F24E1E" />
          <path d="M12 2h3.5a3.35 3.35 0 110 6.7H12V2z" fill="#FF7262" />
          <path d="M8.5 8.7H12v6.6H8.5a3.35 3.35 0 110-6.6z" fill="#A259FF" />
          <path d="M12 12a3.35 3.35 0 116.7 0 3.35 3.35 0 01-6.7 0z" fill="#1ABCFE" />
          <path d="M8.5 15.3H12v3.35a3.35 3.35 0 11-3.5-3.35z" fill="#0ACF83" />
        </svg>
      );

    default:
      return (
        <span className="font-mono text-xs font-bold text-[#FF7018]">
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
