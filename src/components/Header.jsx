import { MapPin, Phone } from 'lucide-react'
import { DIRECCION, INSTAGRAM, TELEFONO, TIKTOK, enlaceMapa, enlaceTelefono } from '../lib/catalogo'
import { InstagramIcon, TikTokIcon } from './icons'
import './Header.css'

/** Encabezado: logo grande, dirección y teléfono, y redes (Instagram y TikTok). */
export function Header() {
  return (
    <header className="hd">
      <div className="container hd-inner">
        <a className="hd-logo" href="#inicio" aria-label="Gordito Motors, ir al inicio">
          <img src="/logo.png" alt="Gordito Motors" width="1200" height="328" />
        </a>

        {(DIRECCION || TELEFONO) && (
          <address className="hd-datos">
            {DIRECCION && (
              <a href={enlaceMapa()} target="_blank" rel="noreferrer">
                <MapPin aria-hidden="true" />
                <span>{DIRECCION}</span>
              </a>
            )}
            {TELEFONO && (
              <a href={enlaceTelefono()}>
                <Phone aria-hidden="true" />
                <span>{TELEFONO}</span>
              </a>
            )}
          </address>
        )}

        <div className="hd-redes">
          <a
            className="hd-icon"
            href={INSTAGRAM}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram de Gordito Motors"
            title="Instagram"
          >
            <InstagramIcon />
          </a>
          <a
            className="hd-icon"
            href={TIKTOK}
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok de Gordito Motors"
            title="TikTok"
          >
            <TikTokIcon />
          </a>
        </div>
      </div>
    </header>
  )
}
