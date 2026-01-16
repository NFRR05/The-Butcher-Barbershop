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
        res.status(200).json({ response: botResponse });
    } catch (error) {
        console.error('Error with OpenAI:', error);
        res.status(500).json({ error: 'Errore interno del server' });
    }
}
