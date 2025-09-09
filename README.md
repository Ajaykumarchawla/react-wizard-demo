# React Wizard Demo (3 Steps)

A tiny, clean 3-step wizard built with **React Router v6**, **React Hook Form + Zod**, and **TypeScript**.  
Steps: **User Data → Address → Summary**. Data persists across pages (and refresh) via **Context + localStorage**.

## ✨ Features

- Three routes: `/user-data`, `/user-address`, `/summary`
- Form validation with **React Hook Form** + **Zod**<!-- - Back/Next **wizard navigation** (Back hidden on first, Next hidden on last, Next disabled until valid) -->
- Global state via **Context + Reducer** with **localStorage** persistence
- Simple, accessible UI (labels, inline errors, keyboard-friendly)
- Route **guards** (can’t jump to summary without completing previous steps)

## 🧰 Tech Stack

- Vite + React + TypeScript
- react-router-dom (v6+)
- react-hook-form, zod, @hookform/resolvers
- CSS Modules

## 🚀 Getting Started

**Requirements:** Node 18+

```bash
# 1) clone the app (if starting fresh)
git clone https://github.com/Ajaykumarchawla/react-wizard-demo.git
cd react-wizard-demo

# 2) Install deps
npm i

# 3) Start dev server
npm run dev

# 4) Build & preview
npm run build
npm run preview
```
