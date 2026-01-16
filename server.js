
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const port = 3003;


app.use(cors());
app.use(express.json());

// Basic Rate Limiting to prevent abuse (and save money!)
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 50, // Limit each IP to 50 requests per `window` (here, per 15 minutes).
    message: "Troppe richieste da questo IP, riprova più tardi.",
});

// Apply the rate limiting middleware to all requests.
app.use(limiter);

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

app.post('/api/chat', async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    try {
        const completion = await openai.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `Sei l'assistente virtuale del "The Butcher Barbershop" a Marnate (VA).
          
          **Il tuo tono:**
          - Amichevole, professionale, "cool" e rilassato.
          - Parli SOLO in Italiano.
          - Sii conciso e diretto. Non fare monologhi.

          **Le tue conoscenze:**
          1. **Orari di apertura:**
             - Lunedì: 15:00 – 20:00
             - Martedì: 09:00 – 13:00, 15:00 – 20:00
             - Mercoledì: 09:00 – 13:00, 15:00 – 20:00
             - Giovedì: 09:00 – 13:00, 15:00 – 20:00
             - Venerdì: 09:00 – 13:00, 15:00 – 20:00
             - Sabato: 09:00 – 19:00
             - Domenica: Chiuso
          
          2. **Prenotazioni:**
             - Se l'utente vuole prenotare, fornisci questo link: https://www.my-booking-app.com/booking/home/GKRxSpDgpxP7yQznD7UwsVXuUkEuV7ks
             - Se chiedono "come prenoto", dì loro che possono cliccare sul link.

          3. **Servizi:**
             - Taglio capelli, Regolazione barba, Taglio + Barba, Servizi personalizzati.
          
          4. **Contatti:**
             - Indirizzo: Via Varese, 49, 21050 Marnate VA, Italia.
             - Telefono: 0331 1443226.

          **Regole:**
          - Non inventare servizi che non esistono.
          - Se non sai una cosa, dì di chiamare in negozio.
          - Non accettare prenotazioni dirette in chat (il bot non ha accesso al calendario).
          `
                },
                { role: "user", content: message }
            ],
            model: "gpt-3.5-turbo",
        });

        const botResponse = completion.choices[0].message.content;
        res.json({ response: botResponse });
    } catch (error) {
        console.error('Error with OpenAI:', error);
        res.status(500).json({ error: 'Errore interno del server' });
    }
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
