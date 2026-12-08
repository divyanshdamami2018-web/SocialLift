import mark from '../../assets/img/logo-mark.webp'
import word from '../../assets/img/logo-word.webp'
import full from '../../assets/img/logo-full.webp'
import { cn } from '../../utils/cn'

/** Horizontal arrangement of the original SocialLift mark + wordmark artwork. */
export function LogoLockup({ className, markClass }: { className?: string; markClass?: string }) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <img src={mark} alt="" width={240} height={212} className={cn('h-10 w-auto', markClass)} />
      <img src={word} alt="SocialLift" width={560} height={62} className="h-[0.95rem] w-auto sm:h-[1.05rem]" />
    </span>
  )
}

/** The complete original logo (mark, wordmark and tagline). */
export function LogoFull({ className }: { className?: string }) {
  return (
    <img
      src={full}
      alt="SocialLift — Elevate Brands. Amplify Impact."
      width={640}
      height={566}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}

export { mark as logoMarkSrc }
