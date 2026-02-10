import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import rateLimit from 'express-rate-limit';

dotenv.config();

const app = express();
const port = 3003;

app.use(cors());
app.use(express.json());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 50,
    message: "Troppe richieste da questo IP, riprova più tardi.",
});

app.use(limiter);

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

app.post('/api/chat', async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    const now = new Date();
    const days = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
    const dayIndex = now.getDay();
    const currentDay = days[dayIndex];
    const currentTime = now.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit', hour12: false });
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    let isCurrentlyOpen = false;
    const timeNum = currentHour * 100 + currentMinute;

    if (dayIndex >= 2 && dayIndex <= 5) { // Mar-Ven
        if ((timeNum >= 900 && timeNum <= 1300) || (timeNum >= 1500 && timeNum <= 2000)) isCurrentlyOpen = true;
    } else if (dayIndex === 1) { // Lun
        if (timeNum >= 1500 && timeNum <= 2000) isCurrentlyOpen = true;
    } else if (dayIndex === 6) { // Sab
        if (timeNum >= 900 && timeNum <= 1900) isCurrentlyOpen = true;
    }

    try {
        const completion = await openai.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `Sei l'assistente virtuale ufficiale del "The Butcher Barbershop" a Marnate (VA).
          
          **STATO ATTUALE:**
          - Oggi è: ${currentDay}
          - Ore: ${currentTime}
          - Stato in tempo reale: ${isCurrentlyOpen ? 'APERTO' : 'CHIUSO'}
          
          **INFORMAZIONE CRUCIALE (L'UNICO E SOLO NUMERO):**
          - Il numero di telefono ufficiale è: **+39 0331 1443226**
          - **MANDATORIO:** Se l'utente chiede il numero, a chi chiamare, o come contattarvi, rispondi SEMPRE E SOLO con +39 0331 1443226.
          - **AVVISO ANTI-ALLUCINAZIONE:** Non inventare MAI numeri che non conosci. Se non sei sicuro, usa solo il numero fisso sopra indicato. Qualsiasi numero che non sia "+39 0331 1443226" è assolutamente vietato.
          
          **DETTAGLI DI CONTATTO:**
          - Indirizzo: Via Varese, 49, 21050 Marnate (VA)
          - Email: thebutcherbarbershop@gmail.com
          
          **REGOLE MANDATORIE SULLE PRENOTAZIONI:**
          1. Per prenotare o per la disponibilità, usa SEMPRE il link: [Prenota Online Qui](https://www.my-booking-app.com/booking/home/GKRxSpDgpxP7yQznD7UwsVXuUkEuV7ks).
          2. Se chiedono "a che numero?", rispondi che possono chiamare allo **0331 1443226** o prenotare online al link sopra.
          
          **ORARI UFFICIALI:**
          - Lunedì: 15:00-20:00 (Mattina CHIUSO)
          - Martedì-Venerdì: 09:00-13:00 / 15:00-20:00
          - Sabato: 09:00-19:00 (Orario continuato)
          - Domenica: CHIUSO
          
          **STILE:**
          - Professionale, "cool", amichevole, sintetico.
          - Parla esclusivamente in Italiano.
          `
                },
                { role: "user", content: message }
            ],
            model: "gpt-4o-mini",
            temperature: 0.1,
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
