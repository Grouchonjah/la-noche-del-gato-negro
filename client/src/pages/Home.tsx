import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail, Calendar, Users, Ticket } from "lucide-react";
import { SHOW_INFO, THEATER, SCHEDULE, CONTACT, SOCIAL_MEDIA, SYNOPSIS, TEAM } from "@/const/general";
import { CAST, CREW, MUSICIANS } from "@/const/cast";
import { MapView } from "@/components/Map";
import { useState } from "react";

export default function Home() {
  const [mapReady, setMapReady] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[oklch(0.08_0.01_240)] via-[oklch(0.1_0.01_240)] to-[oklch(0.08_0.01_240)]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20">
        {/* Background gradient effect */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[oklch(0.65_0.25_320)] rounded-full filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[oklch(0.65_0.25_180)] rounded-full filter blur-3xl opacity-20"></div>
        </div>

        <div className="relative z-10 container max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-gradient-neon">
            LA NOCHE DEL GATO NEGRO
          </h1>
          <p className="text-xl md:text-2xl text-neon-cyan mb-4 font-light">
            {SHOW_INFO.subtitle}
          </p>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Un crimen imposible. Cinco sospechosos. Una noche que se pone cada vez más absurda.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href={SHOW_INFO.ticketsUrl} target="_blank" rel="noopener noreferrer">
              <Button className="btn-neon-pink text-lg px-8 py-6">
                <Ticket className="mr-2 h-5 w-5" />
                COMPRAR ENTRADAS
              </Button>
            </a>
            <a href="#sinopsis">
              <Button className="btn-neon-cyan text-lg px-8 py-6">
                DESCUBRE MÁS
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="card-neon">
              <p className="text-neon-pink font-bold text-2xl">{SHOW_INFO.duration}</p>
              <p className="text-gray-400 text-sm">Duración</p>
            </div>
            <div className="card-neon">
              <p className="text-neon-cyan font-bold text-2xl">{SHOW_INFO.premiere}</p>
              <p className="text-gray-400 text-sm">Estreno</p>
            </div>
            <div className="card-neon">
              <p className="text-neon-pink font-bold text-2xl">Teatro Lara</p>
              <p className="text-gray-400 text-sm">Ubicación</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sinopsis Section */}
      <section id="sinopsis" className="py-20 bg-[oklch(0.12_0.01_240)]">
        <div className="container max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-8 text-neon-pink text-center">SINOPSIS</h2>
          <div className="card-neon">
            <p className="text-lg text-gray-200 leading-relaxed">
              {SYNOPSIS}
            </p>
          </div>
        </div>
      </section>

      {/* Cast Section */}
      <section className="py-20">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-neon-cyan text-center">ELENCO</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAST.map((actor) => (
              <div key={actor.id} className="group cursor-pointer">
                <div className="card-neon overflow-hidden">
                  <img
                    src={actor.image}
                    alt={actor.name}
                    className="w-full h-64 object-cover rounded-lg mb-4 group-hover:opacity-75 transition-opacity"
                  />
                  <h3 className="text-xl font-bold text-neon-pink mb-1">{actor.name}</h3>
                  <p className="text-neon-cyan text-sm mb-2">{actor.role}</p>
                  <p className="text-gray-400 italic text-sm">"{actor.quote}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Musicians Section */}
      <section className="py-20 bg-[oklch(0.12_0.01_240)]">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-neon-pink text-center">MÚSICOS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MUSICIANS.map((musician, idx) => (
              <div key={idx} className="card-neon">
                <h3 className="text-2xl font-bold text-neon-cyan mb-2">{musician.name}</h3>
                <p className="text-neon-pink font-semibold mb-2">{musician.instrument}</p>
                <p className="text-gray-300">{musician.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-20">
        <div className="container max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-neon-cyan text-center">CALENDARIO</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SCHEDULE.map((show, idx) => (
              <div key={idx} className="card-neon flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calendar className="text-neon-pink h-6 w-6" />
                  <div>
                    <p className="font-bold text-neon-cyan">{show.date}</p>
                    <p className="text-gray-400">{show.time}</p>
                  </div>
                </div>
                <a href={SHOW_INFO.ticketsUrl} target="_blank" rel="noopener noreferrer">
                  <Button className="btn-neon-pink py-2 px-4">Entradas</Button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Theater Info & Map Section */}
      <section className="py-20 bg-[oklch(0.12_0.01_240)]">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-neon-pink text-center">UBICACIÓN</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Theater Info Card */}
            <div className="card-neon">
              <h3 className="text-3xl font-bold text-neon-cyan mb-6">{THEATER.name}</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-neon-pink h-6 w-6 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">{THEATER.address}</p>
                    <p className="text-gray-300">{THEATER.city}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-neon-cyan font-semibold">Metro:</span>
                  <p className="text-gray-300">{THEATER.metro}</p>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/search/${THEATER.address}+${THEATER.city}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block"
              >
                <Button className="btn-neon-cyan w-full">Ver en Google Maps</Button>
              </a>
            </div>

            {/* Map */}
            <div className="card-neon h-96 overflow-hidden">
              <MapView
                initialZoom={15}
                initialCenter={{ lat: THEATER.coordinates.lat, lng: THEATER.coordinates.lng }}
                onMapReady={() => setMapReady(true)}
                className="h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Creative Team Section */}
      <section className="py-20">
        <div className="container max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-neon-cyan text-center">EQUIPO CREATIVO</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEAM.map((member, idx) => (
              <div key={idx} className="card-neon">
                <p className="text-neon-pink font-bold text-lg">{member.role}</p>
                <p className="text-gray-300">{member.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-[oklch(0.12_0.01_240)]">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-12 text-neon-pink">CONTACTO</h2>
          <div className="card-neon max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-neon-cyan mb-6">{CONTACT.name}</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3">
                <Phone className="text-neon-pink h-5 w-5" />
                <a href={`tel:${CONTACT.phone}`} className="text-gray-300 hover:text-neon-pink transition">
                  {CONTACT.phone}
                </a>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Mail className="text-neon-cyan h-5 w-5" />
                <a href={`mailto:${CONTACT.email}`} className="text-gray-300 hover:text-neon-cyan transition">
                  {CONTACT.email}
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-8 pt-6 border-t border-[oklch(0.2_0.01_240)]">
              <p className="text-gray-400 mb-4">Síguenos en redes sociales</p>
              <div className="flex justify-center gap-4">
                <a
                  href={SOCIAL_MEDIA.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-pink hover:text-neon-cyan transition font-semibold"
                >
                  Instagram
                </a>
                <a
                  href={SOCIAL_MEDIA.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-cyan hover:text-neon-pink transition font-semibold"
                >
                  Facebook
                </a>
                <a
                  href={SOCIAL_MEDIA.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-pink hover:text-neon-cyan transition font-semibold"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[oklch(0.08_0.01_240)] border-t border-[oklch(0.2_0.01_240)] py-8">
        <div className="container max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2026 La Noche del Gato Negro. Todos los derechos reservados.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Producción: Jorge Ahijado | Dirección: Mikel Martos | Guión: Juan Carlos Guerra
          </p>
        </div>
      </footer>
    </div>
  );
}
