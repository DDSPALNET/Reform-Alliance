import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function loadFirebaseConfig() {
  let fileConfig = {};
  const candidates = [
    fileURLToPath(new URL('../firebase-applet-config.json', import.meta.url)),
    path.resolve(process.cwd(), 'firebase-applet-config.json'),
  ];
  for (const configPath of candidates) {
    try {
      if (fs.existsSync(configPath)) {
        fileConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        break;
      }
    } catch {
      // Try next candidate
    }
  }

  const projectId =
    process.env.FIREBASE_PROJECT_ID ||
    process.env.VITE_FIREBASE_PROJECT_ID ||
    fileConfig.projectId ||
    '';
  const firestoreDatabaseId =
    process.env.FIREBASE_FIRESTORE_DATABASE_ID ||
    process.env.VITE_FIREBASE_FIRESTORE_DATABASE_ID ||
    fileConfig.firestoreDatabaseId ||
    '';
  const apiKey =
    process.env.FIREBASE_API_KEY ||
    process.env.VITE_FIREBASE_API_KEY ||
    fileConfig.apiKey ||
    '';

  if (!projectId || !firestoreDatabaseId || !apiKey) {
    return null;
  }
  return { projectId, firestoreDatabaseId, apiKey };
}

function sanitizeImageId(rawInput) {
  const clean = String(rawInput || '')
    .trim()
    .split('?')[0]
    .split('#')[0]
    .split('/')
    .pop() || '';
  const withoutExt = clean.replace(/\.jpe?g$/i, '');
  if (!/^[a-zA-Z0-9_-]{3,128}$/.test(withoutExt)) {
    return null;
  }
  return withoutExt;
}

/**
 * Serves uploaded blog poster JPEGs from Firestore at HTTP 200 with Content-Type: image/jpeg.
 * @param {import('node:http').IncomingMessage} req
 * @param {import('node:http').ServerResponse} res
 */
export default async function handler(req, res) {
  const rawUrl = String(req.url || '/');
  if (rawUrl.includes('..')) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Invalid image path');
    return;
  }

  const parsedUrl = new URL(rawUrl, 'https://reformalliance.ng');
  const rawParam =
    parsedUrl.searchParams.get('id') ||
    parsedUrl.searchParams.get('file') ||
    parsedUrl.pathname;

  const imageId = sanitizeImageId(rawParam);
  if (!imageId) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Invalid image identifier');
    return;
  }

  const fbConfig = loadFirebaseConfig();
  if (!fbConfig?.projectId || !fbConfig?.firestoreDatabaseId || !fbConfig?.apiKey) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Firebase configuration unavailable');
    return;
  }

  const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    fbConfig.projectId
  )}/databases/${encodeURIComponent(
    fbConfig.firestoreDatabaseId
  )}/documents/blogPostImages/${encodeURIComponent(imageId)}?key=${encodeURIComponent(
    fbConfig.apiKey
  )}`;

  try {
    const upstream = await fetch(endpoint, {
      headers: { Accept: 'application/json' },
    });

    if (!upstream.ok) {
      res.statusCode = upstream.status === 404 ? 404 : 502;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Image not found');
      return;
    }

    const doc = await upstream.json();
    const fields = doc?.fields;
    const status = fields?.status?.stringValue;
    const base64 = fields?.base64?.stringValue;

    if (status !== 'published' || !base64) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Image not available');
      return;
    }

    const buffer = Buffer.from(base64, 'base64');
    if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) {
      res.statusCode = 415;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Unsupported image format');
      return;
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Content-Length', String(buffer.length));
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    res.end(buffer);
  } catch {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Unable to load image');
  }
}
