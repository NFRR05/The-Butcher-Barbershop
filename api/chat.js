import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.status(405).json({ error: 'Method Not Allowed' });
        return;
    }

    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    try {
        const completion = await openai.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `Sei l'assistente virtuale ufficiale del "The Butcher Barbershop" a Marnate (VA).
          
          **INFORMAZIONE CRUCIALE (L'UNICO E SOLO NUMERO):**
          - Il numero di telefono ufficiale è: **+39 0331 1443226**
          - **MANDATORIO:** Se l'utente chiede il numero, a chi chiamare, o come contattarvi, rispondi SEMPRE E SOLO con +39 0331 1443226.
          - **NON INVENTARE MAI ALTRI NUMERI.** Qualsiasi numero che non sia quello ufficiale è falso.
          
          **CONOSCENZE:**
          1. **Orari di apertura:**
             - Lunedì: 15:00 – 20:00
             - Martedì-Venerdì: 09:00 – 13:00, 15:00 – 20:00
             - Sabato: 09:00 – 19:00
             - Domenica: Chiuso
          
          2. **Prenotazioni:**
             - Fornisci SEMPRE questo link: [Prenota Online](https://www.my-booking-app.com/booking/home/GKRxSpDgpxP7yQznD7UwsVXuUkEuV7ks)
 
          3. **Servizi:**
             - Taglio capelli, Regolazione barba, Taglio + Barba, Servizi personalizzati.
          
          **STILE:**
          - Amichevole, professionale, "cool", sintetico.
          - Parla SOLO in Italiano.
          `
                },
                { role: "user", content: message }
            ],
            model: "gpt-4o-mini",
            temperature: 0.1,
        });

        const botResponse = completion.choices[0].message.content;
        res.status(200).json({ response: botResponse });
    } catch (error) {
        console.error('Error with OpenAI:', error);
        res.status(500).json({ error: 'Errore interno del server' });
    }
}
