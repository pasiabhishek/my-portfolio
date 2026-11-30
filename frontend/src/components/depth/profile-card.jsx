"use client";

import { useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import profileImage from "@/assets/images/profileImage.jpg";

export function ProfileCard({
  name,
  role,
  handle,
  bio,
  stats = [],
  onFollowChange,
  followHref,
}) {
  const [following, setFollowing] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [8, -8]),
    { stiffness: 180, damping: 22, mass: 0.7 },
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-8, 8]),
    { stiffness: 180, damping: 22, mass: 0.7 },
  );
  const lightX = useTransform(pointerX, [-0.5, 0.5], ["0%", "100%"]);
  const lightY = useTransform(pointerY, [-0.5, 0.5], ["0%", "100%"]);
  const cardShine = useMotionTemplate`radial-gradient(420px circle at ${lightX} ${lightY}, rgb(255 255 255 / 75%), transparent 58%)`;

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div className="relative w-full max-w-sm self-end [perspective:1200px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-4 rounded-2xl bg-neutral-800 shadow-[0_28px_55px_rgb(0_0_0_/_25%)]"
      />
      <motion.article
        className="profile-card-3d relative w-full overflow-hidden rounded-2xl border border-white/70 bg-[linear-gradient(145deg,#ffffff,#e9e9e9_72%,#dcdcdc)] p-7 shadow-[0_18px_45px_rgb(0_0_0_/_13%),inset_0_1px_0_rgb(255_255_255_/_90%)]"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.015, y: -3 }}
        transition={{
          scale: { duration: 0.24, ease: "easeOut" },
          y: { duration: 0.24, ease: "easeOut" },
        }}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{ background: cardShine }}
        />
        <div
          className="relative z-10 flex items-center justify-between text-[0.65rem] font-semibold tracking-[0.24em] text-neutral-500 uppercase"
          style={{ transform: "translateZ(18px)" }}
        >
          <span>Profile</span>
          <span
            aria-hidden="true"
            className="size-[0.4rem] rounded-full bg-neutral-900 shadow-[0_0_12px_rgb(0_0_0_/_35%)]"
          />
        </div>

        <div
          className="relative z-10 mt-8 grid size-[5.5rem] place-items-center overflow-hidden rounded-xl border border-white/80 bg-neutral-200 text-2xl font-bold tracking-[-0.08em] text-neutral-950 shadow-[0_10px_24px_rgb(0_0_0_/_16%)]"
          style={{ transform: "translateZ(38px)" }}
        >
          <Image
            src={profileImage}
            alt={`${name} profile photo`}
            fill
            sizes="88px"
            className="object-cover"
            priority
          />
        </div>

        <div
          className="relative z-10 mt-7"
          style={{ transform: "translateZ(28px)" }}
        >
          <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>
          {handle && <p className="mt-1 text-sm text-neutral-600">@{handle}</p>}
          <p className="mt-4 text-sm text-neutral-600">{role}</p>
          {bio && (
            <p className="mt-3 text-sm leading-6 text-neutral-600">{bio}</p>
          )}
        </div>

        {stats.length > 0 && (
          <dl
            className="relative z-10 mt-6 flex gap-8 border-t border-black/10 pt-4"
            style={{ transform: "translateZ(20px)" }}
          >
            {stats.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-xs text-neutral-500">{label}</dt>
                <dd className="mt-1 text-base font-semibold text-neutral-950">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div
          className="relative z-10 mt-6 flex items-center justify-between border-t border-black/10 pt-4"
          style={{ transform: "translateZ(30px)" }}
        >
          {followHref ? (
            <a
              className="block w-full rounded-lg border border-black bg-black px-4 py-3 text-center text-sm font-semibold text-white shadow-[0_6px_14px_rgb(0_0_0_/_18%)] transition-colors duration-150 hover:bg-neutral-800"
              href={followHref}
              target="_blank"
              rel="noreferrer"
            >
              Follow
            </a>
          ) : (
            <button
              className="block w-full rounded-lg border border-black bg-black px-4 py-3 text-center text-sm font-semibold text-white shadow-[0_6px_14px_rgb(0_0_0_/_18%)] transition-colors duration-150 hover:bg-neutral-800"
              type="button"
              aria-pressed={following}
              onClick={() => {
                const nextFollowing = !following;
                setFollowing(nextFollowing);
                onFollowChange?.(nextFollowing);
              }}
            >
              {following ? "Following" : "Follow"}
            </button>
          )}
        </div>
      </motion.article>
    </div>
  );
}
