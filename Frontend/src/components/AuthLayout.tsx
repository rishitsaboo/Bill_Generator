import type { ReactNode } from "react";

/**
 * Split-screen auth shell: brand photo panel (hero shot of Kavita's Kitchen
 * sweets) on the left, form column on the right. The photo is decorative
 * only; all structure is real HTML/CSS. Collapses to a slim photo banner
 * above the form on viewports smaller than lg (no JS width checks).
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-[100dvh] w-full grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
      {/* Brand photo panel (desktop) */}
      <div className="relative hidden overflow-hidden lg:block">
        <img
          src="/images/hero/hero.png"
          alt="Assorted homemade Indian sweets and namkeen from Kavita's Kitchen"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/25 to-stone-950/10"
        />
        <div className="absolute inset-x-0 bottom-0 p-12">
          <p className="font-serif text-4xl leading-tight text-white">Kavita&apos;s Kitchen</p>
          <p className="mt-3 max-w-sm text-base leading-relaxed text-stone-200">
            Fresh homemade snacks and sweets, made in small batches since 2018.
          </p>
        </div>
      </div>

      {/* Slim photo banner (mobile / tablet) */}
      <div className="relative h-40 overflow-hidden lg:hidden">
        <img
          src="/images/hero/hero.png"
          alt="Assorted homemade Indian sweets and namkeen from Kavita's Kitchen"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-stone-950/80 to-stone-950/10"
        />
        <p className="absolute bottom-4 left-6 font-serif text-2xl text-white">
          Kavita&apos;s Kitchen
        </p>
      </div>

      {/* Form column */}
      <div className="flex items-center justify-center bg-[#FAF6EF] px-6 py-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
