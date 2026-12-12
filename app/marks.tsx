"use client";

import { useSite } from "./site-context";
import { channels, type ChannelId } from "./content";

export function ChannelMark({ id }: { id: ChannelId }) {
  if (id === "whatsapp") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.1A8.9 8.9 0 0 0 5.1 16.4L4 20.9l4.6-1.2A8.9 8.9 0 1 0 12 3.1zm5 12.4c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .2-3.2-.7-2.7-1.1-4.4-3.7-4.5-3.9-.1-.2-1-1.3-1-2.5s.6-1.8.9-2 .5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.6.8 1.9.8 2.1.1.1.1.3 0 .4l-.4.5c-.1.1-.2.3-.1.5.1.3.7 1.2 1.6 1.9 1.1.9 2 1.2 2.3 1.3.3.1.4.1.6-.1l.5-.6c.2-.2.3-.2.5-.1.2.1 1.4.7 1.7.8.2.1.4.2.4.3 0 .3-.1.9-.2 1.2z" /></svg>;
  }
  if (id === "instagram") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.2 8.4h-1.8V7.2c0-.5.3-.6.6-.6h1.2V4.2l-1.8-.1c-2.1 0-2.6 1.6-2.6 2.6v1.7H8v2.4h1.8V20h2.6v-9.2h1.7l.1-2.4z" /></svg>;
}

export function SocialLinks({ icons = false, className = "" }: { icons?: boolean; className?: string }) {
  const { chatHref, onChat } = useSite();
  const ids = Object.keys(channels) as ChannelId[];
  return <ul className={`social-links${icons ? " is-icons" : ""} ${className}`.trim()}>
    {ids.map((id) => {
      const channel = channels[id];
      const label = id === "facebook" ? channel.name : `${channel.name}, ${channel.handle}`;
      return <li key={id}>
        <a href={chatHref(id)} onClick={() => onChat(id)} target="_blank" rel="noopener noreferrer" aria-label={label}>
          <ChannelMark id={id} />
          {icons ? <span className="sr-only">{channel.name}</span> : <span>{id === "facebook" ? channel.name : channel.handle}</span>}
        </a>
      </li>;
    })}
  </ul>;
}
