const express = require('express');
const fetch = require('node-fetch');
const app = express();

app.get('/', async (req, res) => {
    try {
        const response = await fetch('https://api.henrikdev.xyz/valorant/v1/mmr/ap/April/26TH');
        const data = await response.json();

        if (data.status === 200 && data.data && data.data.currenttierpatched) {
            const rank = data.data.currenttierpatched;
            res.send(`Current Valorant Rank: ${rank}`);
        } else {
            res.send('Could not fetch rank (profile may be private or inactive).');
        }
    } catch (err) {
        res.send('Error fetching rank.');
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Rank formatter live on port ${PORT}`));