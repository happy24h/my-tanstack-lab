import type { ReactElement } from 'react'
import { SITE } from '../../constants'

const { FOOTER } = SITE

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function TelegramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.198 2.433a2.242 2.242 0 0 0-1.022.215l-8.609 3.33c-2.068.8-4.133 1.598-5.724 2.21a405.15 405.15 0 0 1-2.849 1.09c-.42.147-.99.332-1.473.901-.728.968.193 1.798.919 2.286 1.61.516 3.275 1.009 4.654 1.472.575 1.828 1.155 3.657 1.731 5.486.21.655.46 1.131.913 1.406.324.207.706.29 1.035.266.524-.04.968-.276 1.365-.594.22-.177.46-.42.752-.706l2.111 1.73c.301.248.64.423.988.504a1.75 1.75 0 0 0 1.96-1.172l3.467-15.354c.214-.96-.114-1.748-.748-2.175a2.19 2.19 0 0 0-1.469-.295z" />
    </svg>
  )
}

const SOCIAL_ICONS: Record<string, ReactElement> = {
  Facebook: <FacebookIcon />,
  LinkedIn: <LinkedInIcon />,
  YouTube: <YouTubeIcon />,
  Instagram: <InstagramIcon />,
  Telegram: <TelegramIcon />,
}

export function Footer() {
  const { YEARS, DOMAIN, AUTHOR } = FOOTER.COPYRIGHT

  return (
    <footer className="bg-white border-t border-gray-100">

      {/* 3 columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-100 px-6 py-12 max-w-5xl mx-auto">

        {/* Col 1: Subscribe */}
        <div className="flex flex-col items-center text-center px-8 pb-8 md:pb-0">
          <h3 className="font-bold text-gray-900 text-base mb-3">{FOOTER.SUBSCRIBE.TITLE}</h3>
          <p className="text-sm text-gray-500 leading-relaxed mb-6">
            {FOOTER.SUBSCRIBE.DESCRIPTION}
          </p>
          <button className="px-7 py-2.5 bg-header text-white rounded-full font-semibold text-sm hover:opacity-90 active:scale-95 transition-all cursor-pointer border-none">
            {FOOTER.SUBSCRIBE.BUTTON}
          </button>
        </div>

        {/* Col 2: About */}
        <div className="flex flex-col items-center text-center px-8 py-8 md:py-0">
          <h3 className="font-bold text-gray-900 text-base mb-3">{FOOTER.ABOUT.TITLE}</h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            {FOOTER.ABOUT.DESCRIPTION}
          </p>
        </div>

        {/* Col 3: Contact */}
        <div className="flex flex-col items-center text-center px-8 pt-8 md:pt-0">
          <h3 className="font-bold text-gray-900 text-base mb-3">{FOOTER.CONTACT.TITLE}</h3>
          <div className="flex flex-col gap-1.5 text-sm text-gray-500 mb-5">
            <p>Địa chỉ: {FOOTER.CONTACT.ADDRESS}</p>
            <p>Email: {FOOTER.CONTACT.EMAIL}</p>
            <p>Facebook: {FOOTER.CONTACT.FACEBOOK_NAME}</p>
          </div>

          {/* Social icons */}
          <div className="flex gap-2">
            {FOOTER.SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:opacity-85 hover:scale-110 transition-all"
                style={{ backgroundColor: social.color }}
              >
                {SOCIAL_ICONS[social.label]}
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom copyright */}
      <div className="border-t border-gray-100 py-5 text-center">
        <p className="text-sm text-gray-400 m-0">
          Copyright © {YEARS} {DOMAIN}
        </p>
        <p className="text-sm text-gray-400 m-0 mt-0.5">
          Created by {AUTHOR} · All Rights Reserved
        </p>
      </div>

    </footer>
  )
}
