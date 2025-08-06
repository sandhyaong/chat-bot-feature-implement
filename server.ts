// // import { APP_BASE_HREF } from '@angular/common';
// // import { CommonEngine } from '@angular/ssr';
// // import express from 'express';
// // import { fileURLToPath } from 'node:url';
// // import { dirname, join, resolve } from 'node:path';
// // import bootstrap from './src/main.server';

// // // The Express app is exported so that it can be used by serverless Functions.
// // export function app(): express.Express {
// //   const server = express();
// //   const serverDistFolder = dirname(fileURLToPath(import.meta.url));
// //   const browserDistFolder = resolve(serverDistFolder, '../browser');
// //   const indexHtml = join(serverDistFolder, 'index.server.html');

// //   const commonEngine = new CommonEngine();

// //   server.set('view engine', 'html');
// //   server.set('views', browserDistFolder);

// //   // Example Express Rest API endpoints
// //   // server.get('/api/**', (req, res) => { });
// //   // Serve static files from /browser
// //   server.get('**', express.static(browserDistFolder, {
// //     maxAge: '1y',
// //     index: 'index.html',
// //   }));

// //   // All regular routes use the Angular engine
// //   server.get('**', (req, res, next) => {
// //     const { protocol, originalUrl, baseUrl, headers } = req;

// //     commonEngine
// //       .render({
// //         bootstrap,
// //         documentFilePath: indexHtml,
// //         url: `${protocol}://${headers.host}${originalUrl}`,
// //         publicPath: browserDistFolder,
// //         providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
// //       })
// //       .then((html) => res.send(html))
// //       .catch((err) => next(err));
// //   });

// //   return server;
// // }

// // function run(): void {
// //   const port = process.env['PORT'] || 4000;

// //   // Start up the Node server
// //   const server = app();
// //   server.listen(port, () => {
// //     console.log(`Node Express server listening on http://localhost:${port}`);
// //   });
// // }

// // run();

// // 
// import { APP_BASE_HREF } from '@angular/common';
// import { CommonEngine } from '@angular/ssr';
// import express, { Request, Response, NextFunction } from 'express';
// import { fileURLToPath } from 'node:url';
// import { dirname, join, resolve } from 'node:path';
// import bootstrap from './src/main.server';

// // The Express app is exported so that it can be used by serverless Functions.
// export function app(): express.Express {
//   const server = express();
//   const serverDistFolder = dirname(fileURLToPath(import.meta.url));
//   const browserDistFolder = resolve(serverDistFolder, '../browser');
//   const indexHtml = join(serverDistFolder, 'index.server.html');

//   const commonEngine = new CommonEngine();

//   server.set('view engine', 'html');
//   server.set('views', browserDistFolder);

//   // Example Express REST API endpoint
//   server.get('/api/**', (req: Request, res: Response) => {
//     // You can implement your API logic here.
//     res.json({ message: 'API works!' });
//   });

//   // Serve static files from /browser
//   server.get('**', express.static(browserDistFolder, {
//     maxAge: '1y',
//     index: 'index.html',
//   }));

//   // All regular routes use the Angular engine
//   server.get('**', (req: Request, res: Response, next: NextFunction) => {
//     const { protocol, originalUrl, baseUrl, headers } = req;

//     commonEngine
//       .render({
//         bootstrap,
//         documentFilePath: indexHtml,
//         url: `${protocol}://${headers.host}${originalUrl}`,
//         publicPath: browserDistFolder,
//         providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
//       })
//       .then((html) => res.send(html))
//       .catch((err) => next(err));
//   });

//   return server;
// }

// function run(): void {
//   const port = process.env['PORT'] || 4000;

//   // Start up the Node server
//   const server = app();
//   server.listen(port, () => {
//     console.log(`Node Express server listening on http://localhost:${port}`);
//   });
// }

// run();
// New
import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr';
import express, { Request, Response, NextFunction } from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import bootstrap from './src/main.server';

// The Express app is exported so that it can be used by serverless Functions.
export function app(): express.Express {
  const server = express();
  const serverDistFolder = dirname(fileURLToPath(import.meta.url));
  const browserDistFolder = resolve(serverDistFolder, '../browser');
  const indexHtml = join(serverDistFolder, 'index.server.html');

  const commonEngine = new CommonEngine();

  server.set('view engine', 'html');
  server.set('views', browserDistFolder);

  // API endpoint example
  server.get('/api/**', (req: Request, res: Response) => {
    res.json({ message: 'API works!' });
  });

  // Serve static files from /browser with cache control
  server.use(express.static(browserDistFolder, {
    maxAge: '1y',
  }));

  // Universal SSR Angular engine for all other routes
  server.get('**', (req: Request, res: Response, next: NextFunction) => {
    const { protocol, originalUrl, baseUrl, headers } = req;

    commonEngine
      .render({
        bootstrap,
        documentFilePath: indexHtml,
        url: `${protocol}://${headers.host}${originalUrl}`,
        publicPath: browserDistFolder,
        providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
      })
      .then((html) => res.send(html))
      .catch((err) => {
        console.error('Rendering error:', err);
        next(err);
      });
  });

  // Basic error handler for unexpected issues
  server.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error('Server error:', err.message);
    res.status(500).send('An error occurred on the server.');
  });

  return server;
}

function run(): void {
  const port = process.env['PORT'] || 4000;

  // Start up the Node server
  const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

run();
