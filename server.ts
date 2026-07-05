import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// API Routes - Health & Status
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'UMKM Store API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Mock Shipping Fee Calculator (Simulating RajaOngkir / Biteship)
app.post('/api/shipping/calculate', (req, res) => {
  const { courier, origin, destination, weight_gram } = req.body;
  
  const baseRates: Record<string, number> = {
    'JNE': 12000,
    'J&T': 11500,
    'SiCepat': 11000,
    'Ninja': 10500,
    'POS Indonesia': 9500,
    'Anteraja': 11000,
    'TIKI': 12500
  };
  
  const services = [
    { service: 'Reguler (REG)', etd: '2-3 Hari', cost: (baseRates[courier] || 12000) * Math.max(1, Math.ceil((weight_gram || 1000) / 1000)) },
    { service: 'Express (YES/BEST)', etd: '1 Hari Kerja', cost: ((baseRates[courier] || 12000) * 1.6) * Math.max(1, Math.ceil((weight_gram || 1000) / 1000)) },
    { service: 'Same Day (Gojek/Grab/Anteraja)', etd: '6-8 Jam', cost: 25000 },
    { service: 'Instant Courier', etd: '1-3 Jam', cost: 35000 }
  ];
  
  res.json({
    success: true,
    courier,
    destination,
    services
  });
});

// Mock Payment Gateway Simulator (Simulating Midtrans / Xendit Webhook)
app.post('/api/payment/simulate', (req, res) => {
  const { invoice_number, method, amount } = req.body;
  res.json({
    success: true,
    message: `Pembayaran untuk invoice ${invoice_number} sebesar Rp ${amount?.toLocaleString('id-ID')} menggunakan ${method} berhasil disimulasikan!`,
    transaction_id: `TRX-${Date.now()}`,
    status: 'paid',
    timestamp: new Date().toISOString()
  });
});

// Vite Middleware setup for development / Static file serving for production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 UMKM Store Fullstack Server running on http://localhost:${PORT}`);
  });
}

startServer();
