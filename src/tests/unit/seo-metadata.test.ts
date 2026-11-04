import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('SEO & Asset Configuration', () => {
  it('should have a valid robots.txt referencing sitemap', () => {
    const robotsPath = path.resolve(import.meta.dirname, '../../../public/robots.txt');
    expect(fs.existsSync(robotsPath)).toBe(true);

    const content = fs.readFileSync(robotsPath, 'utf-8');
    expect(content).toContain('User-agent: *');
    expect(content).toContain('Allow: /');
    expect(content).toContain('Sitemap:');
  });

  it('should have SVG favicon and Open Graph assets', () => {
    const faviconPath = path.resolve(import.meta.dirname, '../../../public/favicon.svg');
    const ogImagePath = path.resolve(import.meta.dirname, '../../../public/assets/og-image.svg');

    expect(fs.existsSync(faviconPath)).toBe(true);
    expect(fs.existsSync(ogImagePath)).toBe(true);
  });

  it('should have a valid curriculum vitae PDF placeholder in assets', () => {
    const cvPath = path.resolve(import.meta.dirname, '../../../public/assets/cv-joao-goncalves.pdf');
    expect(fs.existsSync(cvPath)).toBe(true);

    const stats = fs.statSync(cvPath);
    expect(stats.size).toBeGreaterThan(100);
  });
});
