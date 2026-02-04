import { describe, it, expect } from 'vitest';
import { SHOW_INFO, THEATER, SCHEDULE, CONTACT, SOCIAL_MEDIA, SYNOPSIS, TEAM } from '@/const/general';
import { CAST, CREW, MUSICIANS } from '@/const/cast';

describe('Home Page Constants', () => {
  describe('SHOW_INFO', () => {
    it('should have all required show information', () => {
      expect(SHOW_INFO).toBeDefined();
      expect(SHOW_INFO.title).toBe('La Noche del Gato Negro');
      expect(SHOW_INFO.premiere).toBe('9 de marzo de 2026');
      expect(SHOW_INFO.duration).toBe('80 minutos');
      expect(SHOW_INFO.ticketsUrl).toBeDefined();
    });

    it('should have valid ticket URL', () => {
      expect(SHOW_INFO.ticketsUrl).toMatch(/^https:\/\//);
    });
  });

  describe('THEATER', () => {
    it('should have Teatro Lara information', () => {
      expect(THEATER.name).toBe('Teatro Lara');
      expect(THEATER.address).toBeDefined();
      expect(THEATER.city).toBe('28004 Madrid');
      expect(THEATER.metro).toBe('Callao');
    });

    it('should have valid coordinates', () => {
      expect(THEATER.coordinates.lat).toBeCloseTo(40.2178, 2);
      expect(THEATER.coordinates.lng).toBeCloseTo(-3.7368, 2);
    });
  });

  describe('SCHEDULE', () => {
    it('should have at least one function scheduled', () => {
      expect(SCHEDULE.length).toBeGreaterThan(0);
    });

    it('should have valid function dates and times', () => {
      SCHEDULE.forEach((show) => {
        expect(show.date).toBeDefined();
        expect(show.time).toBeDefined();
        expect(show.time).toMatch(/^\d{2}:\d{2}$/);
      });
    });

    it('should include premiere date', () => {
      const hasPremiere = SCHEDULE.some((show) => show.date.includes('9 de marzo'));
      expect(hasPremiere).toBe(true);
    });
  });

  describe('CONTACT', () => {
    it('should have contact information', () => {
      expect(CONTACT.name).toBe('Jorge Ahijado');
      expect(CONTACT.phone).toBe('635 43 12 45');
      expect(CONTACT.email).toBe('lanochedelgatonegro@gmail.com');
    });

    it('should have valid email format', () => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      expect(CONTACT.email).toMatch(emailRegex);
    });
  });

  describe('SOCIAL_MEDIA', () => {
    it('should have social media links', () => {
      expect(SOCIAL_MEDIA.instagram).toBeDefined();
      expect(SOCIAL_MEDIA.facebook).toBeDefined();
      expect(SOCIAL_MEDIA.tiktok).toBeDefined();
    });

    it('should have valid URLs', () => {
      expect(SOCIAL_MEDIA.instagram).toMatch(/^https:\/\//);
      expect(SOCIAL_MEDIA.facebook).toMatch(/^https:\/\//);
      expect(SOCIAL_MEDIA.tiktok).toMatch(/^https:\/\//);
    });
  });

  describe('SYNOPSIS', () => {
    it('should have a meaningful synopsis', () => {
      expect(SYNOPSIS).toBeDefined();
      expect(SYNOPSIS.length).toBeGreaterThan(100);
      expect(SYNOPSIS).toContain('crimen');
    });
  });

  describe('CAST', () => {
    it('should have cast members', () => {
      expect(CAST.length).toBeGreaterThan(0);
    });

    it('should have valid cast information', () => {
      CAST.forEach((actor) => {
        expect(actor.id).toBeDefined();
        expect(actor.name).toBeDefined();
        expect(actor.role).toBeDefined();
        expect(actor.image).toBeDefined();
        expect(actor.image).toMatch(/^https:\/\//);
        expect(actor.quote).toBeDefined();
      });
    });

    it('should include Abel García as Marqués', () => {
      const abelGarcia = CAST.find((actor) => actor.name === 'Abel García');
      expect(abelGarcia).toBeDefined();
      expect(abelGarcia?.role).toContain('Marqués');
    });
  });

  describe('MUSICIANS', () => {
    it('should have musicians listed', () => {
      expect(MUSICIANS.length).toBeGreaterThan(0);
    });

    it('should have valid musician information', () => {
      MUSICIANS.forEach((musician) => {
        expect(musician.name).toBeDefined();
        expect(musician.instrument).toBeDefined();
        expect(musician.description).toBeDefined();
      });
    });

    it('should include Piano, Chelo, and BeatVox', () => {
      const instruments = MUSICIANS.map((m) => m.instrument);
      expect(instruments).toContain('Piano');
      expect(instruments).toContain('Chelo');
      expect(instruments).toContain('Beat Vox');
    });
  });

  describe('TEAM', () => {
    it('should have team members', () => {
      expect(TEAM.length).toBeGreaterThan(0);
    });

    it('should have valid team information', () => {
      TEAM.forEach((member) => {
        expect(member.role).toBeDefined();
        expect(member.name).toBeDefined();
      });
    });

    it('should include key roles', () => {
      const roles = TEAM.map((m) => m.role);
      expect(roles).toContain('Dirección');
      expect(roles).toContain('Guión');
      expect(roles).toContain('Composición Musical');
    });
  });
});
